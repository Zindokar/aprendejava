Muitíssimos laços seguem o mesmo padrão: um contador que começa em um valor, avança de um em um e para ao chegar a um limite. Para esse caso existe um laço que reúne os três ingredientes em uma única linha: `for`.

## Anatomia de um for

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println("Volta " + i);
        }
    }
}
```

Entre os parênteses há três partes separadas por ponto e vírgula:

| Parte | No exemplo | Quando é executada |
| --- | --- | --- |
| **Inicialização** | `int i = 1` | Uma única vez, no começo |
| **Condição** | `i <= 5` | Antes de cada volta; se for falsa, o laço termina |
| **Atualização** | `i++` | No final de cada volta |

É exatamente o mesmo que este `while`, mas com tudo à vista no cabeçalho:

```java
int i = 1;
while (i <= 5) {
    System.out.println("Volta " + i);
    i++;
}
```

A variável `i` (de *índice*) só existe dentro do `for`: seu escopo é o laço.

## Contar de outras maneiras

A atualização não precisa ser `i++`. Você pode contar para trás, de dois em dois ou como precisar:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 10; i >= 0; i -= 2) {
            System.out.print(i + " ");
        }
        System.out.println();

        for (int i = 1; i <= 100; i *= 3) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

## Começar em 0 ou em 1

Os programadores costumam contar a partir de zero. Estes dois laços dão **as mesmas dez voltas**:

```java
for (int i = 0; i < 10; i++) { ... }    // i vale 0, 1, 2 ... 9
for (int i = 1; i <= 10; i++) { ... }   // i vale 1, 2, 3 ... 10
```

A forma `i = 0; i < n` é a mais comum (e será imprescindível quando você chegar aos arrays). O importante é não misturá-las: `i = 0; i <= 10` dá **onze** voltas. Essa falha, dar uma volta a mais ou a menos, é tão frequente que tem nome: **erro por um** (*off-by-one*).

## Usar o contador dentro do laço

O contador não serve só para contar voltas: é mais um dado com o qual trabalhar. A tabuada de um número é obtida multiplicando-o pelo contador:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();

        for (int i = 1; i <= 10; i++) {
            System.out.println(numero + " x " + i + " = " + numero * i);
        }
    }
}
```
```stdin
7
```

## Um limite que o usuário decide

O limite pode ser uma variável. Assim o mesmo laço serve para qualquer quantidade:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 1; i <= n; i++) {
            if (i % 3 == 0) {
                System.out.println(i + " é múltiplo de 3");
            }
        }
    }
}
```
```stdin
10
```

Dentro de um laço pode ir qualquer instrução: um `if`, um `switch`, outro laço...

## for ou while?

Qualquer laço pode ser escrito das duas formas. A escolha é questão de clareza:

| Situação | Laço |
| --- | --- |
| Você sabe quantas voltas precisa dar (ou há um contador claro) | `for` |
| Repete-se enquanto uma condição for verdadeira, sem contador evidente | `while` |
| É preciso executar o bloco pelo menos uma vez | `do-while` |

> **Atenção:** Não modifique o contador dentro do corpo de um `for`. A atualização está no cabeçalho; se você também mexer nele lá dentro, o laço faz coisas que ninguém espera ao lê-lo.

> **Moka:** Para conferir um `for`, pergunte-se quanto vale o contador na **primeira** volta, quanto na **última** e quantas voltas há entre elas. Os erros por um moram nesses três números.
