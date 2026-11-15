Cuando pasas una variable a un método, ¿el método trabaja con **tu** variable o con una copia? Es una de las preguntas clásicas de cualquier examen de programación, y en Java la respuesta es sencilla: **siempre con una copia**. Java pasa todos los argumentos **por valor**.

## Los parámetros son copias

Al llamar a un método, el valor de cada argumento se **copia** en el parámetro correspondiente. A partir de ahí son dos variables independientes: cambiar el parámetro no afecta a la variable original.

```java-run
public class Main {
    public static void main(String[] args) {
        int saldo = 100;
        duplicar(saldo);
        System.out.println("En main: " + saldo);
    }

    static void duplicar(int cantidad) {
        cantidad = cantidad * 2;
        System.out.println("En duplicar: " + cantidad);
    }
}
```

`saldo` sigue valiendo 100. El método recibió una copia del valor, la duplicó y, al terminar, esa copia desapareció con el resto de sus variables locales. Daría igual que el parámetro se llamara también `saldo`: seguirían siendo dos variables distintas.

## La forma correcta: devolver el resultado

Si quieres que un método «cambie» un dato de quien lo llama, haz que **devuelva** el valor nuevo y asígnalo tú:

```java-run
public class Main {
    public static void main(String[] args) {
        int saldo = 100;
        saldo = duplicar(saldo);
        System.out.println("En main: " + saldo);
    }

    static int duplicar(int cantidad) {
        return cantidad * 2;
    }
}
```

Así queda a la vista, en la propia llamada, que `saldo` cambia. Un método que no puede tocar tus variables es un método **del que te puedes fiar**.

## El intercambio imposible

El ejemplo clásico: un método que intercambie dos variables. Con primitivos, en Java **no se puede**:

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 1;
        int b = 2;
        intercambiar(a, b);
        System.out.println("a = " + a + ", b = " + b);
    }

    static void intercambiar(int x, int y) {
        int aux = x;
        x = y;
        y = aux;
    }
}
```

El método intercambia sus copias `x` e `y`, que desaparecen al terminar. `a` y `b` no se enteran.

## Tipos primitivos y tipos referencia

Para entender el resto de la lección hace falta distinguir dos familias de tipos:

| | Tipos primitivos | Tipos referencia |
| --- | --- | --- |
| Cuáles son | `int`, `double`, `char`, `boolean`... | `String`, `Scanner`, arrays y cualquier objeto |
| Qué guarda la variable | El **valor** directamente | Una **referencia**: la «dirección» donde está el objeto |

Una variable de tipo referencia no contiene el objeto, sino una **flecha** que apunta a él. Piensa en el mando de una tele: el mando no es la tele, pero sirve para manejarla.

## Pasar una referencia

Java sigue pasando por valor, pero ahora lo que se copia es **la referencia**. El método recibe una copia del mando... que apunta a **la misma tele**. Por eso puede modificar el **contenido** del objeto.

Lo verás con un **array**, una variable que guarda varios valores numerados (los estudiarás a fondo en la unidad 5; aquí basta con saber que `notas[0]` es su primer valor):

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {4, 6, 8};
        subirPrimera(notas);
        System.out.println(notas[0]);
    }

    static void subirPrimera(int[] lista) {
        lista[0] = lista[0] + 1;
    }
}
```

Imprime `5`: `notas` y `lista` son dos referencias distintas, pero apuntan al **mismo array**, y el método ha cambiado lo que hay dentro.

Lo que el método **no** puede hacer es que la variable original apunte a otro objeto. Si reasigna el parámetro, solo cambia su copia de la referencia:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {4, 6, 8};
        reemplazar(notas);
        System.out.println(notas[0]);
    }

    static void reemplazar(int[] lista) {
        lista = new int[] {0, 0, 0};   // la copia apunta ahora a otro array
        lista[0] = 99;
    }
}
```

Sigue imprimiendo `4`.

## El caso de String

`String` es un tipo referencia, pero con una particularidad: los `String` son **inmutables**, es decir, su contenido no se puede cambiar una vez creados. Cualquier operación que parece modificar un texto en realidad crea **otro** texto nuevo. Por eso, a efectos prácticos, un `String` pasado a un método se comporta como un primitivo: el original nunca cambia.

```java-run
public class Main {
    public static void main(String[] args) {
        String nombre = "Ada";
        anadirApellido(nombre);
        System.out.println(nombre);
    }

    static void anadirApellido(String texto) {
        texto = texto + " Lovelace";
    }
}
```

## Resumen

| Si el método... | ¿Lo nota quien llama? |
| --- | --- |
| Asigna un valor nuevo a un parámetro primitivo | No |
| Asigna un objeto nuevo a un parámetro referencia | No |
| Modifica el **contenido** del objeto al que apunta el parámetro | **Sí** |

> **Ojo:** «Java pasa los objetos por referencia» es una frase que oirás a menudo y que es **falsa**. Java pasa siempre por valor; lo que ocurre es que, con los objetos, el valor que se copia es una referencia.

> **Moka:** Regla de bolsillo: un método nunca puede cambiar **a qué apunta** tu variable, pero sí puede cambiar **lo que hay dentro** de aquello a lo que apunta.
