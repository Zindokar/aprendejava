Compiling a project with three classes from the IDE is instant. But a real project uses dozens of **external libraries** (to connect to databases, for testing, to read JSON…), each with its version and its own dependencies, and it has to compile the same way on every programmer's computer and on the server. That's what **build tools** are for: **Maven** and **Gradle**.

## What they automate

A build tool takes care of:

- **Managing dependencies**: downloading the libraries the project uses, in the specified version, and the ones those need in turn (*transitive dependencies*).
- **Compiling** the application's code and the tests' code.
- **Running the tests** automatically.
- **Packaging** the result in a JAR.
- Generating **documentation** and **reports** (test coverage, code quality).

Everything is described in a project file, so that anyone can build it with a single command, without depending on a particular IDE's configuration.

## Maven

**Maven** describes the project in an XML file, the **`pom.xml`** (*Project Object Model*):

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>          <!-- organisation -->
    <artifactId>contacts</artifactId>       <!-- name of the project -->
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
            <scope>test</scope>                 <!-- only for the tests -->
        </dependency>
    </dependencies>
</project>
```

Each library is identified by its **coordinates**: `groupId`, `artifactId` and `version`. Maven downloads them from the **central repository** (Maven Central) and stores them in a local repository (`~/.m2/repository`), so as not to download them again.

The **scope** indicates when a dependency is needed: `compile` (the default, always), `test` (only to compile and run the tests), `provided` (supplied by the runtime environment), `runtime` (only when running).

### The Maven life cycle

Maven organises the build into **phases**, and asking for one runs all the previous ones:

| Command | What it does |
| --- | --- |
| `mvn validate` | Checks that the project is correct |
| `mvn compile` | Compiles the code in `src/main/java` |
| `mvn test` | Compiles and runs the tests in `src/test/java` |
| `mvn package` | Packages into a JAR inside `target/` |
| `mvn verify` | Additional checks (integration tests) |
| `mvn install` | Copies the JAR to the local repository, to use it in other projects |
| `mvn clean` | Deletes the `target` folder |

`mvn clean package` is the most common command: it deletes what was there, compiles, tests and packages. If any test fails, the build stops: a JAR with known errors isn't generated.

Maven follows the principle of **convention over configuration**: if you respect the standard structure (`src/main/java`, `src/test/java`…), you don't have to tell it where anything is.

## Gradle

**Gradle** does the same, but describes the project with a **script** instead of XML, in Groovy (`build.gradle`) or Kotlin (`build.gradle.kts`):

```kotlin
plugins {
    java
    application
}

group = "com.example"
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
    mainClass = "com.example.contacts.Main"
}
```

The equivalent commands are `gradle build`, `gradle test`, `gradle run` or `gradle clean`. Gradle is more flexible and is usually faster in large projects, because it only redoes what has changed. It is the official tool for Android projects.

## Maven or Gradle

| | Maven | Gradle |
| --- | --- | --- |
| File | `pom.xml` (XML) | `build.gradle(.kts)` (script) |
| Style | Declarative and rigid | Programmable and flexible |
| Learning curve | Simpler | Somewhat more complex |
| Performance | Good | Better in large projects (incremental build and cache) |
| Typical use | Enterprise Java projects | Android, large projects |

Both use the same repositories (Maven Central) and the same folder structure. All IDEs integrate them: when you open a project with a `pom.xml` or `build.gradle`, the IDE imports it, downloads the dependencies and sets up the classpath.

## The *wrapper*

Many projects include a **wrapper** (`mvnw` or `gradlew`): a small script that downloads the exact version of Maven or Gradle the project needs. That way you don't need them installed and everyone uses the same version: `./mvnw package` or `./gradlew build` is enough.

> **Watch out:** Always fix the **version** of each dependency. Otherwise, an update of a library can break your project without you having changed anything.

> **Moka:** If compiling your project needs a ten-step explanation, something is missing automation. With Maven or Gradle, the explanation is a single command.
