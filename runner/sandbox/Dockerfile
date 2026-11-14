# Imagen mínima del sandbox: solo el JDK y un usuario sin privilegios.
# Construir:  docker build -t aprendejava-sandbox:21 runner/sandbox
FROM eclipse-temurin:21-jdk-alpine

RUN adduser -D -H -u 10001 -s /sbin/nologin alumno \
 # Archivo CDS para arrancar la JVM más rápido
 && java -Xshare:dump >/dev/null 2>&1 || true

USER 10001:10001
WORKDIR /tmp
# El runner pasa siempre el comando completo (java ... /job/Main.java).
CMD ["java", "--version"]
