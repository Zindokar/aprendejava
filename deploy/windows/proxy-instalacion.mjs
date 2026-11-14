// Proxy HTTP TEMPORAL para instalar la VM del runner. La VM no tiene salida a Internet (ni
// puerta de enlace): durante la instalación descarga paquetes a través de este proxy, que solo
// deja pasar a los servidores de la lista. Al terminar se cierra y la VM queda aislada.
//   node deploy/windows/proxy-instalacion.mjs      (sin privilegios; Ctrl+C para parar)
import http from 'node:http';
import net from 'node:net';

const LISTEN = { host: '10.10.10.1', port: 3128 };
const CLIENT = '10.10.10.2';
// Debian (paquetes), Docker Hub (imagen del JDK) y gVisor.
const ALLOW = ['debian.org', 'docker.io', 'docker.com', 'cloudflarestorage.com', 'gvisor.dev', 'storage.googleapis.com'];
const allowed = (host) => ALLOW.some((s) => host === s || host.endsWith(`.${s}`));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

const server = http.createServer((req, res) => {
  let u;
  try {
    u = new URL(req.url);
  } catch {
    u = null;
  }
  if (req.socket.remoteAddress !== CLIENT || !u || u.protocol !== 'http:' || (u.port && u.port !== '80') || !allowed(u.hostname)) {
    log('DENEGADO', req.method, req.url);
    res.writeHead(403).end('destino no permitido\n');
    return;
  }
  log(req.method, u.hostname + u.pathname);
  const up = http.request({ host: u.hostname, port: 80, path: u.pathname + u.search, method: req.method, headers: req.headers }, (r) => {
    res.writeHead(r.statusCode, r.headers);
    r.pipe(res);
  });
  up.on('error', () => res.headersSent || res.writeHead(502).end());
  req.pipe(up);
});

server.on('connect', (req, sock, head) => {
  const m = /^([a-z0-9.-]+):(\d+)$/i.exec(req.url);
  sock.on('error', () => {});
  if (sock.remoteAddress !== CLIENT || !m || m[2] !== '443' || !allowed(m[1].toLowerCase())) {
    log('DENEGADO CONNECT', req.url);
    sock.end('HTTP/1.1 403 Forbidden\r\n\r\n');
    return;
  }
  log('CONNECT', m[1]);
  const up = net.connect(443, m[1], () => {
    sock.write('HTTP/1.1 200 Connection Established\r\n\r\n');
    up.write(head);
    up.pipe(sock);
    sock.pipe(up);
  });
  up.on('error', () => sock.end());
});

server.on('error', (e) => {
  console.error(`No se pudo escuchar en ${LISTEN.host}:${LISTEN.port}: ${e.message}`);
  process.exit(1);
});
server.listen(LISTEN.port, LISTEN.host, () => log(`proxy de instalación en ${LISTEN.host}:${LISTEN.port} (solo ${CLIENT})`));
