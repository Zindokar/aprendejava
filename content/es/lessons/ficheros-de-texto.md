Con los flujos entendidos, guardar y recuperar texto de un fichero es cuestión de elegir las clases adecuadas. En esta lección usarás las clásicas de `java.io`: **`FileWriter`** y **`BufferedWriter`** para escribir, **`FileReader`** y **`BufferedReader`** para leer.

> **En este playground** cada ejecución dispone de una carpeta de trabajo vacía y temporal: puedes crear ficheros con rutas relativas (`"notas.txt"`), leerlos y modificarlos, pero todo desaparece al terminar el programa. Por eso los ejemplos escriben el fichero y lo leen en la misma ejecución.

## Escribir un fichero de texto

```java-run
import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;

public class Main {
    public static void main(String[] args) {
        try (BufferedWriter out = new BufferedWriter(new FileWriter("compra.txt"))) {
            out.write("pan");
            out.newLine();
            out.write("leche");
            out.newLine();
            out.write("huevos");
            out.newLine();
            System.out.println("Fichero guardado");
        } catch (IOException e) {
            System.out.println("No se pudo escribir: " + e.getMessage());
        }
    }
}
```

- `new FileWriter("compra.txt")` **crea** el fichero, o lo **vacía** si ya existía.
- `write` escribe texto tal cual; `newLine` añade el salto de línea del sistema.
- El try-with-resources cierra el flujo, y al cerrar se vuelca el búfer al disco.

Si prefieres `println` y `printf`, envuelve el `FileWriter` en un **`PrintWriter`**:

```java
try (PrintWriter out = new PrintWriter(new FileWriter("notas.txt"))) {
    out.printf("%s;%.2f%n", "Ada", 9.5);
}
```

## Leer un fichero de texto

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        // Preparamos el fichero
        try (PrintWriter out = new PrintWriter(new FileWriter("compra.txt"))) {
            out.println("pan");
            out.println("leche");
            out.println("huevos");
        }

        // Lo leemos línea a línea
        try (BufferedReader in = new BufferedReader(new FileReader("compra.txt"))) {
            String linea;
            while ((linea = in.readLine()) != null) {
                System.out.println("- " + linea);
            }
        }
    }
}
```

Si el fichero no existe, el constructor de `FileReader` lanza **`FileNotFoundException`** (una subclase de `IOException`).

## Añadir al final

Para **añadir** sin borrar lo que ya hay, se pasa `true` como segundo argumento de `FileWriter` (modo *append*):

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        registrar("Arranca el programa");
        registrar("El usuario inicia sesión");
        registrar("El usuario sale");

        try (BufferedReader in = new BufferedReader(new FileReader("registro.log"))) {
            in.lines().forEach(System.out::println);
        }
    }

    static void registrar(String mensaje) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("registro.log", true))) {
            out.println(mensaje);
        }
    }
}
```

Cada llamada abre el fichero, añade una línea al final y lo cierra. Sin el `true`, solo quedaría el último mensaje. Fíjate también en `in.lines()`, que convierte las líneas del fichero en un stream de la UT9.

## La codificación

`FileReader` y `FileWriter` usan la codificación por defecto de la plataforma (desde Java 18, UTF-8 en todas). Si tienes que leer un fichero con otra codificación, por ejemplo uno antiguo de Windows, indícala:

```java
new FileReader("antiguo.txt", StandardCharsets.ISO_8859_1)
```

Si un texto aparece con símbolos raros donde debería haber tildes (`camiÃ³n` en lugar de `camión`), casi siempre es que se ha leído con una codificación distinta de la que se usó al escribir.

## Ficheros con estructura: CSV

Muchos ficheros de texto guardan **registros**: una línea por elemento y los campos separados por un carácter. Es el formato **CSV** (*comma-separated values*), que abre cualquier hoja de cálculo. En España se suele usar `;` como separador, porque la coma es el separador decimal.

```java-run
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;

public class Main {
    public static void main(String[] args) throws IOException {
        try (PrintWriter out = new PrintWriter(new FileWriter("alumnos.csv"))) {
            out.println("nombre;ciclo;nota");
            out.println("Ada;DAM;9.5");
            out.println("Alan;ASIR;7");
            out.println("Grace;DAM;8.25");
        }

        double suma = 0;
        int cuantos = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("alumnos.csv"))) {
            in.readLine();                              // saltar la cabecera
            String linea;
            while ((linea = in.readLine()) != null) {
                String[] campos = linea.split(";");
                String nombre = campos[0];
                double nota = Double.parseDouble(campos[2]);
                System.out.println(nombre + " (" + campos[1] + "): " + nota);
                suma += nota;
                cuantos++;
            }
        }
        System.out.printf("Media: %.2f%n", suma / cuantos);
    }
}
```

El esquema es siempre el mismo: leer una línea, partirla con `split` y convertir cada campo a su tipo. Lo natural es crear un objeto con cada línea (un `Alumno`) y guardarlo en una lista.

## Comprobar antes de leer

La clase **`File`** representa una ruta y permite consultar información sin abrir el fichero:

```java
File f = new File("datos.txt");
if (f.exists() && f.isFile()) {
    System.out.println(f.getName() + ": " + f.length() + " bytes");
}
```

En la próxima lección verás `Path` y `Files`, que hacen todo esto (y más) de forma más moderna.

> **Ojo:** Abrir un `FileWriter` sin `true` **borra** el contenido del fichero en ese mismo momento, aunque después no escribas nada. Piénsalo dos veces antes de abrir para escritura un fichero que quieres conservar.

> **Moka:** Leer un fichero es siempre el mismo bucle: abrir con try-with-resources, `readLine` hasta `null`, procesar cada línea. Apréndetelo de memoria: lo escribirás cientos de veces.
