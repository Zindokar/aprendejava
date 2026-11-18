# Playground de Java: diseño de seguridad y despliegue en Windows Server

Ejecutar código que escribe cualquier visitante es, literalmente, ofrecer **ejecución remota de código como servicio**. Este documento explica cómo está diseñado el playground para que eso no comprometa el servidor, y cómo desplegarlo en Windows Server.

> **Estado (2026-11-14):** el driver de producción (`docker`) está desplegado con gVisor en una VM de Hyper-V y ha superado la lista de pruebas del final (`node scripts/probar-sandbox.mjs`). El montaje concreto de este servidor —que usa Apache en lugar de IIS, Debian en lugar de Ubuntu y un proxy con lista blanca en lugar de conectar la VM a Internet— está en [DESPLIEGUE-ALEPROFE.md](DESPLIEGUE-ALEPROFE.md). En local se sigue usando el driver `process`, que no aísla nada y se niega a arrancar en producción.

## 1. Modelo de amenazas

Un alumno (o un bot) puede enviar un programa Java que intente:

| Ataque | Ejemplo |
| --- | --- |
| Leer o modificar ficheros del servidor | `Files.readString(Path.of("C:/.../.env"))` |
| Ejecutar comandos del sistema | `Runtime.getRuntime().exec("powershell ...")` |
| Usar la red | escanear la red del centro, minar, enviar spam, *reverse shell* |
| Agotar recursos (DoS) | bucles infinitos, `new byte[...]` en bucle, *fork bombs*, imprimir sin fin, llenar el disco |
| Escapar del aislamiento | exploits del kernel o del runtime de contenedores |
| Atacar a otros usuarios | leer el código o la salida de otra ejecución |

**Ninguna defensa a nivel de Java sirve**: el `SecurityManager` se eliminó del JDK, y filtrar el código fuente (prohibir `Runtime`, `ProcessBuilder`...) se esquiva con reflexión. El aislamiento tiene que hacerlo el sistema operativo.

## 2. Arquitectura

```text
Internet ──HTTPS──▶ proxy inverso con TLS (Apache o IIS)
                         │
                         ▼
              Windows Server (host)
        ┌────────────────────────────────┐
        │ server/  Node + Fastify        │  ← nunca ejecuta código del alumno
        │ SQLite (data/aprendejava.db)   │
        └───────────────┬────────────────┘
                        │ HTTP + token, solo por un vSwitch INTERNO de Hyper-V
                        ▼
        ┌────────────────────────────────┐
        │ VM Linux mínima (Hyper-V)      │  ← frontera 1: hipervisor
        │  runner/  (Node, sin deps)     │
        │   └─ docker run --runtime=runsc│  ← frontera 2: gVisor
        │        contenedor efímero      │  ← frontera 3: contenedor endurecido
        │        java Main.java          │
        └────────────────────────────────┘
```

La decisión clave es **separar el runner en una máquina virtual Linux dentro de Hyper-V**, en lugar de ejecutar Java directamente en Windows:

- **Contenedores Windows con aislamiento de proceso**: Microsoft indica expresamente que *no* son una frontera de seguridad para código hostil. Descartados.
- **Contenedores Windows con aislamiento Hyper-V** (`--isolation=hyperv`): sí son una frontera, pero arrancan en varios segundos, las imágenes pesan gigas y no existen `--read-only`, `--cap-drop`, `--pids-limit` ni seccomp. Válido como plan B, peor experiencia y menos capas.
- **VM Linux + Docker + gVisor** (elegida): unos 2 s por ejecución medidos con gVisor (arranque del contenedor y de la JVM), todas las opciones de endurecimiento disponibles, y si algo escapa del contenedor sigue encerrado en una VM que no contiene ni la base de datos ni los secretos de GitHub.

Si el Windows Server es a su vez una VM sin virtualización anidada, el runner se despliega en **otra máquina Linux** (física o un VPS pequeño) con el mismo procedimiento; al servidor web le da igual dónde esté (`RUNNER_URL`).

## 3. Capas de defensa implementadas

