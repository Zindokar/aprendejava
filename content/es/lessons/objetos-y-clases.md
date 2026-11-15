Java es un lenguaje **orientado a objetos**. Hasta ahora has programado con datos sueltos (un `int`, un `double`) y métodos sueltos. En un programa orientado a objetos los datos y las operaciones que trabajan con ellos van **juntos**, formando objetos. En esta unidad no vas a crear tus propias clases todavía: vas a aprender a **usar** las que ya trae Java, que son miles.

## Qué es un objeto

Mira a tu alrededor: una tele, una cuenta bancaria, un personaje de videojuego. Cada uno de esos «objetos» tiene:

- **Estado**: los datos que lo describen. Una tele tiene un canal, un volumen y está encendida o apagada.
- **Comportamiento**: lo que se puede hacer con él. Encender, cambiar de canal, subir el volumen.

En programación un **objeto** es exactamente eso: un conjunto de datos (sus **atributos**) junto con las operaciones que actúan sobre ellos (sus **métodos**).

Ya has usado objetos. Un `String` es uno: su estado son los caracteres del texto y sus métodos permiten preguntarle cosas.

```java-run
public class Main {
    public static void main(String[] args) {
        String saludo = "Hola, mundo";

        System.out.println(saludo.length());
        System.out.println(saludo.toUpperCase());
        System.out.println(saludo.charAt(0));
    }
}
```

## Clases y objetos

Una **clase** es el **molde** con el que se fabrican objetos: define qué atributos y qué métodos tendrán todos los de su tipo. Un **objeto** es un ejemplar concreto fabricado con ese molde; también se le llama **instancia** de la clase.

| | Clase | Objeto |
| --- | --- | --- |
| Qué es | El plano, el molde | Un ejemplar concreto |
| Cuántos hay | Una | Todos los que se creen |
| Ejemplo cotidiano | El plano de un modelo de coche | Tu coche, con su matrícula y su color |
| Ejemplo en Java | `String` | `"Hola"`, `"Ada"`, `"Java"` |

`"Hola"` y `"Ada"` son dos objetos distintos de la misma clase: tienen los mismos métodos (`length()`, `toUpperCase()`...), pero cada uno su propio estado (sus propias letras). **En Java, la clase es el tipo de la variable.**

## Enviar mensajes: el operador punto

Para pedirle algo a un objeto se escribe su nombre, un **punto** y el método, con sus argumentos entre paréntesis:

```text
objeto.metodo(argumentos)
```

```java-run
public class Main {
    public static void main(String[] args) {
        String nombre = "Ada Lovelace";

        int letras = nombre.length();              // sin argumentos
        boolean empieza = nombre.startsWith("Ada"); // con un argumento
        String trozo = nombre.substring(4, 12);     // con dos

        System.out.println(letras);
        System.out.println(empieza);
        System.out.println(trozo);
    }
}
```

Es la misma idea que llamar a un método, pero el método **actúa sobre ese objeto concreto**. `nombre.length()` devuelve la longitud de *ese* texto, no de otro.

## Objetos que cambian

Los `String` no cambian nunca (lo verás en detalle más adelante). Otros objetos sí tienen un estado que evoluciona. Un `StringBuilder` es un texto **modificable**: cada llamada a `append` le añade algo.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder lista = new StringBuilder();

        lista.append("pan");
        lista.append(", leche");
        lista.append(", huevos");

        System.out.println(lista);
        System.out.println(lista.length());

        lista.reverse();
        System.out.println(lista);
    }
}
```

El mismo objeto `lista` responde cosas distintas a `length()` según lo que le hayas hecho antes: **su estado ha cambiado**. La palabra `new` es la que crea el objeto; es el tema de la siguiente lección.

## Métodos de instancia y métodos estáticos

Hay dos clases de métodos y se llaman de forma distinta:

| Tipo | Se llama sobre... | Ejemplo |
| --- | --- | --- |
| **De instancia** | Un objeto | `nombre.length()` |
| **Estático** (`static`) | La clase | `Math.sqrt(25)`, `Integer.parseInt("7")` |

Un método de instancia necesita un objeto: no tiene sentido preguntar «¿qué longitud tiene?» sin decir de qué texto. Un método estático no depende de ningún objeto: la raíz cuadrada de 25 es la misma siempre. Los métodos que has escrito tú en la unidad anterior eran todos estáticos.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.sqrt(25));        // estático: Clase.metodo()
        System.out.println(Math.max(3, 8));

        String texto = "java";
        System.out.println(texto.toUpperCase());  // de instancia: objeto.metodo()
    }
}
```

Truco para distinguirlos al leer código: por convenio las clases empiezan por **mayúscula** y las variables por minúscula.

## Encadenar llamadas

Si un método devuelve un objeto, se le puede pedir otra cosa a continuación, en la misma línea:

```java-run
public class Main {
    public static void main(String[] args) {
        String entrada = "   Programación   ";

        String limpio = entrada.trim().toUpperCase().substring(0, 4);
        System.out.println(limpio);
    }
}
```

Se lee de izquierda a derecha: quita los espacios, pasa a mayúsculas el resultado y de eso toma las cuatro primeras letras.

## Tipos primitivos y objetos

| | Tipos primitivos | Objetos |
| --- | --- | --- |
| Ejemplos | `int`, `double`, `boolean`, `char` | `String`, `Scanner`, `StringBuilder` |
| El tipo se escribe en | minúscula | Mayúscula (es una clase) |
| Tienen métodos | No | Sí |
| La variable guarda | El valor | Una referencia al objeto |

Por eso `5.length()` no existe, pero `"cinco".length()` sí.

> **Ojo:** No confundas `texto.length()` con un atributo. Los paréntesis son obligatorios al llamar a un método, aunque no reciba argumentos: `texto.length` no compila.

> **Moka:** No hace falta saber cómo está hecha una tele por dentro para usarla: basta con el mando. Con los objetos pasa igual. Usarás `String` o `Scanner` miles de veces sin ver nunca su código; lo único que necesitas conocer son sus métodos.
