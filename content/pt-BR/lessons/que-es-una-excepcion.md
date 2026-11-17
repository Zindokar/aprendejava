Você já encontrou muitas: `ArrayIndexOutOfBoundsException` ao sair de um array, `NullPointerException` ao usar uma referência vazia, `InputMismatchException` quando o usuário digita letras onde você esperava um número. Até agora, quando elas apareciam, o programa terminava de repente. Nesta unidade você vai aprender a **controlá-las**.

## O que é uma exceção

Uma **exceção** é um acontecimento que ocorre durante a execução e **interrompe o fluxo normal** do programa: uma divisão por zero, um arquivo que não existe, um dado com formato incorreto. Em Java, uma exceção é além disso um **objeto** que descreve o que aconteceu.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Antes");
        int[] dados = new int[3];
        dados[5] = 10;                        // aqui a exceção é lançada
        System.out.println("Depois");         // nunca é executado
    }
}
```

A saída mostra `Antes` e, depois, uma mensagem de erro. `Depois` não aparece: assim que a exceção ocorre, o programa abandona o que estava fazendo.

## Erros de compilação e exceções

Não se deve confundir dois tipos de falha:

| | Erro de compilação | Exceção |
| --- | --- | --- |
| Quando | Antes de executar | Durante a execução |
| Quem detecta | O compilador | A JVM |
| Exemplo | Falta um `;`, um tipo incorreto | Dividir por 0, índice fora do intervalo |
| Dá para executar? | Não | Sim, até o momento da falha |

Um programa que compila pode falhar ao executar com alguns dados e funcionar perfeitamente com outros. Por isso as exceções são tão traiçoeiras: muitas vezes elas só aparecem com a entrada que você não testou.

## Ler a mensagem de uma exceção

Quando uma exceção não é controlada, a JVM imprime um relatório. Aprender a lê-lo é metade do trabalho de depuração:

```text
Exception in thread "main" java.lang.ArithmeticException: / by zero
	at Main.dividir(Main.java:9)
	at Main.calcularMedia(Main.java:5)
	at Main.main(Main.java:2)
```

- **Tipo**: `java.lang.ArithmeticException`. Diz que tipo de problema é.
- **Mensagem**: `/ by zero`. O detalhe.
- **Rastreamento da pilha** (*stack trace*): as linhas `at ...`. Dizem **onde** aconteceu e **como se chegou lá**.

## A pilha de chamadas

Quando `main` chama um método, e esse método chama outro, a JVM vai empilhando as chamadas pendentes, como pratos: cada chamada nova é colocada em cima, e quando termina é retirada. Essa estrutura é a **pilha de chamadas** (*call stack*).

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(calcularMedia(10, 0));
    }

    static int calcularMedia(int soma, int quantos) {
        return dividir(soma, quantos);
    }

    static int dividir(int a, int b) {
        return a / b;
    }
}
```

O rastreamento se lê **de cima para baixo**: a primeira linha `at` é onde explodiu (`dividir`), e as seguintes, quem a chamou (`calcularMedia`) e quem chamou este (`main`). O número da linha leva você direto ao lugar. Quase sempre a falha deve ser procurada na primeira linha que pertence ao **seu** código.

## Como ela se propaga

Quando uma exceção ocorre em um método, Java procura quem a controle:

1. Se o próprio método a controla, ela é tratada ali.
2. Se não, o método termina imediatamente e a exceção **sobe** para o método que o chamou.
3. E assim por diante, descendo pela pilha.
4. Se ela chegar até `main` e ninguém a controlar, o programa termina e imprime o rastreamento.

No exemplo anterior, a exceção nasce em `dividir`, atravessa `calcularMedia` e sai por `main`. Nenhum a controla, então o programa morre.

## As exceções mais frequentes

| Exceção | Quando ocorre |
| --- | --- |
| `ArithmeticException` | Divisão inteira por zero |
| `ArrayIndexOutOfBoundsException` | Índice fora do array |
| `StringIndexOutOfBoundsException` | Posição fora do texto (`charAt`, `substring`) |
| `NullPointerException` | Usar uma referência que vale `null` |
| `NumberFormatException` | `Integer.parseInt("ola")` |
| `InputMismatchException` | `nextInt()` quando o usuário não digita um número |
| `ClassCastException` | Um cast para um tipo que o objeto não é |
| `IllegalArgumentException` | Um método recebe um argumento inválido |

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "12a";
        int n = Integer.parseInt(texto);
        System.out.println(n * 2);
    }
}
```

## Erro ou exceção?

Em Java há duas grandes famílias de problemas, e as duas descendem da classe `Throwable`:

- **`Exception`**: situações que um programa pode prever e das quais pode se recuperar. São as que você vai aprender a controlar.
- **`Error`**: falhas graves da máquina virtual, como ficar sem memória (`OutOfMemoryError`) ou uma recursão infinita (`StackOverflowError`). Não devem ser capturados: o programa não pode fazer nada razoável.

```java-run
public class Main {
    public static void main(String[] args) {
        infinito(1);
    }

    static int infinito(int n) {
        return infinito(n + 1);       // nunca termina: a pilha transborda
    }
}
```

> **Atenção:** Seu programa não lançar exceções com os dados de teste não significa que ele esteja certo. Pergunte-se sempre o que acontece com um 0, com um texto vazio, com um array de tamanho 0 ou com um `null`.

> **Moka:** O rastreamento de uma exceção não é um castigo: é um mapa com um X marcando o lugar. Leia-o inteiro antes de mexer no código.