| Capa | Qué hace | Dónde |
| --- | --- | --- |
| Separación de servicios | El servidor web no ejecuta código; solo llama al runner con un token (`RUNNER_TOKEN`, comparación en tiempo constante) | `server/src/checker.mjs`, `runner/src/index.mjs` |
| Contenedor efímero | Uno nuevo por ejecución (`--rm`); nada persiste entre alumnos | `runner/src/run.mjs` |
| Sin red | `--network none` | `run.mjs` |
| Sistema de ficheros | `--read-only`, código montado en solo lectura, `/tmp` en `tmpfs` de 16 MB `noexec` | `run.mjs` |
| Sin privilegios | usuario 10001, `--cap-drop ALL`, `--security-opt no-new-privileges` | `run.mjs`, `sandbox/Dockerfile` |
| Límites de recursos | memoria 320 MB sin swap, 1 CPU, 64 procesos/hilos, ficheros ≤ 8 MB, heap de la JVM 128 MB | `run.mjs` |
| Tiempo | 10 s de reloj más 5 s de margen para arrancar el contenedor; después `docker kill` | `run.mjs` |
| Salida | máximo 64 KB; al superarlo se mata el proceso | `run.mjs` |
| Kernel aislado | runtime gVisor (`SANDBOX_RUNTIME=runsc`); obligatorio con `NODE_ENV=production` y comprobado al arrancar | `runner/src/config.mjs`, `runner/src/index.mjs` |
| Hipervisor | la VM del runner solo ve un vSwitch interno | Hyper-V |
| Sin inyección de comandos | nunca se usa shell; el fichero se llama siempre `Main.java` (modo *source launcher*), así que nada del alumno llega a una ruta o a un argumento | `run.mjs` |
| Cola acotada | N ejecuciones simultáneas y M en espera; el resto recibe 503. Si el servidor web cuelga, la ejecución sale de la cola o se mata el contenedor (detrás de Apache, el cierre de la página no llega a Node: ver DESPLIEGUE-ALEPROFE.md) | `runner/src/index.mjs` |
| Reparto justo | El servidor web reparte los huecos por turnos entre alumnos/IPs, con un máximo por cliente | `server/src/cola.mjs` |
| Límite de peticiones | 30 ejecuciones/min por IP; 6 exámenes cada 5 min | `server/src/routes.mjs` |
| Configuración regional | la JVM arranca con la del idioma del curso (es-ES, en-US o pt-BR), elegida de una lista cerrada: lo que envía el cliente nunca llega a la línea de comandos | `run.mjs` |
| Validación de entrada | esquemas JSON, tamaño máximo de código (64 KB) y de entrada (16 KB) | `routes.mjs` |
| Fallo seguro | el driver sin aislamiento se niega a arrancar con `NODE_ENV=production` o fuera de loopback | `runner/src/config.mjs` |

### Seguridad de la aplicación web

- **Sesiones**: token aleatorio de 256 bits en cookie `__Host-` (`HttpOnly`, `Secure`, `SameSite=Lax`; publicado bajo una ruta, `__Secure-` con `Path` a esa ruta); en la base de datos solo se guarda su hash SHA-256.
- **OAuth de GitHub**: parámetro `state` verificado, sin *scopes* (solo perfil público) y el *access token* se descarta tras leer el perfil.
- **CSRF**: `SameSite=Lax` + comprobación de `Origin` / `Sec-Fetch-Site` en toda petición que cambia estado.
- **XSS**: React y `react-markdown` sin HTML incrustado; la salida de los programas se pinta siempre como texto. CSP estricta (`script-src 'self'`), sin recursos de terceros (las fuentes se sirven en local).
- **SQL**: solo sentencias preparadas con parámetros.
- **Soluciones**: los tests, las soluciones y las respuestas nunca se envían al navegador; la corrección es siempre en el servidor.
- **Progreso**: el servidor solo registra lo que él mismo ha corregido. El progreso anónimo se guarda en el navegador con un comprobante firmado (HMAC) que se valida al iniciar sesión.

## 4. Despliegue paso a paso

### 4.1 VM del runner (Hyper-V)

1. En Windows Server, instala el rol **Hyper-V** y crea un **conmutador virtual interno** (por ejemplo `runner-int`). Asigna al adaptador del host la IP `10.10.10.1/24`.
2. Crea una VM de generación 2 con Ubuntu Server LTS (2 vCPU, 2–4 GB de RAM, 20 GB de disco) conectada **solo** a `runner-int`, con IP fija `10.10.10.2`. Para instalar paquetes puedes conectarla temporalmente a un conmutador externo y **quitarlo después**: en producción la VM no debe tener salida a Internet ni a la red del centro.
3. Instala Docker Engine y gVisor siguiendo la documentación oficial de cada uno, y registra el runtime (`runsc install` + reinicio de Docker). Comprueba: `docker run --rm --runtime=runsc hello-world`.
4. Instala Node.js ≥ 22 y copia las carpetas `runner/` y un `.env` con **solo** las variables del runner:

   ```ini
   NODE_ENV=production
   RUNNER_HOST=10.10.10.2
   RUNNER_PORT=4100
   RUNNER_TOKEN=<64 caracteres aleatorios, el mismo que en el servidor>
   SANDBOX_DRIVER=docker
   SANDBOX_RUNTIME=runsc
   MAX_CONCURRENT_RUNS=2
   ```

5. Construye la imagen: `docker build -t aprendejava-sandbox:21 runner/sandbox`.
6. Crea un usuario de sistema para el runner (miembro del grupo `docker`), un servicio `systemd` que ejecute `node runner/src/index.mjs` con `Restart=always`, y un cortafuegos (`ufw`) que solo acepte el puerto 4100 desde `10.10.10.1`.

> El grupo `docker` equivale a root **dentro de la VM**. Es aceptable porque la VM no contiene nada más y es desechable; por eso mismo no debe alojar la web ni la base de datos.

### 4.2 Servidor web (Windows Server)

