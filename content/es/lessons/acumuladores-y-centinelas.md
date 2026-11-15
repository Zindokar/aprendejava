Los bucles sirven sobre todo para **procesar datos**: sumar una lista de precios, contar cuántos alumnos aprueban, encontrar la nota más alta. Casi todos esos programas se construyen combinando unos pocos **patrones** que conviene reconocer a primera vista.

## Contadores y acumuladores

Un **contador** es una variable que aumenta de uno en uno cada vez que ocurre algo. Un **acumulador** va sumando (o multiplicando) valores. Los dos se inicializan **antes** del bucle y se actualizan **dentro**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();

        int suma = 0;        // acumulador
        int aprobados = 0;   // contador

        for (int i = 0; i < cantidad; i++) {
            int nota = teclado.nextInt();
            suma += nota;
            if (nota >= 5) {
                aprobados++;
            }
        }

        System.out.println("Suma: " + suma);
        System.out.println("Aprobados: " + aprobados);
    }
}
```
```stdin
4
7 3 9 5
```

El valor inicial depende de la operación: un acumulador de **sumas** empieza en `0`; uno de **productos**, en `1` (si empezara en 0, el resultado sería siempre 0).

> **Ojo:** Si declaras el acumulador **dentro** del bucle, se reinicia en cada vuelta y nunca acumula nada. Es uno de los fallos más habituales.

## La media

Con un acumulador y la cantidad de datos se calcula la media. Recuerda convertir a `double` para no hacer una división entera:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();
        int suma = 0;

        for (int i = 0; i < cantidad; i++) {
            suma += teclado.nextInt();
        }

        double media = (double) suma / cantidad;
        System.out.printf("Media: %.2f%n", media);
    }
}
```
```stdin
3
7 8 10
```

## Máximo y mínimo

Para encontrar el mayor de una serie se guarda «el mayor visto hasta ahora» y se compara con cada dato nuevo. El truco está en el valor inicial: lo más seguro es empezar con **el primer dato**.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int cantidad = teclado.nextInt();

        int maximo = teclado.nextInt();   // el primer dato

        for (int i = 1; i < cantidad; i++) {
            int dato = teclado.nextInt();
            if (dato > maximo) {
                maximo = dato;
            }
        }

        System.out.println("Máximo: " + maximo);
    }
}
```
```stdin
5
-8 -3 -12 -5 -9
```

Si se inicializara `maximo = 0`, con esta entrada de números negativos el programa respondería `0`, un valor que ni siquiera está en la lista. El bucle empieza en `i = 1` porque el primer dato ya se ha leído.

## Centinelas: leer hasta una señal

A menudo no se sabe cuántos datos van a llegar. La solución es acordar un **valor centinela**: un dato especial que no es válido como dato real y que significa «se acabó». Por ejemplo, sumar números hasta que llegue un `0`:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int suma = 0;

        int numero = teclado.nextInt();   // lectura adelantada
        while (numero != 0) {
            suma += numero;
            numero = teclado.nextInt();   // siguiente lectura
        }

        System.out.println("Suma: " + suma);
    }
}
```
```stdin
5 10 20 0
```

El esquema se llama **lectura adelantada**: se lee una vez antes del bucle y otra vez al final de cada vuelta. Así la condición siempre comprueba un dato recién leído y el centinela nunca llega a procesarse.

## Banderas

Una **bandera** (*flag*) es un `boolean` que recuerda si ha ocurrido algo durante el bucle. Empieza en `false` y se pone a `true` cuando sucede:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean hayNegativos = false;

        int numero = teclado.nextInt();
        while (numero != 0) {
            if (numero < 0) {
                hayNegativos = true;
            }
            numero = teclado.nextInt();
        }

        System.out.println(hayNegativos ? "Hay algún negativo" : "Todos son positivos");
    }
}
```
```stdin
4 8 -2 6 0
```

## Validar la entrada

Un programa robusto no se fía de lo que recibe. El patrón para **validar** es repetir la petición mientras el dato sea incorrecto, avisando del error:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        int edad = teclado.nextInt();
        while (edad < 0 || edad > 120) {
            System.out.println("Edad no válida, inténtalo de nuevo");
            edad = teclado.nextInt();
        }

        System.out.println("Edad registrada: " + edad);
    }
}
```
```stdin
-5 300 42
```

Es de nuevo una lectura adelantada: la condición del `while` es justo la de «dato incorrecto».

> **Moka:** Contador, acumulador, máximo, centinela, bandera y validación. Con estos seis patrones se resuelve la mayoría de los problemas con bucles; lo difícil no es escribirlos, sino reconocer cuál pide cada enunciado.
