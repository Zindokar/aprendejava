En el IDE no se trabaja con ficheros sueltos, sino con **proyectos**: una carpeta con una estructura conocida que contiene el código, los recursos, la configuración y las dependencias. Entender esa estructura te permite saber dónde va cada cosa y qué hace el IDE cuando pulsas «Ejecutar».

## Estructura de un proyecto Java

Un proyecto Java sencillo creado por el IDE tiene este aspecto:

```text
mi-proyecto/
├── src/                        ← código fuente
│   └── es/aleprofe/agenda/     ← paquete es.aleprofe.agenda
│       ├── Main.java
│       └── Contacto.java
├── out/  (o bin/)              ← clases compiladas (.class), las genera el IDE
├── .idea/  (o .project, .settings)   ← configuración del IDE
└── mi-proyecto.iml
```

Los proyectos que usan **Maven** o **Gradle** (que verás en esta unidad) siguen una estructura estándar, la misma en todos los IDE:

```text
mi-proyecto/
├── pom.xml  (o build.gradle)   ← descripción del proyecto y sus dependencias
├── src/
│   ├── main/
│   │   ├── java/               ← código de la aplicación
│   │   └── resources/          ← ficheros de configuración, imágenes, textos…
│   └── test/
│       ├── java/               ← código de las pruebas
│       └── resources/
└── target/  (o build/)         ← todo lo generado: .class, .jar, informes
```

Separar el código de la aplicación (`main`) del de las pruebas (`test`) es fundamental: las pruebas se ejecutan durante el desarrollo, pero no se incluyen en el programa que se entrega.

## Paquetes y carpetas

Como viste en la UT6 de Programación, cada paquete es una carpeta. La clase `es.aleprofe.agenda.Contacto` está en `src/main/java/es/aleprofe/agenda/Contacto.java`, y su primera línea es `package es.aleprofe.agenda;`. El IDE crea las carpetas y la línea `package` por ti, y las actualiza si mueves la clase.

## Qué hace el IDE al ejecutar

Cuando pulsas «Ejecutar» sobre una clase con `main`, el IDE:

1. **Compila** los ficheros `.java` que han cambiado (compilación incremental) y deja los `.class` en la carpeta de salida (`out/`, `bin/` o `target/classes`).
2. Construye el **classpath**: la lista de carpetas y JAR donde la JVM debe buscar las clases (tus `.class` y las bibliotecas).
3. Lanza la JVM con una orden equivalente a esta:

```text
java -cp target/classes:lib/libreria.jar es.aleprofe.agenda.Main argumento1 argumento2
```

4. Muestra la salida en la consola del IDE.

Toda esta información se guarda en una **configuración de ejecución** (*run configuration*): qué clase ejecutar, con qué argumentos, qué variables de entorno, qué JDK… Puedes tener varias, por ejemplo una para probar con un fichero de datos y otra con otro.

## Argumentos de la línea de órdenes

El parámetro `String[] args` del `main` recibe los argumentos que se escriben tras el nombre de la clase. En el IDE se configuran en la configuración de ejecución (*Program arguments*). Son muy útiles para indicar, por ejemplo, el fichero que debe procesar un programa:

```java
public class Main {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Uso: java Main <fichero>");
            return;
        }
        System.out.println("Procesando " + args[0]);
    }
}
```

En este playground no se pueden pasar argumentos, por eso los ejercicios leen de la entrada estándar.

## Compilar desde la terminal

Para entender el classpath, nada mejor que compilar un proyecto con paquetes a mano:

```text
javac -d out src/es/aleprofe/agenda/*.java
java -cp out es.aleprofe.agenda.Main
```

- `-d out` indica la carpeta de destino; `javac` crea dentro la estructura de paquetes.
- `-cp out` (*classpath*) dice a la JVM dónde buscar las clases.
- La clase principal se indica con su **nombre completo**, con paquete.

## Errores y avisos

El IDE clasifica lo que detecta:

| Tipo | Significado |
| --- | --- |
| **Error** (rojo) | El código no compila |
| **Aviso** (amarillo) | Compila, pero algo es sospechoso: una variable que no se usa, un *import* sobrante, un posible `null` |
| **Sugerencia** | Una forma más clara de escribir lo mismo |

Los avisos merecen atención: muchas veces señalan errores reales. Con el atajo de «acción rápida» (*Alt+Intro* en IntelliJ, *Ctrl+1* en Eclipse) el IDE propone cómo resolverlos.

## Qué no se versiona

De la estructura del proyecto, algunas carpetas se generan y otras dependen del ordenador de cada uno. Con Git se excluyen en `.gitignore`:

```text
target/
out/
bin/
build/
*.class
.idea/workspace.xml
```

> **Ojo:** No edites a mano los ficheros de la carpeta de salida (`target`, `out`): se regeneran en cada compilación y perderías los cambios. Lo que cambies, cámbialo en `src`.

> **Moka:** Una estructura de proyecto estándar es como un idioma común: cualquier programador que abra tu proyecto sabrá dónde buscar el código, las pruebas y la configuración.
