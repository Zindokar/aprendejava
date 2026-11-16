#!/bin/bash
# Descarga las librerías del sandbox (definidas en librerias/*.pom.xml, con versión fija) en
# runner/sandbox/lib/<nombre>/, que el Dockerfile copia a la imagen. Los jars no se suben a git.
#
# Necesita un JDK y Maven. En el servidor están en tools/ (no versionado):
#   JAVA_HOME=tools/jdk-21.0.13+9  MVN=tools/apache-maven-3.9.16/bin/mvn  runner/sandbox/descargar-librerias.sh
set -euo pipefail
cd "$(dirname "$0")"
MVN=${MVN:-mvn}

rm -rf lib
for pom in librerias/*.pom.xml; do
  nombre=$(basename "$pom" .pom.xml)
  # pwd -W da la ruta con formato de Windows en Git Bash; en Linux basta con pwd.
  destino="$(pwd -W 2>/dev/null || pwd)/lib/$nombre"
  "$MVN" -q -B -f "$pom" dependency:copy-dependencies -DincludeScope=runtime -DoutputDirectory="$destino"
  echo "$nombre: $(ls "lib/$nombre" | wc -l) jars, $(du -sh "lib/$nombre" | cut -f1)"
done

# Huella de lo descargado, para comprobar que la imagen lleva exactamente esto.
(cd lib && find . -name '*.jar' -type f | sort | xargs sha256sum) > lib/SHA256SUMS
echo "Listo: lib/SHA256SUMS"
