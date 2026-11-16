Las clases de `java.io` llevan en Java desde el principio y las encontrarás en mucho código. Pero desde Java 7 existe una API más moderna y mucho más cómoda para trabajar con ficheros y carpetas: **`java.nio.file`**, con dos protagonistas: **`Path`**, que representa una ruta, y **`Files`**, una clase de utilidad con métodos estáticos para casi todo.

## Path: una ruta

Un **`Path`** representa la ubicación de un fichero o carpeta, exista o no. Se crea con `Path.of` (o `Paths.get`, su nombre antiguo):

```java-run
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) {
        Path p = Path.of("datos", "2025", "notas.csv");

        System.out.println(p);                       // datos/2025/notas.csv
        System.out.println(p.getFileName());         // notas.csv
        System.out.println(p.getParent());           // datos/2025
        System.out.println(p.isAbsolute());          // false: es relativa
        System.out.println(p.toAbsolutePath());      // la ruta completa
        System.out.println(p.resolveSibling("faltas.csv"));
    }
}
```

`Path.of` une las partes con el separador correcto del sistema operativo (`/` en Linux y macOS, `\` en Windows), así que el mismo código funciona en todos.

| Ruta | Ejemplo | Se resuelve desde |
| --- | --- | --- |
| **Absoluta** | `/home/ada/notas.csv`, `C:\datos\notas.csv` | La raíz del disco |
| **Relativa** | `notas.csv`, `datos/notas.csv` | La carpeta de trabajo del programa |

## Leer y escribir en una línea

La gran ventaja de `Files`: las operaciones habituales con ficheros pequeños se hacen en **una sola llamada**, sin abrir ni cerrar flujos a mano:

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path fichero = Path.of("saludo.txt");

        // Escribir un texto entero
        Files.writeString(fichero, "Hola\nmundo\n");

        // Leerlo entero
        String contenido = Files.readString(fichero);
        System.out.print(contenido);

        // Escribir una lista de líneas
        Files.write(Path.of("ciudades.txt"), List.of("Sevilla", "Cádiz", "Huelva"));

        // Leer todas las líneas en una lista
        List<String> lineas = Files.readAllLines(Path.of("ciudades.txt"));
        System.out.println(lineas.size() + " ciudades: " + lineas);
    }
}
```

| Método | Qué hace |
| --- | --- |
| `Files.readString(p)` | Devuelve todo el contenido como un `String` |
| `Files.readAllLines(p)` | Devuelve una `List<String>` con las líneas |
| `Files.lines(p)` | Un `Stream<String>` de líneas (para ficheros grandes) |
| `Files.writeString(p, texto)` | Escribe el texto (crea o sustituye el fichero) |
| `Files.write(p, lineas)` | Escribe una colección de líneas |

Todos usan UTF-8 por defecto y lanzan `IOException`.

Para **añadir** al final en lugar de sustituir, se pasa una opción:

```java
Files.writeString(p, "otra línea\n", StandardOpenOption.CREATE, StandardOpenOption.APPEND);
```

## Ficheros grandes: lines y streams

`readAllLines` carga el fichero entero en memoria. Con ficheros enormes es mejor **`Files.lines`**, que va leyendo según se necesita y devuelve un stream de la UT9. Como abre el fichero, se usa en un try-with-resources:

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Stream;

public class Main {
    public static void main(String[] args) throws IOException {
        Files.write(Path.of("notas.txt"), List.of("7", "4", "9", "5", "10", "3"));

        try (Stream<String> lineas = Files.lines(Path.of("notas.txt"))) {
            long aprobados = lineas.mapToInt(Integer::parseInt).filter(n -> n >= 5).count();
            System.out.println("Aprobados: " + aprobados);
        }
    }
}
```

## Consultar y gestionar ficheros

```java-run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;

public class Main {
    public static void main(String[] args) throws IOException {
        Path carpeta = Path.of("copias");
        Path original = Path.of("informe.txt");

        Files.writeString(original, "Informe trimestral");
        Files.createDirectories(carpeta);                  // crea la carpeta (y las intermedias)

        Path copia = carpeta.resolve("informe-copia.txt"); // copias/informe-copia.txt
        Files.copy(original, copia, StandardCopyOption.REPLACE_EXISTING);

        System.out.println(Files.exists(copia));
        System.out.println(Files.isDirectory(carpeta));
        System.out.println(Files.size(copia) + " bytes");

        Files.move(copia, carpeta.resolve("informe-final.txt"));
        Files.delete(original);
        System.out.println(Files.exists(original));

        try (var contenido = Files.list(carpeta)) {        // listar una carpeta
            contenido.forEach(System.out::println);
        }
    }
}
```

| Método | Qué hace |
| --- | --- |
| `Files.exists(p)`, `Files.isDirectory(p)`, `Files.isRegularFile(p)` | Consultas |
| `Files.size(p)` | Tamaño en bytes |
| `Files.createDirectory(p)` / `createDirectories(p)` | Crear carpeta / con sus intermedias |
| `Files.copy(origen, destino)` | Copiar |
| `Files.move(origen, destino)` | Mover o renombrar |
| `Files.delete(p)` / `deleteIfExists(p)` | Borrar (una carpeta, solo si está vacía) |
| `Files.list(carpeta)` | Stream con el contenido de una carpeta |
| `Files.walk(carpeta)` | Stream con todo lo que hay dentro, recursivamente |

`carpeta.resolve("nombre")` construye la ruta de algo que está **dentro** de `carpeta`.

## Errores habituales

Las excepciones de `Files` son más precisas que las de `java.io`, todas subclases de `IOException`:

| Excepción | Cuándo |
| --- | --- |
| `NoSuchFileException` | El fichero o carpeta no existe |
| `FileAlreadyExistsException` | El destino ya existe (`copy`, `move`, `createDirectory`) |
| `DirectoryNotEmptyException` | Se intenta borrar una carpeta con contenido |
| `AccessDeniedException` | Sin permisos |

## ¿java.io o java.nio.file?

| Necesitas… | Usa |
| --- | --- |
| Leer o escribir un fichero de texto pequeño de una vez | `Files.readString`, `readAllLines`, `writeString`, `write` |
| Procesar un fichero grande línea a línea | `Files.lines` o `Files.newBufferedReader(p)` |
| Copiar, mover, borrar, listar carpetas | `Files` |
| Mantener código antiguo | `java.io` (`File`, `FileReader`…) |

`Files.newBufferedReader(p)` y `Files.newBufferedWriter(p)` devuelven los mismos `BufferedReader` y `BufferedWriter` de la lección anterior, así que puedes mezclar las dos APIs. Si te encuentras con un `File` antiguo, `file.toPath()` lo convierte en `Path`.

> **Ojo:** `Files.delete` borra **de verdad**: no pasa por la papelera. Y `Files.copy` sin `REPLACE_EXISTING` falla si el destino existe, lo que es una protección útil.

> **Moka:** Para el día a día, `Files` resuelve en una línea lo que con `java.io` eran diez. Guarda los flujos clásicos para cuando necesites control fino.
