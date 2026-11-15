Con secuencias y condicionales ya puedes decidir. Te falta la tercera estructura básica de cualquier programa: **repetir**. Un **bucle** ejecuta un bloque de código varias veces mientras se cumpla una condición.

## El bucle while

`while` significa «mientras». Comprueba la condición y, si es verdadera, ejecuta el bloque; después **vuelve a comprobarla**, y así hasta que sea falsa:

```java-run
public class Main {
    public static void main(String[] args) {
        int contador = 1;

        while (contador <= 5) {
            System.out.println("Vuelta " + contador);
            contador++;
        }

        System.out.println("Fin");
    }
}
```

Todo bucle bien construido tiene tres ingredientes:

1. **Inicialización**: una variable con su valor de partida (`int contador = 1`).
2. **Condición**: la pregunta que decide si se da otra vuelta (`contador <= 5`).
3. **Actualización**: algo dentro del bucle que acerca la condición a ser falsa (`contador++`).

Cada ejecución del bloque se llama **iteración**.

## El bucle infinito

Si olvidas la actualización, la condición nunca cambia y el bucle no termina jamás. Es el famoso **bucle infinito**. Ejecuta este ejemplo: el playground lo detendrá por ti en cuanto vea que no para de escribir.

```java-run
public class Main {
    public static void main(String[] args) {
        int contador = 1;

        while (contador <= 5) {
            System.out.println("Vuelta " + contador);
        }
    }
}
```

Añade `contador++;` dentro del bucle para arreglarlo.

> **Ojo:** Un punto y coma detrás de la condición, `while (contador <= 5);`, crea un bucle con el cuerpo vacío. Si la condición es cierta, el programa se queda ahí para siempre sin imprimir nada.

## Cuando no sabes cuántas vueltas habrá

`while` brilla cuando el número de repeticiones **no se conoce de antemano**: depende de un cálculo o de lo que escriba el usuario. ¿Cuántas veces hay que doblar una cantidad para superar el millón?

```java-run
public class Main {
    public static void main(String[] args) {
        int cantidad = 1;
        int veces = 0;

        while (cantidad <= 1_000_000) {
            cantidad *= 2;
            veces++;
        }

        System.out.println("Hay que doblar " + veces + " veces");
        System.out.println("Se llega a " + cantidad);
    }
}
```

Fíjate en que `while` comprueba la condición **antes** de cada vuelta. Si es falsa desde el principio, el bloque no se ejecuta **ni una vez**.

## Recorrer las cifras de un número

Un clásico: con `% 10` obtienes la última cifra de un número y con `/ 10` la eliminas. Repitiéndolo mientras quede número, recorres todas sus cifras:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();
        int cifras = 0;

        while (numero > 0) {
            System.out.println("Cifra: " + numero % 10);
            numero /= 10;
            cifras++;
        }

        System.out.println("Total de cifras: " + cifras);
    }
}
```
```stdin
4096
```

## El bucle do-while

`do-while` es igual que `while` pero comprueba la condición **al final**. Consecuencia: el bloque se ejecuta **al menos una vez**.

```java-run
public class Main {
    public static void main(String[] args) {
        int intentos = 0;

        do {
            intentos++;
            System.out.println("Intento número " + intentos);
        } while (intentos < 3);
    }
}
```

Observa el punto y coma después del `while` final: aquí sí es obligatorio.

Su uso típico es **pedir un dato hasta que sea válido**: hay que pedirlo al menos una vez, y repetir solo si está mal.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota;

        do {
            System.out.println("Introduce una nota (0-10):");
            nota = teclado.nextInt();
        } while (nota < 0 || nota > 10);

        System.out.println("Nota aceptada: " + nota);
    }
}
```
```stdin
15
-2
8
```

La variable `nota` se declara **fuera** del bucle: si se declarase dentro del bloque `do`, no existiría en la condición del `while`.

## ¿while o do-while?

| Bucle | La condición se comprueba | Mínimo de vueltas |
| --- | --- | --- |
| `while` | Antes de cada vuelta | 0 |
| `do-while` | Después de cada vuelta | 1 |

> **Moka:** Antes de escribir un bucle, respóndete a dos preguntas: «¿qué tiene que pasar para que termine?» y «¿qué línea hace que eso acabe pasando?». Si no encuentras la segunda, tienes un bucle infinito.
