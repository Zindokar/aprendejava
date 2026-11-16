Antes de programar en tu ordenador necesitas dos cosas: el **JDK**, que compila y ejecuta Java, y un **IDE** que lo use. En esta lección verás qué instalar, de dónde y cómo comprobar que todo funciona. Los pasos exactos cambian con cada versión, así que aquí tienes los conceptos y lo que debes verificar.

## Paso 1: el JDK

El **JDK** (*Java Development Kit*) contiene el compilador `javac`, la máquina virtual y las bibliotecas. Hay varias **distribuciones** de OpenJDK, todas con el mismo Java:

| Distribución | Quién la mantiene |
| --- | --- |
| **Eclipse Temurin** (Adoptium) | Fundación Eclipse; gratuita y muy usada |
| **Oracle OpenJDK** / **Oracle JDK** | Oracle |
| **Microsoft Build of OpenJDK**, **Amazon Corretto** | Microsoft, Amazon |

Elige una versión **LTS** (*Long Term Support*): son las que reciben actualizaciones durante años. Las LTS recientes son **17**, **21** y **25**. Este curso usa Java 21.

### Comprobar la instalación

Abre una terminal y escribe:

```text
java -version
javac -version
```

Las dos órdenes deben responder con la versión instalada. Si `javac` no se encuentra, tienes solo un entorno de ejecución o el JDK no está en el `PATH`.

### Variables de entorno

Dos variables del sistema intervienen:

- **`PATH`**: la lista de carpetas donde el sistema busca los programas que escribes en la terminal. Debe incluir la carpeta `bin` del JDK para que funcionen `java` y `javac`.
- **`JAVA_HOME`**: la carpeta raíz del JDK (por ejemplo, `C:\Program Files\Eclipse Adoptium\jdk-21`). La usan Maven, Gradle y otras herramientas para encontrar Java.

Los instaladores suelen configurarlas solos (en Temurin, marcando la opción correspondiente). Un programa Java puede consultarlas:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("java.home: " + System.getProperty("java.home"));
        System.out.println("JAVA_HOME: " + System.getenv("JAVA_HOME"));
        String path = System.getenv("PATH");
        System.out.println("Carpetas en el PATH: " + (path == null ? 0 : path.split(java.io.File.pathSeparator).length));
    }
}
```

## Paso 2: el IDE

| IDE | Cómo instalarlo |
| --- | --- |
| **IntelliJ IDEA** | Descargar de jetbrains.com (edición *Community*, o *Ultimate* con licencia educativa). Puede descargar él mismo un JDK desde *Project Structure → SDK* |
| **Eclipse** | Descargar el instalador de eclipse.org y elegir *Eclipse IDE for Java Developers* |
| **Visual Studio Code** | Instalar VS Code y, dentro, el *Extension Pack for Java* de Microsoft |
| **NetBeans** | Descargar de netbeans.apache.org |

Todos necesitan saber **qué JDK usar**. Normalmente lo detectan; si no, se indica en la configuración del proyecto o del IDE.

## Paso 3: el primer proyecto

Comprueba que todo funciona con el programa de siempre:

1. Crea un proyecto Java nuevo (en IntelliJ: *New Project → Java*, eligiendo el JDK).
2. Crea una clase `Main` con un `main` que imprima algo.
3. Ejecútala con el botón ▶ o el atajo de ejecución.
4. Comprueba la salida en la consola del IDE.

Si la ventana de salida muestra tu mensaje, el JDK y el IDE están bien configurados.

## Problemas habituales

| Síntoma | Causa probable |
| --- | --- |
| `'javac' no se reconoce como un comando` | El JDK no está en el `PATH`, o se instaló solo un JRE |
| El IDE dice *Project JDK is not defined* | No se ha elegido JDK para el proyecto |
| `UnsupportedClassVersionError` al ejecutar | Se compiló con una versión de Java más nueva que la que ejecuta |
| Funciona en el IDE pero no en la terminal | El IDE usa un JDK distinto del que hay en el `PATH` |

El caso de `UnsupportedClassVersionError` es instructivo: un `.class` compilado con Java 21 no puede ejecutarse en una JVM 17, porque el bytecode lleva la versión con la que se compiló. Al revés sí funciona.

> **Ojo:** Tener varias versiones de Java instaladas es normal, pero hay que saber cuál usa cada cosa. Ante un error raro, comprueba con `java -version` en la terminal y en la configuración del proyecto del IDE.

> **Moka:** Instalar bien el entorno es la primera tarea de cada proyecto. Hazla con calma y comprueba cada paso; ahorrarás horas de errores misteriosos.
