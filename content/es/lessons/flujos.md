Todo lo que tus programas han hecho hasta ahora desaparece al terminar: las variables viven en memoria y la memoria se libera. Para que los datos **persistan** hay que guardarlos fuera, normalmente en ficheros. En Java, toda la entrada y salida de datos (teclado, pantalla, ficheros, red) se hace con el mismo concepto: los **flujos**.

## Qué es un flujo

Un **flujo** (*stream*) es un canal por el que los datos viajan en una sola dirección, de uno en uno y en orden:

- Un **flujo de entrada** lleva datos desde un origen (un fichero, el teclado, la red) **hacia** el programa.
- Un **flujo de salida** lleva datos **desde** el programa hacia un destino (un fichero, la pantalla).

Lo interesante es que el programa no necesita saber qué hay al otro lado: leer de un fichero o del teclado se hace con los mismos métodos. Ya los conoces: `System.in` es un flujo de entrada y `System.out` uno de salida.

(No confundas estos flujos de `java.io` con los *streams* de colecciones de la UT9: comparten nombre en inglés, pero no tienen nada que ver.)

## Bytes y caracteres

Java distingue dos familias de flujos según la unidad de información que transportan:

| | Flujos de bytes | Flujos de caracteres |
| --- | --- | --- |
| Unidad | `byte` (8 bits) | `char` (texto) |
| Clases base | `InputStream`, `OutputStream` | `Reader`, `Writer` |
| Para | Datos binarios: imágenes, sonido, objetos | Texto: `.txt`, `.csv`, `.xml`, `.java` |
| Ejemplos | `FileInputStream`, `FileOutputStream` | `FileReader`, `FileWriter` |

Los flujos de caracteres se encargan de la **codificación**: traducen los bytes del fichero a letras según un juego de caracteres (UTF-8, ISO-8859-1…). Por eso, para texto, usa siempre flujos de caracteres; si lees un texto byte a byte, las letras con tilde se romperán.

## La jerarquía

```plantuml
title Flujos de bytes
left to right direction
skinparam nodesep 12
skinparam ranksep 60
abstract class InputStream
abstract class OutputStream
InputStream <|-- FileInputStream
InputStream <|-- BufferedInputStream
InputStream <|-- DataInputStream
InputStream <|-- ObjectInputStream
OutputStream <|-- FileOutputStream
OutputStream <|-- BufferedOutputStream
OutputStream <|-- DataOutputStream
OutputStream <|-- ObjectOutputStream
OutputStream <|-- PrintStream
note right of PrintStream : la clase de System.out
```

```plantuml
title Flujos de caracteres
left to right direction
skinparam nodesep 12
skinparam ranksep 60
abstract class Reader
abstract class Writer
Reader <|-- InputStreamReader
InputStreamReader <|-- FileReader
Reader <|-- BufferedReader
Reader <|-- StringReader
Writer <|-- OutputStreamWriter
OutputStreamWriter <|-- FileWriter
Writer <|-- BufferedWriter
Writer <|-- PrintWriter
Writer <|-- StringWriter
```

Hay muchas clases, pero responden a una idea sencilla.

## Flujos que envuelven a otros

Algunas clases se conectan directamente con un origen o destino (un fichero, un array, un texto). Otras **envuelven** a un flujo existente para añadirle una capacidad: un búfer, leer por líneas, escribir tipos primitivos, escribir objetos… Se encadenan como capas:

```java
BufferedReader lector = new BufferedReader(new FileReader("datos.txt"));
//                      └─ capa: lee por líneas     └─ origen: el fichero
```

Ya lo habías hecho con el teclado sin saberlo: `new Scanner(System.in)` envuelve el flujo de bytes `System.in` en un objeto que sabe leer números y palabras.

## Leer y escribir texto en memoria

Para practicar sin tocar el disco, Java tiene flujos cuyo origen o destino es un `String`. Funcionan exactamente igual que los de fichero:

```java-run
import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;
import java.io.StringReader;
import java.io.StringWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        // Escribir en un flujo de caracteres
        StringWriter destino = new StringWriter();
        try (PrintWriter salida = new PrintWriter(destino)) {
            salida.println("Primera línea");
            salida.printf("Pi vale %.2f%n", Math.PI);
            salida.println("Última línea");
        }

        // Leer de un flujo de caracteres, línea a línea
        String texto = destino.toString();
        try (BufferedReader entrada = new BufferedReader(new StringReader(texto))) {
            String linea;
            int n = 1;
            while ((linea = entrada.readLine()) != null) {
                System.out.println(n + ": " + linea);
                n++;
            }
        }
    }
}
```

Fíjate en tres cosas que se repetirán con los ficheros:

- `PrintWriter` ofrece `println` y `printf`, como `System.out`.
- `BufferedReader.readLine()` devuelve cada línea **sin** el salto, y `null` cuando no quedan más. El bucle `while ((linea = ...) != null)` es el patrón clásico de lectura.
- Los flujos son **recursos**: se abren en un **try-with-resources** (UT8) para que se cierren solos.

## Los flujos estándar

Todo programa tiene tres flujos abiertos desde el principio:

| Flujo | Tipo | Para |
| --- | --- | --- |
| `System.in` | `InputStream` | Entrada estándar (normalmente, el teclado) |
| `System.out` | `PrintStream` | Salida estándar (normalmente, la pantalla) |
| `System.err` | `PrintStream` | Salida de errores |

`System.err` es una salida independiente para los mensajes de error. En la terminal se ven mezclados con los de `System.out`, pero se pueden redirigir por separado. Las trazas de las excepciones salen por ahí.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Esto es la salida normal");
        System.err.println("Esto es un aviso de error");
    }
}
```

## El búfer

Escribir en disco carácter a carácter es muy lento: cada operación implica al sistema operativo. Un **búfer** acumula los datos en memoria y los envía en bloques grandes. Por eso casi siempre se envuelve el flujo de fichero en un `BufferedReader` o `BufferedWriter`.

La consecuencia: lo escrito puede quedarse en el búfer sin llegar al destino hasta que se llama a **`flush()`** o se **cierra** el flujo. Si un programa escribe en un fichero y no lo cierra, el fichero puede quedar vacío o a medias. Otra razón para usar siempre try-with-resources.

## IOException

Casi todas las operaciones de E/S pueden lanzar **`IOException`**, que es **checked**: el disco puede llenarse, el fichero puede no existir o no tener permisos. El compilador te obligará a capturarla o a declararla con `throws`, como viste en la UT8.

> **Ojo:** Para leer texto, no uses `FileInputStream` y conviertas los bytes a mano: te equivocarás con las tildes y la ñ. Usa los lectores de caracteres indicando la codificación, o las utilidades de `java.nio.file` que verás en esta unidad.

> **Moka:** Un flujo es una tubería: a un lado hay datos y al otro tu programa. Lo bueno es que todas las tuberías se manejan igual, vengan de un fichero, del teclado o de internet.
