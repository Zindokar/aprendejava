Un `String` es, en el fondo, un array de caracteres con métodos. Todo lo que has aprendido de arrays (recorrer, contar, buscar, acumular) sirve para **procesar texto**: contar palabras, dar la vuelta a una frase, cifrar un mensaje. En esta lección juntarás `String`, `char` y `StringBuilder` para hacerlo bien.

## Recorrer un texto

Carácter a carácter, con un índice o con un for-each sobre `toCharArray()`:

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "Hola Java";

        for (int i = 0; i < texto.length(); i++) {
            System.out.print(texto.charAt(i) + "-");
        }
        System.out.println();

        int espacios = 0;
        for (char c : texto.toCharArray()) {
            if (c == ' ') {
                espacios++;
            }
        }
        System.out.println("Espacios: " + espacios);
    }
}
```

Recuerda: `charAt` devuelve un `char`, y los `char` se comparan con `==` y se escriben con comillas **simples**.

## Los char son números

Cada carácter tiene un código numérico, y los de las letras son **consecutivos**: `'a'` vale 97, `'b'` 98... Eso permite hacer aritmética con ellos:

```java-run
public class Main {
    public static void main(String[] args) {
        char letra = 'c';

        System.out.println((int) letra);            // su código
        System.out.println((char) (letra + 1));     // la letra siguiente
        System.out.println(letra - 'a');            // su posición en el alfabeto, desde 0
        System.out.println(letra >= 'a' && letra <= 'z');

        char digito = '7';
        System.out.println(digito - '0');           // el valor numérico del dígito
    }
}
```

`letra - 'a'` y `digito - '0'` son dos trucos clásicos: convierten una letra en su número de orden y un carácter dígito en su valor.

## El problema de concatenar en un bucle

Como los `String` son inmutables, cada `+=` crea un **texto nuevo** copiando todo lo anterior. En un bucle largo eso supone miles de objetos desechados:

```java
String resultado = "";
for (int i = 0; i < 10000; i++) {
    resultado += i;        // crea 10 000 String intermedios
}
```

## StringBuilder

**`StringBuilder`** es un texto **mutable**: se modifica el mismo objeto, sin crear copias. Es la herramienta adecuada para construir un texto por partes.

| Método | Qué hace |
| --- | --- |
| `append(x)` | Añade al final (admite cualquier tipo) |
| `insert(pos, x)` | Inserta en una posición |
| `deleteCharAt(pos)` | Borra un carácter |
| `delete(desde, hasta)` | Borra un tramo |
| `setCharAt(pos, c)` | Sustituye un carácter |
| `reverse()` | Le da la vuelta |
| `length()`, `charAt(pos)` | Igual que en `String` |
| `toString()` | Devuelve el `String` resultante |

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Java");

        sb.append(" 21");
        sb.insert(0, "Hola, ");
        sb.setCharAt(0, 'h');
        System.out.println(sb);

        sb.reverse();
        System.out.println(sb);

        String resultado = sb.toString();
        System.out.println(resultado.length());
    }
}
```

## Construir un texto transformado

El patrón habitual: recorrer el texto original, decidir qué hacer con cada carácter y añadir el resultado a un `StringBuilder`. Por ejemplo, quitar las vocales:

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "Programar en Java";
        StringBuilder sinVocales = new StringBuilder();

        for (char c : texto.toCharArray()) {
            if ("aeiouAEIOU".indexOf(c) == -1) {
                sinVocales.append(c);
            }
        }

        System.out.println(sinVocales);
    }
}
```

`"aeiouAEIOU".indexOf(c)` es un atajo para preguntar «¿es `c` una de estas letras?»: devuelve `-1` si no lo es.

## Un cifrado sencillo

El **cifrado César** sustituye cada letra por la que está unas posiciones más adelante en el alfabeto. Combina todo lo anterior: aritmética de `char`, módulo para dar la vuelta al llegar a la `z` y un `StringBuilder`:

```java-run
public class Main {
    public static void main(String[] args) {
        String mensaje = "hola zeta";
        int desplazamiento = 3;
        StringBuilder cifrado = new StringBuilder();

        for (char c : mensaje.toCharArray()) {
            if (c >= 'a' && c <= 'z') {
                int posicion = (c - 'a' + desplazamiento) % 26;
                cifrado.append((char) ('a' + posicion));
            } else {
                cifrado.append(c);
            }
        }

        System.out.println(cifrado);
    }
}
```

## Palabras: split y join

Para trabajar palabra a palabra, `split` trocea un texto y devuelve un array de `String`:

```java-run
public class Main {
    public static void main(String[] args) {
        String frase = "el veloz murciélago hindú";
        String[] palabras = frase.split(" ");

        System.out.println("Palabras: " + palabras.length);

        String masLarga = palabras[0];
        for (String p : palabras) {
            if (p.length() > masLarga.length()) {
                masLarga = p;
            }
        }
        System.out.println("La más larga: " + masLarga);

        System.out.println(String.join("-", palabras));
    }
}
```

Si entre las palabras puede haber **varios espacios seguidos**, `split(" ")` genera palabras vacías. La solución es `texto.trim().split("\\s+")`, que separa por «uno o más espacios»; lo entenderás del todo en la siguiente lección, sobre expresiones regulares.

## ¿String o StringBuilder?

| Situación | Usa |
| --- | --- |
| Un texto que no cambia, o que se usa tal cual | `String` |
| Unas pocas concatenaciones fuera de bucles | `String` y `+` |
| Construir un texto dentro de un bucle | `StringBuilder` |
| Insertar, borrar o invertir caracteres | `StringBuilder` |

> **Ojo:** `StringBuilder` no tiene `equals` que compare el contenido: `sb1.equals(sb2)` compara referencias. Para comparar, convierte a `String`: `sb1.toString().equals(sb2.toString())`.

> **Moka:** Piensa en `String` como en un texto impreso y en `StringBuilder` como en un borrador a lápiz. Se escribe en el borrador y, cuando está terminado, se pasa a limpio con `toString()`.
