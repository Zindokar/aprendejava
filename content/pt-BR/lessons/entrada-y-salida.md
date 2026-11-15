Até agora todos os dados estavam escritos dentro do código. Um programa de verdade **conversa** com quem o usa: pede dados (entrada) e mostra resultados (saída). Nesta lição você vai aprender a ler do teclado com `Scanner` e a formatar o que imprime.

## Os fluxos padrão

Todo programa de console tem três «canais» conectados:

| Fluxo | Em Java | Para quê |
| --- | --- | --- |
| Entrada padrão | `System.in` | O que o usuário digita no teclado |
| Saída padrão | `System.out` | Os resultados que o programa mostra |
| Saída de erro | `System.err` | As mensagens de erro |

## Ler do teclado com Scanner

`System.in` entrega os dados em estado bruto. A classe **`Scanner`** se encarrega de separá-los e convertê-los para o tipo que você pedir. Para usá-la são necessários três passos:

```java-run
import java.util.Scanner;                           // 1. importar a classe

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);   // 2. criar o Scanner

        System.out.print("Como você se chama? ");
        String nome = teclado.nextLine();           // 3. ler

        System.out.println("Olá, " + nome + "!");
    }
}
```
```stdin
Ada
```

1. **`import java.util.Scanner;`** vai no começo do arquivo, antes da classe. `Scanner` não faz parte do núcleo da linguagem: vive no pacote `java.util` e é preciso dizer que você vai usá-la.
2. **`new Scanner(System.in)`** cria um objeto `Scanner` conectado ao teclado. Nós o guardamos em uma variável (`teclado`) para usar depois.
3. **`teclado.nextLine()`** espera o usuário digitar uma linha e a devolve como `String`.

> **Moka:** Neste site não há teclado «ao vivo»: o que o programa vai ler é escrito **antes** na caixa *Entrada* que fica embaixo do editor. Mude o nome e execute de novo.

## Ler números

Cada tipo tem o seu método de leitura:

| Método | Lê | Devolve |
| --- | --- | --- |
| `nextLine()` | Uma linha completa | `String` |
| `next()` | Uma palavra (até um espaço) | `String` |
| `nextInt()` | Um número inteiro | `int` |
| `nextLong()` | Um inteiro longo | `long` |
| `nextDouble()` | Um número decimal | `double` |
| `nextBoolean()` | `true` ou `false` | `boolean` |

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        System.out.print("Base: ");
        int base = teclado.nextInt();
        System.out.print("Altura: ");
        int altura = teclado.nextInt();

        System.out.println();
        System.out.println("Área: " + base * altura);
    }
}
```
```stdin
6
4
```

Os números podem vir em linhas diferentes ou na mesma linha separados por espaços: para o `nextInt()` tanto faz. Se o usuário digitar algo que não é um número, o programa para com uma exceção `InputMismatchException`.

## A vírgula decimal

Aqui há uma armadilha que dá muita dor de cabeça. No **código-fonte** os decimais são escritos sempre com **ponto** (`7.5`). Mas o `Scanner` lê os dados de acordo com a **configuração regional** do computador, e no Brasil o separador decimal é a **vírgula**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double preco = teclado.nextDouble();
        System.out.println(preco * 2);
    }
}
```
```stdin
2,5
```

Experimente trocar a entrada por `2.5`: você vai receber uma `InputMismatchException`. A versão em português deste curso executa os seus programas com a configuração regional do Brasil, então **ao digitar decimais use vírgula**.

## A quebra de linha que fica para trás

`nextInt()` e `nextDouble()` leem o número, mas **deixam sem ler a quebra de linha** que o usuário digitou depois. Se em seguida você fizer um `nextLine()`, ele encontra essa quebra e devolve uma linha vazia:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        int idade = teclado.nextInt();
        teclado.nextLine();   // consome a quebra de linha pendente
        String nome = teclado.nextLine();

        System.out.println(nome + " tem " + idade + " anos");
    }
}
```
```stdin
19
Ada Lovelace
```

Tire a linha `teclado.nextLine();` avulsa e execute de novo para ver o problema. A solução é exatamente essa: um `nextLine()` extra que «limpe» a quebra pendente.

## Saída formatada: printf

Concatenar com `+` fica incômodo assim que há muitos dados ou você quer controlar os decimais. **`printf`** escreve um texto com «lacunas» (**especificadores de formato**) que são preenchidas com os valores passados em seguida, em ordem:

```java-run
public class Main {
    public static void main(String[] args) {
        String produto = "Teclado";
        int unidades = 3;
        double preco = 24.5;

        System.out.printf("%s x%d: %.2f reais%n", produto, unidades, unidades * preco);
    }
}
```

| Especificador | Para | Exemplo |
| --- | --- | --- |
| `%d` | Inteiros | `42` |
| `%f` | Decimais (6 por padrão) | `3,141593` |
| `%.2f` | Decimais com 2 casas (arredonda) | `3,14` |
| `%s` | Textos | `olá` |
| `%c` | Um caractere | `A` |
| `%b` | Booleanos | `true` |
| `%n` | Quebra de linha | |
| `%%` | O símbolo `%` | |

Três coisas para ter em mente:

- `printf` **não pula de linha** no final: você tem que acrescentar `%n`.
- Com `%f`, a saída também usa a configuração regional: em português aparece **vírgula decimal**. Já `println(24.5)` sempre imprime com ponto.
- É possível indicar uma **largura mínima** para alinhar colunas: `%5d` ocupa pelo menos 5 caracteres alinhado à direita, e `%-10s` ocupa 10 alinhado à esquerda.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.printf("%-10s%8s%n", "Produto", "Preço");
        System.out.printf("%-10s%8.2f%n", "Teclado", 24.5);
        System.out.printf("%-10s%8.2f%n", "Monitor", 189.99);
        System.out.printf("Desconto: %d%%%n", 15);
    }
}
```

## Um programa completo

Com tudo o que você viu na unidade já dá para escrever programas com a estrutura clássica **entrada → processamento → saída**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        final double IMPOSTO = 0.21;
        Scanner teclado = new Scanner(System.in);

        // Entrada
        System.out.print("Preço sem imposto: ");
        double preco = teclado.nextDouble();
        System.out.println();

        // Processamento
        double valorImposto = preco * IMPOSTO;
        double total = preco + valorImposto;

        // Saída
        System.out.printf("Imposto (21%%): %.2f reais%n", valorImposto);
        System.out.printf("Total: %.2f reais%n", total);
    }
}
```
```stdin
100
```

> **Moka:** Unidade concluída! Você aprendeu todos os elementos básicos de um programa Java. Resolva os exercícios e depois encare a **prova da UT1**.
