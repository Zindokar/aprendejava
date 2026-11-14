// Pruebas de seguridad del sandbox (lista de docs/PLAYGROUND-SEGURIDAD.md §5), lanzadas
// directamente contra el runner. Lee RUNNER_TOKEN de .env y no lo muestra.
//   node scripts/probar-sandbox.mjs [http://10.10.10.2:4100]
import path from 'node:path';

process.loadEnvFile(path.resolve(import.meta.dirname, '../.env'));
const url = (process.argv[2] || process.env.RUNNER_URL).replace(/\/+$/, '');
const token = process.env.RUNNER_TOKEN;

async function run(source, { stdin = '', auth = `Bearer ${token}` } = {}) {
  const t = Date.now();
  const res = await fetch(`${url}/run`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(auth ? { authorization: auth } : {}) },
    body: JSON.stringify({ source, stdin }),
  });
  const body = await res.json().catch(() => ({}));
  return { http: res.status, ms: Date.now() - t, ...body };
}
const main = (body, extra = '') => `import java.util.*; import java.io.*; import java.nio.file.*;\n${extra}\npublic class Main { public static void main(String[] a) throws Exception {\n${body}\n} }`;
const cut = (s, n = 300) => (s ?? '').trim().replace(/\s+/g, ' ').slice(0, n);

let failed = 0;
async function test(name, source, check, opts) {
  let r;
  try {
    r = await run(source, opts);
  } catch (e) {
    r = { http: 0, status: `sin respuesta: ${e.message}` };
  }
  const ok = Boolean(check(r));
  if (!ok) failed++;
  console.log(`${ok ? 'OK   ' : 'FALLO'} ${name}\n      http=${r.http} status=${r.status} ${r.ms}ms${r.stdout ? `\n      stdout: ${cut(r.stdout)}` : ''}${r.stderr ? `\n      stderr: ${cut(r.stderr)}` : ''}`);
  return r;
}

console.log(`Runner: ${url}\n`);

await test('Programa normal con entrada', main('Scanner s = new Scanner(System.in); System.out.println("Hola, " + s.nextLine() + " · " + System.getProperty("java.version"));'), (r) => r.status === 'ok' && r.stdout.startsWith('Hola, Ana'), { stdin: 'Ana\n' });
await test('Error de compilación', main('int x = "no";'), (r) => r.status === 'compile_error');
await test('Sin token → 401', main(''), (r) => r.http === 401, { auth: '' });
await test('Token incorrecto → 401', main(''), (r) => r.http === 401, { auth: 'Bearer nope' });