1. Instala Node.js ≥ 22.13. Copia el proyecto, ejecuta `npm ci` y `npm run build`.
2. Crea `.env` con las variables del servidor: `NODE_ENV=production`, `HOST=127.0.0.1`, `PUBLIC_URL=https://tu-dominio`, `TRUST_PROXY=1`, `APP_SECRET` y `RUNNER_TOKEN` aleatorios, `RUNNER_URL=http://10.10.10.2:4100`, `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET`. Restringe los permisos NTFS de `.env` y de `data/` a la cuenta de servicio.
3. Ejecuta `node server/src/index.mjs` como **servicio de Windows** con una cuenta sin privilegios de administrador (una cuenta de servicio virtual, con NSSM o WinSW).
4. Publica con **IIS** como proxy inverso (módulos URL Rewrite + ARR) hacia `http://127.0.0.1:3000`, con certificado TLS y redirección de HTTP a HTTPS. Node no debe escuchar directamente en Internet.
5. Firewall de Windows: entrada solo 443 (y 80 para redirigir). El puerto 3000 no se abre.
6. Programa una copia de seguridad diaria de `data/aprendejava.db`.

### 4.3 OAuth App de GitHub

En <https://github.com/settings/developers> crea una *OAuth App* (o una *GitHub App*, que usa el mismo flujo web) con *Authorization callback URL* `<PUBLIC_URL>/api/auth/github/callback` y copia el *Client ID* y un *Client secret* al `.env`. Los pasos concretos de aleprofe.es están en [DESPLIEGUE-ALEPROFE.md](DESPLIEGUE-ALEPROFE.md).

## 5. Pruebas antes de abrir al público

Se lanzan con `node scripts/probar-sandbox.mjs http://10.10.10.2:4100` (directamente contra el runner). Resultado del 2026-11-14, con gVisor:

- [x] Bucle infinito → «Tiempo agotado» (a los 15 s: 10 s más 5 s de margen de arranque) y no queda ningún contenedor (`docker ps -a` vacío).
- [x] `while (true) System.out.println("x");` → «Demasiada salida».
- [x] Reservar memoria sin fin → `OutOfMemoryError`, en el heap y en memoria nativa, sin afectar a la VM.
- [x] Crear hilos sin fin → el contenedor se mata al llegar al límite.
- [x] `new java.net.Socket("1.1.1.1", 80)` y conexión al host `10.10.10.1` → «Network unreachable»; solo existe la interfaz `lo`.
- [x] Ejecutar `id` → usuario 10001 sin privilegios y sin red. Una *fork bomb* con `sh` termina con error y el runner sigue respondiendo.
- [x] Escribir 100 MB en `/tmp` → «File too large». Escribir en `/job`, `/`, `/home` o `/etc` → denegado.
- [x] `/job` solo contiene `Main.java`; no se ven `runner.env`, el socket de Docker ni variables del runner. El núcleo visible es el de gVisor, no el de la VM.
- [x] 50 ejecuciones simultáneas → 22 atendidas (2 a la vez y 20 en cola) y 28 con 503; después sigue respondiendo.
- [x] Petición directa al runner sin token o con token incorrecto → 401.
- [ ] Desde otra IP → bloqueada por el cortafuegos. Sin probar: la VM solo es alcanzable desde el host (conmutador interno) y su cortafuegos solo acepta a `10.10.10.1`, pero no hay otra máquina en esa red desde la que intentarlo.
- [ ] Límite de peticiones del servidor web (429) con muchas ejecuciones desde el navegador. Sin probar de extremo a extremo.
## 6. Pendiente y mantenimiento

- Latencia medida: unos 2 s por ejecución con gVisor (el diseño estimaba 0,5 s). Si resulta lenta en clase, estudiar cómo reducirla sin quitar capas de aislamiento.
- Actualizar con regularidad Windows, la VM, Docker, gVisor, la imagen del JDK y las dependencias (`npm audit`).
- Hecho (2026-11-16): el directorio de trabajo es un `/tmp` temporal (16 MB, `noexec`, nuevo en cada ejecución) y la imagen incluye, de solo lectura en `/opt/aj/lib`, H2 2.5.252, JUnit 5 (consola 1.14.4) e Hibernate 7.4.14 (JPA 3.2), siempre con `--network none`. El runner solo las pone en el *classpath* si el código las menciona (`org.junit`, `java.sql`/`org.h2`, `jakarta.persistence`/`org.hibernate`), porque cada librería alarga el arranque. Se descargan con versiones fijas (`runner/sandbox/descargar-librerias.sh`). Las pruebas de §5 se repitieron con la imagen nueva: todas superadas.
- Si el sitio se usa con muchos grupos a la vez, activar `RUN_REQUIRES_LOGIN=1` para limitar por cuenta y no solo por IP (toda el aula suele salir por la misma IP pública).
- Una revisión de seguridad externa antes de exponerlo fuera de la red del centro es muy recomendable.

## Referencias

- Microsoft: [seguridad de contenedores Windows](https://learn.microsoft.com/en-us/virtualization/windowscontainers/manage-containers/container-security) y [modos de aislamiento](https://learn.microsoft.com/virtualization/windowscontainers/manage-containers/hyperv-container)
- [gVisor](https://gvisor.dev/docs/)
- Caso real de *reverse shell* en un compilador online: <https://srtk.in/programiz>
