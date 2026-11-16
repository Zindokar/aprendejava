# Imagen del sandbox: el JDK, un usuario sin privilegios y las librerías del curso.
# Antes de construir, descarga las librerías:  runner/sandbox/descargar-librerias.sh
# Construir:  docker build -t aprendejava-sandbox:21 runner/sandbox
FROM eclipse-temurin:21-jdk-alpine

RUN adduser -D -H -u 10001 -s /sbin/nologin alumno \
 # Archivo CDS para arrancar la JVM más rápido
 && java -Xshare:dump >/dev/null 2>&1 || true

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
