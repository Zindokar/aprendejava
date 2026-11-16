**FizzBuzz** es un juego infantil para aprender a dividir, y también una de las pruebas de programación más famosas: muchas empresas lo usan en sus entrevistas para comprobar que alguien sabe programar de verdad. Parece trivial, pero exige combinar bien bucles, condiciones y el operador módulo.

## Las reglas

Se cuenta desde 1 hasta un número *n*, diciendo cada número en voz alta, salvo que:

- Si el número es múltiplo de **3**, en lugar del número se dice **Fizz**.
- Si es múltiplo de **5**, se dice **Buzz**.
- Si es múltiplo de **3 y de 5** a la vez, se dice **FizzBuzz**.

Del 1 al 15:

```text
1  2  Fizz  4  Buzz  Fizz  7  8  Fizz  Buzz  11  Fizz  13  14  FizzBuzz
```

## La trampa

El error más habitual es comprobar las condiciones en el orden en que se enuncian:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            if (i % 3 == 0) {
                System.out.println("Fizz");
            } else if (i % 5 == 0) {
                System.out.println("Buzz");
            } else if (i % 3 == 0 && i % 5 == 0) {
                System.out.println("FizzBuzz");      // nunca llega aquí
            } else {
                System.out.println(i);
            }
        }
    }
}
```

¿Ves qué pasa con el 15? Piensa en qué orden deben ir las comparaciones antes de lanzarte a los ejercicios.

## Lo que practicas

- El operador módulo `%` para saber si un número es múltiplo de otro (UT1).
- `if` / `else if` y el **orden** de las condiciones (UT2).
- Bucles `for` (UT2).
- En el segundo ejercicio, generalizar el problema con arrays (UT5).

> **Moka:** Si te sale a la primera, prueba a resolverlo sin escribir `% 15` ni `&&`. Hay al menos dos formas.
