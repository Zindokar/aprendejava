Cuando el programa está terminado hay que **entregarlo**. Repartir una carpeta llena de `.class` no es práctico: Java empaqueta las aplicaciones en un único fichero **JAR**, que se puede ejecutar con doble clic o con una orden.

## Qué es un JAR

Un **JAR** (*Java ARchive*) es un fichero **ZIP** con extensión `.jar` que contiene:

- Las clases compiladas (`.class`), con su estructura de paquetes.
- Los recursos: imágenes, ficheros de configuración, textos traducidos…
- Una carpeta especial, `META-INF`, con el **manifiesto** (`MANIFEST.MF`), que describe el JAR.

```text
agenda.jar
├── META-INF/
│   └── MANIFEST.MF
├── es/aleprofe/agenda/
│   ├── Main.class
│   └── Contacto.class
└── mensajes.properties
```

Como es un ZIP, puedes abrirlo con cualquier descompresor para ver lo que hay dentro.

## El manifiesto

El manifiesto es un fichero de texto con líneas `Clave: valor`. La más importante es **`Main-Class`**, que indica qué clase tiene el `main` que debe ejecutarse:

```text
Manifest-Version: 1.0
Main-Class: es.aleprofe.agenda.Main
Created-By: 21 (Eclipse Adoptium)
```

Un JAR con `Main-Class` es un **JAR ejecutable**: se lanza con

```text
java -jar agenda.jar
```

Sin esa línea, el JAR es una **biblioteca**: contiene clases para que otros programas las usen, añadiéndola al classpath.

## Crear un JAR

### Con la herramienta jar del JDK

```text
javac -d out src/es/aleprofe/agenda/*.java
jar --create --file agenda.jar --main-class es.aleprofe.agenda.Main -C out .
java -jar agenda.jar
```

`-C out .` significa «entra en `out` y añade todo lo que haya». Con `jar --list --file agenda.jar` ves su contenido.

### Desde el IDE

- **IntelliJ IDEA**: *File → Project Structure → Artifacts → + → JAR → From modules with dependencies*, eligiendo la clase principal; después *Build → Build Artifacts*.
- **Eclipse**: *File → Export → Java → Runnable JAR file*.

### Con Maven o Gradle

Es la forma habitual en proyectos reales: `mvn package` o `gradle jar` generan el JAR en `target/` o `build/libs/`. La clase principal se indica en el `pom.xml` o `build.gradle`.

## Las dependencias

Si tu programa usa bibliotecas externas (por ejemplo, un conector de base de datos), el JAR también las necesita al ejecutarse. Hay dos opciones:

- **JAR con las dependencias aparte**: se reparten los JAR de las bibliotecas junto al tuyo y se indican en el manifiesto con `Class-Path: lib/gson.jar lib/otra.jar`.
- **Fat JAR** (*uber JAR*): un único JAR que lleva dentro también las clases de todas las bibliotecas. Es lo más cómodo de distribuir. Se genera con plugins como *Maven Shade* o *Maven Assembly*.

## Crear un JAR desde Java

El paquete `java.util.jar` permite crear y leer JAR desde un programa. Este ejemplo crea uno con un manifiesto y un fichero de recursos, y después lo inspecciona:

```java-run
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Manifest manifiesto = new Manifest();
        manifiesto.getMainAttributes().put(Attributes.Name.MANIFEST_VERSION, "1.0");
        manifiesto.getMainAttributes().put(Attributes.Name.MAIN_CLASS, "es.aleprofe.agenda.Main");

        try (JarOutputStream jar = new JarOutputStream(new FileOutputStream("agenda.jar"), manifiesto)) {
            jar.putNextEntry(new JarEntry("mensajes.properties"));
            jar.write("saludo=Hola\n".getBytes(StandardCharsets.UTF_8));
            jar.closeEntry();
        }

        try (JarFile jar = new JarFile("agenda.jar")) {
            System.out.println("Clase principal: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println("  " + e.getName() + " (" + e.getSize() + " bytes)"));
        }
    }
}
```

## Otras formas de distribuir

- **jlink**: crea una versión reducida del entorno de ejecución con solo los módulos que usa tu aplicación, para distribuirla junto a ella sin que el usuario tenga que instalar Java.
- **jpackage**: genera un **instalador nativo** (`.exe`/`.msi` en Windows, `.dmg` en macOS, `.deb` en Linux) que incluye la aplicación y su propio entorno de ejecución.
- **WAR**: el formato para aplicaciones web Java que se despliegan en un servidor de aplicaciones.
- **Imágenes de contenedor** (Docker): el JAR y el entorno de ejecución empaquetados para desplegar en servidores.

> **Ojo:** Si al ejecutar `java -jar` aparece `no main manifest attribute`, el manifiesto no tiene la línea `Main-Class`. Y si aparece `NoClassDefFoundError`, falta alguna dependencia en el classpath.

> **Moka:** Tu programa no está terminado hasta que otra persona puede ejecutarlo sin tu ayuda. Empaquetar bien es el último paso del desarrollo.
