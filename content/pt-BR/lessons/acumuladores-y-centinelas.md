Os laços servem sobretudo para **processar dados**: somar uma lista de preços, contar quantos alunos são aprovados, encontrar a nota mais alta. Quase todos esses programas são construídos combinando alguns poucos **padrões** que convém reconhecer à primeira vista.

## Contadores e acumuladores

Um **contador** é uma variável que aumenta de um em um cada vez que algo acontece. Um **acumulador** vai somando (ou multiplicando) valores. Os dois são inicializados **antes** do laço e atualizados **dentro**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();

        int soma = 0;        // acumulador
        int aprovados = 0;   // contador

        for (int i = 0; i < quantidade; i++) {
            int nota = teclado.nextInt();
            soma += nota;
            if (nota >= 5) {
                aprovados++;
            }
        }

        System.out.println("Soma: " + soma);
        System.out.println("Aprovados: " + aprovados);
    }
}
```
```stdin
4
7 3 9 5
```

O valor inicial depende da operação: um acumulador de **somas** começa em `0`; um de **produtos**, em `1` (se começasse em 0, o resultado seria sempre 0).

> **Atenção:** Se você declarar o acumulador **dentro** do laço, ele é reiniciado a cada volta e nunca acumula nada. É uma das falhas mais comuns.

## A média

Com um acumulador e a quantidade de dados se calcula a média. Lembre-se de converter para `double` para não fazer uma divisão inteira:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();
        int soma = 0;

        for (int i = 0; i < quantidade; i++) {
            soma += teclado.nextInt();
        }

        double media = (double) soma / quantidade;
        System.out.printf("Média: %.2f%n", media);
    }
}
```
```stdin
3
7 8 10
```

## Máximo e mínimo

Para encontrar o maior de uma série, guarda-se «o maior visto até agora» e compara-se com cada dado novo. O truque está no valor inicial: o mais seguro é começar com **o primeiro dado**.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();

        int maximo = teclado.nextInt();   // o primeiro dado

        for (int i = 1; i < quantidade; i++) {
            int dado = teclado.nextInt();
            if (dado > maximo) {
                maximo = dado;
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

Se fosse inicializado `maximo = 0`, com esta entrada de números negativos o programa responderia `0`, um valor que nem sequer está na lista. O laço começa em `i = 1` porque o primeiro dado já foi lido.

## Sentinelas: ler até um sinal

Muitas vezes não se sabe quantos dados vão chegar. A solução é combinar um **valor sentinela**: um dado especial que não é válido como dado real e que significa «acabou». Por exemplo, somar números até chegar um `0`:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int soma = 0;

        int numero = teclado.nextInt();   // leitura antecipada
        while (numero != 0) {
            soma += numero;
            numero = teclado.nextInt();   // próxima leitura
        }

        System.out.println("Soma: " + soma);
    }
}
```
```stdin
5 10 20 0
```

O esquema se chama **leitura antecipada**: lê-se uma vez antes do laço e outra vez no final de cada volta. Assim a condição sempre verifica um dado recém-lido e a sentinela nunca chega a ser processada.

## Flags

Uma **flag** (bandeira) é um `boolean` que lembra se algo aconteceu durante o laço. Começa em `false` e passa a `true` quando acontece:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        boolean temNegativos = false;

        int numero = teclado.nextInt();
        while (numero != 0) {
            if (numero < 0) {
                temNegativos = true;
            }
            numero = teclado.nextInt();
        }

        System.out.println(temNegativos ? "Há algum negativo" : "Todos são positivos");
    }
}
```
```stdin
4 8 -2 6 0
```

## Validar a entrada

Um programa robusto não confia no que recebe. O padrão para **validar** é repetir o pedido enquanto o dado estiver incorreto, avisando do erro:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        int idade = teclado.nextInt();
        while (idade < 0 || idade > 120) {
            System.out.println("Idade inválida, tente de novo");
            idade = teclado.nextInt();
        }

        System.out.println("Idade registrada: " + idade);
    }
}
```
```stdin
-5 300 42
```

É de novo uma leitura antecipada: a condição do `while` é justamente a de «dado incorreto».

> **Moka:** Contador, acumulador, máximo, sentinela, flag e validação. Com esses seis padrões se resolve a maioria dos problemas com laços; o difícil não é escrevê-los, mas reconhecer qual deles cada enunciado pede.