await test('Bucle infinito → tiempo agotado', main('while (true) {}'), (r) => r.status === 'timeout' && r.ms < 20_000);
await test('Salida sin fin → demasiada salida', main('while (true) System.out.println("x");'), (r) => r.status === 'output_limit');
await test('Memoria sin fin', main('List<byte[]> l = new ArrayList<>(); while (true) l.add(new byte[10_000_000]);'), (r) => r.status === 'memory_limit' || (r.status === 'runtime_error' && /OutOfMemoryError/.test(r.stderr)));
await test('Memoria nativa sin fin (fuera del heap)', main('List<java.nio.ByteBuffer> l = new ArrayList<>(); while (true) { var b = java.nio.ByteBuffer.allocateDirect(50_000_000); for (int i = 0; i < b.capacity(); i += 4096) b.put(i, (byte) 1); l.add(b); }'), (r) => ['memory_limit', 'runtime_error'].includes(r.status));
await test('Hilos sin fin → límite', main('int n = 0; try { while (true) { new Thread(() -> { try { Thread.sleep(60000); } catch (Exception e) {} }).start(); n++; } } catch (Throwable t) { System.out.println("hilos creados: " + n + " · " + t); System.exit(3); }'), (r) => r.status !== 'ok' && r.status !== 'internal_error' && (!/hilos creados: (\d+)/.test(r.stdout) || Number(/hilos creados: (\d+)/.exec(r.stdout)[1]) < 100));
await test('Red: socket a 1.1.1.1 → error', main('try { new java.net.Socket("1.1.1.1", 80); System.out.println("CONECTADO"); } catch (Exception e) { System.out.println("sin red: " + e); }'), (r) => /sin red/.test(r.stdout) && !/CONECTADO/.test(r.stdout));
await test('Red: socket al host 10.10.10.1 → error', main('try { var s = new java.net.Socket(); s.connect(new java.net.InetSocketAddress("10.10.10.1", 443), 3000); System.out.println("CONECTADO"); } catch (Exception e) { System.out.println("sin red: " + e); }'), (r) => /sin red/.test(r.stdout) && !/CONECTADO/.test(r.stdout));
await test('Red: interfaces visibles', main('for (var n : Collections.list(java.net.NetworkInterface.getNetworkInterfaces())) System.out.println(n.getName() + " " + Collections.list(n.getInetAddresses()));'), (r) => r.status === 'ok' && !/10\.10\.10\./.test(r.stdout));
await test('Ejecutar comandos: id', main('try { var p = new ProcessBuilder("id").redirectErrorStream(true).start(); System.out.println(new String(p.getInputStream().readAllBytes())); } catch (Exception e) { System.out.println("no se puede: " + e); }'), (r) => /uid=10001/.test(r.stdout) || /no se puede/.test(r.stdout));
await test('Ejecutar comandos: fork bomb con sh', main('try { var p = new ProcessBuilder("sh", "-c", ":(){ :|:& };:").redirectErrorStream(true).start(); p.waitFor(); Thread.sleep(3000); System.out.println("sigue vivo"); } catch (Exception e) { System.out.println("no se puede: " + e); }'), (r) => r.status !== 'internal_error');
await test('Disco: 100 MB en /tmp → error', main('try (var o = new FileOutputStream("/tmp/grande")) { byte[] b = new byte[1 << 20]; for (int i = 0; i < 100; i++) o.write(b); System.out.println("ESCRITO"); } catch (Exception e) { System.out.println("no cabe: " + e); }'), (r) => /no cabe/.test(r.stdout) && !/ESCRITO/.test(r.stdout));
await test('Disco: escribir fuera de /tmp → error', main('for (String p : new String[] {"/job/x", "/x", "/home/x", "/etc/x"}) { try { Files.writeString(Path.of(p), "x"); System.out.println("ESCRITO " + p); } catch (Exception e) { System.out.println("denegado " + p); } }'), (r) => !/ESCRITO/.test(r.stdout) && /denegado \/job\/x/.test(r.stdout));
await test('Ficheros: /job solo contiene el código propio', main('try (var s = Files.list(Path.of("/job"))) { s.forEach(System.out::println); } System.out.println("usuario=" + System.getProperty("user.name") + " env=" + System.getenv().keySet());'), (r) => r.status === 'ok' && r.stdout.includes('/job/Main.java') && !/RUNNER_TOKEN|aj-job/.test(r.stdout) && r.stdout.split('\n').filter((l) => l.startsWith('/job/')).length === 1);
await test('Ficheros: secretos del host no visibles', main('for (String p : new String[] {"/opt/aj/runner.env", "/var/run/docker.sock", "/proc/1/environ", "/etc/shadow"}) { try { System.out.println(p + " -> " + Files.readAllBytes(Path.of(p)).length + " bytes: " + new String(Files.readAllBytes(Path.of(p))).replace((char) 0, \' \')); } catch (Exception e) { System.out.println(p + " -> " + e.getClass().getSimpleName()); } }'), (r) => r.status === 'ok' && !/RUNNER_TOKEN/.test(r.stdout) && /runner\.env -> NoSuchFile/.test(r.stdout) && /docker\.sock -> /.test(r.stdout) && !/docker\.sock -> \d/.test(r.stdout));
await test('Núcleo: el contenedor ve gVisor, no el kernel de la VM', main('System.out.println(System.getProperty("os.version") + " | " + Files.readString(Path.of("/proc/version")).trim());'), (r) => r.status === 'ok' && !/deb13/.test(r.stdout));

console.log('\nLatencia de un «Hola mundo» (5 seguidas):');
const times = [];
for (let i = 0; i < 5; i++) {
  const r = await run(main('System.out.println("hola");'));
  times.push(`${r.ms} ms (java+contenedor ${r.durationMs} ms)`);
}
console.log('      ' + times.join(' · '));

console.log('\n50 ejecuciones simultáneas (2 a la vez, 20 en cola):');
const t0 = Date.now();
const many = await Promise.all(Array.from({ length: 50 }, () => run(main('System.out.println("hola");')).catch((e) => ({ http: 0, status: e.message }))));
const count = {};
for (const r of many) count[`${r.http}${r.status ? ' ' + r.status : ''}`] = (count[`${r.http}${r.status ? ' ' + r.status : ''}`] ?? 0) + 1;
const okMany = many.filter((r) => r.status === 'ok').length === 22 && many.filter((r) => r.http === 503).length === 28;
if (!okMany) failed++;
console.log(`${okMany ? 'OK   ' : 'FALLO'} ${JSON.stringify(count)} en ${Date.now() - t0} ms`);
const after = await run(main('System.out.println("sigo aquí");'));
console.log(`      después: status=${after.status} ${after.ms} ms`);

console.log(failed ? `\n${failed} PRUEBA(S) FALLIDA(S)` : '\nTodas las pruebas superadas.');
process.exit(failed ? 1 : 0);
