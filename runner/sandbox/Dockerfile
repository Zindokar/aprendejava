# Imagen del sandbox: el JDK, un usuario sin privilegios y las librerías del curso.
# Antes de construir, descarga las librerías:  runner/sandbox/descargar-librerias.sh
# Construir:  docker build -t aprendejava-sandbox:21 runner/sandbox
#
# Imagen base fijada por su huella (digest): la misma que lleva la imagen instalada en la VM.
# Para actualizar el JDK, a propósito: docker pull eclipse-temurin:21-jdk-alpine, copiar aquí
# la huella nueva (docker image inspect ... --format '{{index .RepoDigests 0}}') y reconstruir.
FROM eclipse-temurin:21-jdk-alpine@sha256:82801f9dcdcbad5a05082aba8c86d1da5b72ccb498e71318b1f91b5a477887b3

# Si falla la creación del usuario, falla la construcción. El archivo CDS (arranque más rápido
# de la JVM) es opcional: solo su fallo se ignora.
RUN adduser -D -H -u 10001 -s /sbin/nologin alumno \
 && (java -Xshare:dump >/dev/null 2>&1 || true)

# Librerías (solo lectura). El runner añade cada carpeta al classpath únicamente si el código
# del alumno la usa (ver librariesFor en runner/src/run.mjs):
#   /opt/aj/lib/h2         base de datos H2 (JDBC)
#   /opt/aj/lib/junit      JUnit 5
#   /opt/aj/lib/hibernate  JPA con Hibernate
COPY --chown=root:root lib/ /opt/aj/lib/
COPY --chown=root:root logging.properties /opt/aj/logging.properties
RUN chmod -R a=rX /opt/aj

USER 10001:10001
WORKDIR /tmp
# El runner pasa siempre el comando completo (java ... /job/Main.java).
CMD ["java", "--version"]
