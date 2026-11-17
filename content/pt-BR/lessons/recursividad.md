Um método pode chamar outros métodos. E a si mesmo? Também. Um método que chama a si mesmo é um método **recursivo**, e a técnica, a **recursividade** (ou recursão), permite resolver com pouquíssimas linhas problemas que com laços ficam complicados.

## A ideia

A recursividade consiste em resolver um problema reduzindo-o a **uma versão menor do mesmo problema**. Pense em uma fila de cinema: para saber em que posição você está, você pergunta à pessoa da frente qual é a dela e soma um. Ela faz o mesmo com a da frente... até chegar à primeira, que não pergunta a ninguém: ela sabe que é a número 1.

Ali estão as duas peças de todo método recursivo:

- O **caso base**: uma situação tão simples que se resolve diretamente, sem mais chamadas (a primeira pessoa da fila).
- O **caso recursivo**: o método chama a si mesmo com um problema **menor**, que se aproxima do caso base.

## Um primeiro exemplo

Uma contagem regressiva sem laços:

```java-run
public class Main {
    public static void main(String[] args) {
        contagemRegressiva(5);
    }

    static void contagemRegressiva(int n) {
        if (n == 0) {                    // caso base
            System.out.println("Decolar!");
        } else {                         // caso recursivo
            System.out.println(n);
            contagemRegressiva(n - 1);
        }
    }
}
```

Cada chamada imprime seu número e passa o trabalho restante para uma chamada com `n - 1`. Quando `n` chega a 0, a cadeia para.

## O fatorial

O exemplo canônico. O fatorial de `n` é definido matematicamente de forma recursiva:

- `0! = 1` (caso base)
- `n! = n × (n − 1)!` (caso recursivo)

O código é uma tradução literal da definição:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(fatorial(5));
    }

    static long fatorial(int n) {
        if (n == 0) {
            return 1;
        }
        return n * fatorial(n - 1);
    }
}
```

## Como é executado: a pilha de chamadas

Para calcular `fatorial(3)`, Java precisa de `fatorial(2)`; para este, de `fatorial(1)`; e para este, de `fatorial(0)`. Cada chamada fica **em espera** até a seguinte terminar, e cada uma tem **suas próprias variáveis locais** (seu próprio `n`). Java as empilha na **pilha de chamadas**:

| Passo | O que acontece |
| --- | --- |
| 1 | `fatorial(3)` precisa de `fatorial(2)` e espera |
| 2 | `fatorial(2)` precisa de `fatorial(1)` e espera |
| 3 | `fatorial(1)` precisa de `fatorial(0)` e espera |
| 4 | `fatorial(0)` é o caso base: devolve **1** |
| 5 | `fatorial(1)` devolve 1 × 1 = **1** |
| 6 | `fatorial(2)` devolve 2 × 1 = **2** |
| 7 | `fatorial(3)` devolve 3 × 2 = **6** |

Há uma viagem de **ida** (as chamadas se empilham) e uma de **volta** (elas se resolvem em ordem inversa). Este programa deixa isso à vista:

```java-run
public class Main {
    public static void main(String[] args) {
        descerESubir(3);
    }

    static void descerESubir(int n) {
        if (n == 0) {
            System.out.println("-- caso base --");
            return;
        }
        System.out.println("Ida: " + n);
        descerESubir(n - 1);
        System.out.println("Volta: " + n);
    }
}
```

O que está **antes** da chamada recursiva é executado na ida; o que está **depois**, na volta.

## Sem caso base: StackOverflowError

Se o método não tem caso base, ou as chamadas não se aproximam dele, a recursão nunca termina. Mas, diferentemente de um laço infinito, cada chamada ocupa memória na pilha, e a pilha se esgota:

```java-run
public class Main {
    public static void main(String[] args) {
        infinito(1);
    }

    static void infinito(int n) {
        infinito(n + 1);
    }
}
```

O programa para com um `StackOverflowError`: a pilha transbordou.

> **Atenção:** Antes de dar por bom um método recursivo, verifique duas coisas: que ele **tem um caso base** e que **cada chamada se aproxima dele**. `fatorial(n + 1)` ou `fatorial(n)` não se aproximam de lugar nenhum.

## Mais exemplos

**Somar os algarismos de um número**: a soma dos algarismos de 472 é 2 mais a soma dos algarismos de 47.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(somaAlgarismos(472));
    }

    static int somaAlgarismos(int n) {
        if (n < 10) {
            return n;
        }
        return n % 10 + somaAlgarismos(n / 10);
    }
}
```

**A sequência de Fibonacci** (1, 1, 2, 3, 5, 8, 13...): cada termo é a soma dos dois anteriores. Aqui há **duas** chamadas recursivas:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            System.out.print(fibonacci(i) + " ");
        }
        System.out.println();
    }

    static int fibonacci(int n) {
        if (n <= 2) {
            return 1;
        }
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}
```

## Recursividade ou laço?

Tudo o que se faz com recursividade pode ser feito com laços, e vice-versa. Qual escolher?

| | Laço (iterativo) | Recursivo |
| --- | --- | --- |
| Memória | Pouca | Uma entrada na pilha por chamada |
| Velocidade | Normalmente maior | Custo extra de cada chamada |
| Clareza | Melhor para repetições simples | Melhor quando o problema é recursivo por natureza |

O `fibonacci` recursivo acima é elegante, mas muito ineficiente: calcula os mesmos valores várias e várias vezes (teste com `fibonacci(45)`). O fatorial ou uma soma ficam igualmente bem escritos com um `for`. A recursividade brilha mais adiante, com estruturas que são recursivas em si mesmas: pastas que contêm pastas, árvores, ordenações do tipo «dividir para conquistar».

> **Moka:** Para escrever um método recursivo, não tente seguir todas as chamadas de cabeça. Confie: dê por certo que o método **já funciona** para o problema pequeno e use-o para resolver o grande. É um ato de fé, mas funciona.
