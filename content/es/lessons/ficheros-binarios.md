Un fichero de texto guarda los datos como caracteres legibles: el número 1500 ocupa cuatro caracteres, `1`, `5`, `0` y `0`. Un **fichero binario** guarda los datos tal y como están en memoria: un `int` ocupa siempre 4 bytes, valga 7 o 2 000 000. No se pueden leer con un editor de texto, pero son más compactos, más rápidos de procesar y permiten algo que el texto no: **saltar directamente** a un registro concreto.

## Texto o binario

| | Fichero de texto | Fichero binario |
| --- | --- | --- |
| Contenido | Caracteres | Bytes tal cual |
| Se abre con un editor | Sí | No (se ve basura) |
| Un `int` ocupa | Según sus cifras | Siempre 4 bytes |
| Ejemplos | `.txt`, `.csv`, `.xml`, `.java` | `.png`, `.mp3`, `.class`, `.zip` |
| Clases | `Reader`, `Writer` | `InputStream`, `OutputStream` |

## Copiar bytes

El caso más sencillo: copiar cualquier fichero, sea del tipo que sea, leyendo bloques de bytes:

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (FileOutputStream out = new FileOutputStream("origen.bin")) {
            for (int i = 0; i < 1000; i++) {
                out.write(i % 256);              // escribe un byte
            }
        }

        long copiados = 0;
        try (FileInputStream in = new FileInputStream("origen.bin");
             FileOutputStream out = new FileOutputStream("copia.bin")) {
            byte[] bloque = new byte[256];
            int leidos;
            while ((leidos = in.read(bloque)) != -1) {    // -1: fin del fichero
                out.write(bloque, 0, leidos);
                copiados += leidos;
            }
        }
        System.out.println("Copiados " + copiados + " bytes");
    }
}
```

`read(bloque)` llena el array y devuelve cuántos bytes ha leído (puede ser menos que su tamaño en el último bloque), o **`-1`** al llegar al final. Por eso se escribe `bloque, 0, leidos`, y no el array entero.

## Tipos primitivos: DataOutputStream y DataInputStream

Para guardar números, booleanos y textos en binario, sin convertirlos a texto, se envuelve el flujo en **`DataOutputStream`** y se lee con **`DataInputStream`**:

```java-run
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;

public class Main {
    public static void main(String[] args) throws IOException {
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("alumnos.dat"))) {
            out.writeUTF("Ada");     out.writeInt(19);  out.writeDouble(9.5);
            out.writeUTF("Alan");    out.writeInt(23);  out.writeDouble(7.25);
        }

        try (DataInputStream in = new DataInputStream(new FileInputStream("alumnos.dat"))) {
            while (true) {
                String nombre = in.readUTF();
                int edad = in.readInt();
                double nota = in.readDouble();
                System.out.println(nombre + ", " + edad + " años, " + nota);
            }
        } catch (EOFException e) {
            System.out.println("Fin del fichero");
        }
    }
}
```

| Escribir | Leer | Ocupa |
| --- | --- | --- |
| `writeInt` | `readInt` | 4 bytes |
| `writeLong` | `readLong` | 8 bytes |
| `writeDouble` | `readDouble` | 8 bytes |
| `writeBoolean` | `readBoolean` | 1 byte |
| `writeChar` | `readChar` | 2 bytes |
| `writeUTF` | `readUTF` | 2 bytes de longitud + el texto |

Dos reglas importantes:

- Hay que leer **en el mismo orden y con los mismos tipos** con que se escribió. El fichero no guarda qué es cada cosa: si escribes un `int` y lees un `double`, obtendrás un valor sin sentido, sin ningún error.
- Al llegar al final, los métodos `read...` lanzan **`EOFException`** (*end of file*). Es la forma de detectar el final en estos flujos.

## Acceso aleatorio

Todos los flujos vistos hasta ahora son **secuenciales**: para llegar al registro 1000 hay que leer los 999 anteriores. **`RandomAccessFile`** permite moverse a **cualquier posición** del fichero, leer y escribir en ella:

```java-run
import java.io.IOException;
import java.io.RandomAccessFile;

public class Main {
    public static void main(String[] args) throws IOException {
        try (RandomAccessFile f = new RandomAccessFile("temperaturas.dat", "rw")) {
            // Siete temperaturas: 4 bytes cada una
            int[] semana = { 18, 21, 19, 25, 24, 17, 20 };
            for (int t : semana) {
                f.writeInt(t);
            }
            System.out.println("Tamaño: " + f.length() + " bytes");

            // Leer directamente el jueves (posición 3): byte 3 * 4 = 12
            f.seek(3 * 4);
            System.out.println("Jueves: " + f.readInt());

            // Corregir el lunes sin tocar lo demás
            f.seek(0);
            f.writeInt(16);

            // Leer todo otra vez
            f.seek(0);
            while (f.getFilePointer() < f.length()) {
                System.out.print(f.readInt() + " ");
            }
            System.out.println();
        }
    }
}
```

- El modo `"r"` abre solo para leer; `"rw"` para leer y escribir (y crea el fichero si no existe).
- **`seek(posición)`** mueve el puntero al byte indicado.
- **`getFilePointer()`** dice en qué byte estás y **`length()`** cuánto mide el fichero.

## Registros de tamaño fijo

El acceso aleatorio solo funciona bien si todos los registros **ocupan lo mismo**: entonces el registro número `n` empieza en el byte `n × tamaño`. Con números es fácil; con textos, hay que fijar una longitud y rellenar:

```java
// Registro: código (int, 4 bytes) + nombre (20 chars, 40 bytes) + precio (double, 8 bytes) = 52 bytes
static final int TAM = 4 + 20 * 2 + 8;

static void escribir(RandomAccessFile f, int n, int codigo, String nombre, double precio) throws IOException {
    f.seek((long) n * TAM);
    f.writeInt(codigo);
    StringBuilder sb = new StringBuilder(nombre);
    sb.setLength(20);                  // corta o rellena hasta 20 caracteres
    f.writeChars(sb.toString());
    f.writeDouble(precio);
}
```

Es el principio en el que se basan las bases de datos: localizar un registro sin leer el fichero entero.

> **Ojo:** Un fichero binario solo lo entiende el programa que conoce su formato. Si cambias el orden o el tipo de los campos, los ficheros antiguos dejan de leerse correctamente, y sin ningún mensaje de error.

> **Moka:** Texto para lo que tienen que leer personas u otros programas; binario para lo que solo lee tu programa y tiene que ser rápido o compacto.
