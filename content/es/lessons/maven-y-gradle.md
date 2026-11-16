Compilar un proyecto con tres clases desde el IDE es inmediato. Pero un proyecto real usa decenas de **bibliotecas externas** (para conectarse a bases de datos, para pruebas, para leer JSON…), cada una con su versión y con sus propias dependencias, y tiene que compilarse igual en el ordenador de cada programador y en el servidor. Para eso existen las **herramientas de construcción** (*build tools*): **Maven** y **Gradle**.

## Qué automatizan

Una herramienta de construcción se encarga de:

- **Gestionar las dependencias**: descargar las bibliotecas que usa el proyecto, en la versión indicada, y las que estas necesitan a su vez (*dependencias transitivas*).
- **Compilar** el código de la aplicación y el de las pruebas.
- **Ejecutar las pruebas** automáticamente.
- **Empaquetar** el resultado en un JAR.
- Generar **documentación** e **informes** (cobertura de pruebas, calidad del código).

Todo se describe en un fichero del proyecto, de forma que cualquiera puede construirlo con una sola orden, sin depender de la configuración de un IDE concreto.

## Maven

**Maven** describe el proyecto en un fichero XML, el **`pom.xml`** (*Project Object Model*):

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <groupId>es.aleprofe</groupId>          <!-- organización -->
    <artifactId>agenda</artifactId>         <!-- nombre del proyecto -->
    <version>1.0.0</version>
    <packaging>jar</packaging>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

    <dependencies>
        <dependency>
            <groupId>com.google.code.gson</groupId>
            <artifactId>gson</artifactId>
            <version>2.11.0</version>
        </dependency>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <version>5.11.0</version>
            <scope>test</scope>                 <!-- solo para las pruebas -->
        </dependency>
    </dependencies>
</project>
```

Cada biblioteca se identifica por sus **coordenadas**: `groupId`, `artifactId` y `version`. Maven las descarga del **repositorio central** (Maven Central) y las guarda en un repositorio local (`~/.m2/repository`), para no volver a descargarlas.

El **ámbito** (`scope`) indica cuándo se necesita una dependencia: `compile` (por defecto, siempre), `test` (solo para compilar y ejecutar las pruebas), `provided` (la aporta el entorno de ejecución), `runtime` (solo al ejecutar).

### El ciclo de vida de Maven

Maven organiza la construcción en **fases**, y al pedir una se ejecutan todas las anteriores:

| Orden | Qué hace |
| --- | --- |
| `mvn validate` | Comprueba que el proyecto es correcto |
| `mvn compile` | Compila el código de `src/main/java` |
| `mvn test` | Compila y ejecuta las pruebas de `src/test/java` |
| `mvn package` | Empaqueta en un JAR dentro de `target/` |
| `mvn verify` | Comprobaciones adicionales (pruebas de integración) |
| `mvn install` | Copia el JAR al repositorio local, para usarlo en otros proyectos |
| `mvn clean` | Borra la carpeta `target` |

`mvn clean package` es la orden más habitual: borra lo anterior, compila, prueba y empaqueta. Si alguna prueba falla, la construcción se detiene: no se genera un JAR con errores conocidos.

Maven sigue el principio de **convención sobre configuración**: si respetas la estructura estándar (`src/main/java`, `src/test/java`…), no hay que decirle dónde está nada.

## Gradle

**Gradle** hace lo mismo, pero describe el proyecto con un **script** en lugar de XML, en Groovy (`build.gradle`) o Kotlin (`build.gradle.kts`):

```kotlin
plugins {
    java
    application
}

group = "es.aleprofe"
version = "1.0.0"

java {
    toolchain { languageVersion = JavaLanguageVersion.of(21) }
}

repositories {
    mavenCentral()
}

dependencies {
    implementation("com.google.code.gson:gson:2.11.0")
    testImplementation("org.junit.jupiter:junit-jupiter:5.11.0")
}

application {
    mainClass = "es.aleprofe.agenda.Main"
}
```

Las órdenes equivalentes son `gradle build`, `gradle test`, `gradle run` o `gradle clean`. Gradle es más flexible y suele ser más rápido en proyectos grandes, porque solo vuelve a hacer lo que ha cambiado. Es la herramienta oficial de los proyectos Android.

## Maven o Gradle

| | Maven | Gradle |
| --- | --- | --- |
| Fichero | `pom.xml` (XML) | `build.gradle(.kts)` (script) |
| Estilo | Declarativo y rígido | Programable y flexible |
| Curva de aprendizaje | Más sencilla | Algo más compleja |
| Rendimiento | Bueno | Mejor en proyectos grandes (construcción incremental y caché) |
| Uso típico | Proyectos empresariales Java | Android, proyectos grandes |

Los dos usan los mismos repositorios (Maven Central) y la misma estructura de carpetas. Todos los IDE los integran: al abrir un proyecto con `pom.xml` o `build.gradle`, el IDE lo importa, descarga las dependencias y configura el classpath.

## El *wrapper*

Muchos proyectos incluyen un **wrapper** (`mvnw` o `gradlew`): un pequeño script que descarga la versión exacta de Maven o Gradle que necesita el proyecto. Así no hace falta tenerlos instalados y todos usan la misma versión: basta con `./mvnw package` o `./gradlew build`.

> **Ojo:** Fija siempre la **versión** de cada dependencia. Si no, una actualización de una biblioteca puede romper tu proyecto sin que hayas cambiado nada.

> **Moka:** Si para compilar tu proyecto hace falta una explicación de diez pasos, falta automatizar. Con Maven o Gradle, la explicación es una sola orden.
