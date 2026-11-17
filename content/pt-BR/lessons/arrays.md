Imagine que você precisa guardar as notas de trinta alunos. Trinta variáveis, `nota1`, `nota2`... `nota30`? E se amanhã forem trezentos? Quando há muitos dados do mesmo tipo, é preciso uma estrutura que os guarde **todos juntos** sob um único nome. A mais básica é o **array**.

## O que é um array

Um **array** (também *vetor* ou *arranjo*) é um conjunto de valores **do mesmo tipo**, guardados um depois do outro e numerados. Cada valor é um **elemento** e seu número de ordem é seu **índice**. Os índices começam em **0**.

```text
 índice     0     1     2     3     4
          ┌─────┬─────┬─────┬─────┬─────┐
 notas    │  7  │  4  │  9  │  6  │  8  │      notas.length = 5
          └─────┴─────┴─────┴─────┴─────┘
```

## Declarar e criar

Um array é um objeto: declara-se uma variável e cria-se o array com `new`, indicando **quantos elementos** ele terá.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = new int[5];      // um array de 5 inteiros

        notas[0] = 7;                  // acessa-se com o índice entre colchetes
        notas[1] = 4;
        notas[4] = 8;

        System.out.println(notas[0]);
        System.out.println(notas[2]);
        System.out.println(notas.length);
    }
}
```

Repare em três coisas:

- O tipo é escrito com colchetes: `int[]` é «array de `int`».
- Ao criá-lo, todos os elementos recebem um **valor padrão**: `0` os numéricos, `false` os `boolean` e `null` os objetos (como `String`). Por isso `notas[2]` vale 0.
- `notas.length` é o número de elementos. É um atributo, **sem parênteses** (não confundir com o `length()` de `String`).

Se você já conhece os valores, pode criar o array e preenchê-lo de uma vez:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};
        String[] dias = {"segunda", "terça", "quarta"};

        System.out.println(notas[2]);
        System.out.println(dias[0]);
        System.out.println(dias.length);
    }
}
```

## O tamanho é fixo

O tamanho de um array é decidido ao criá-lo e **não pode ser mudado**. Se você precisar de mais espaço, é preciso criar outro array maior e copiar os dados. (As listas que crescem sozinhas, como `ArrayList`, chegarão na unidade de coleções.)

## Fora dos limites

Os índices válidos vão de `0` a `length - 1`. Usar qualquer outro interrompe o programa com uma das exceções mais comuns:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};
        System.out.println(notas[5]);
    }
}
```

`ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5`. O array tem 5 elementos, mas o último é `notas[4]`.

> **Atenção:** O último elemento de um array está em `array[array.length - 1]`, não em `array[array.length]`. É o erro por um mais repetido da história da programação.

## Percorrer um array

A graça do índice é que ele pode ser uma **variável**. Com um `for` que vá de `0` a `length - 1`, todos os elementos são visitados:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};

        for (int i = 0; i < notas.length; i++) {
            System.out.println("Aluno " + i + ": " + notas[i]);
        }
    }
}
```

A condição é `i < notas.length`, com `<` e não com `<=`. Usar sempre `length` em vez de escrever o número à mão faz com que o laço continue funcionando se o tamanho do array mudar.

## O laço for-each

Quando você só quer **ler** todos os elementos, um depois do outro, há uma forma mais prática: o laço **for-each**. Lê-se «para cada `nota` em `notas`»:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};

        for (int nota : notas) {
            System.out.println(nota);
        }
    }
}
```

Não há índice nem condição para errar. Em troca, ele tem limites:

| Você precisa... | Use |
| --- | --- |
| Só ler todos os elementos | `for-each` |
| Conhecer a posição de cada elemento | `for` com índice |
| **Modificar** os elementos | `for` com índice |
| Percorrer só uma parte, ou de trás para frente | `for` com índice |

Em um for-each, a variável é uma **cópia** de cada elemento: atribuir um valor a ela não muda o array.

## Preencher um array pelo teclado

O comum é ler primeiro quantos dados há, criar o array desse tamanho e preenchê-lo com um laço:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();

        int[] numeros = new int[quantidade];
        for (int i = 0; i < numeros.length; i++) {
            numeros[i] = teclado.nextInt();
        }

        System.out.print("Ao contrário:");
        for (int i = numeros.length - 1; i >= 0; i--) {
            System.out.print(" " + numeros[i]);
        }
        System.out.println();
    }
}
```
```stdin
4
10 20 30 40
```

Isso era impossível sem arrays: para imprimir os dados de trás para frente é preciso **lembrar de todos**.

## Um array é uma referência

A variável não contém os dados, mas a referência ao array. Por isso atribuir um array a outra variável **não o copia**, e por isso um método que recebe um array pode modificar seu conteúdo, como você viu na unidade de métodos:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = a;          // o mesmo array, com dois nomes

        b[0] = 99;
        System.out.println(a[0]);
    }
}
```

> **Moka:** Por que se começa a contar do 0? Porque o índice indica quantos elementos é preciso **pular** desde o começo para chegar ao que você quer. Para chegar ao primeiro, não é preciso pular nenhum.
