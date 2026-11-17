Com sequências e condicionais você já consegue decidir. Falta a terceira estrutura básica de qualquer programa: **repetir**. Um **laço** (ou *loop*) executa um bloco de código várias vezes enquanto uma condição for verdadeira.

## O laço while

`while` significa «enquanto». Ele verifica a condição e, se for verdadeira, executa o bloco; depois **volta a verificá-la**, e assim até que seja falsa:

```java-run
public class Main {
    public static void main(String[] args) {
        int contador = 1;

        while (contador <= 5) {
            System.out.println("Volta " + contador);
            contador++;
        }

        System.out.println("Fim");
    }
}
```

Todo laço bem construído tem três ingredientes:

1. **Inicialização**: uma variável com seu valor de partida (`int contador = 1`).
2. **Condição**: a pergunta que decide se haverá mais uma volta (`contador <= 5`).
3. **Atualização**: algo dentro do laço que aproxima a condição de ser falsa (`contador++`).

Cada execução do bloco se chama **iteração**.

## O laço infinito

Se você esquecer a atualização, a condição nunca muda e o laço não termina jamais. É o famoso **laço infinito**. Execute este exemplo: o playground vai interrompê-lo para você assim que perceber que ele não para de escrever.

```java-run
public class Main {
    public static void main(String[] args) {
        int contador = 1;

        while (contador <= 5) {
            System.out.println("Volta " + contador);
        }
    }
}
```

Acrescente `contador++;` dentro do laço para corrigi-lo.

> **Atenção:** Um ponto e vírgula depois da condição, `while (contador <= 5);`, cria um laço com o corpo vazio. Se a condição for verdadeira, o programa fica ali para sempre sem imprimir nada.

## Quando você não sabe quantas voltas haverá

`while` brilha quando o número de repetições **não é conhecido de antemão**: depende de um cálculo ou do que o usuário digitar. Quantas vezes é preciso dobrar uma quantidade para passar de um milhão?

```java-run
public class Main {
    public static void main(String[] args) {
        int quantidade = 1;
        int vezes = 0;

        while (quantidade <= 1_000_000) {
            quantidade *= 2;
            vezes++;
        }

        System.out.println("É preciso dobrar " + vezes + " vezes");
        System.out.println("Chega-se a " + quantidade);
    }
}
```

Repare que `while` verifica a condição **antes** de cada volta. Se ela for falsa desde o começo, o bloco não é executado **nem uma vez**.

## Percorrer os algarismos de um número

Um clássico: com `% 10` você obtém o último algarismo de um número e com `/ 10` você o elimina. Repetindo isso enquanto restar número, você percorre todos os seus algarismos:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();
        int algarismos = 0;

        while (numero > 0) {
            System.out.println("Algarismo: " + numero % 10);
            numero /= 10;
            algarismos++;
        }

        System.out.println("Total de algarismos: " + algarismos);
    }
}
```
```stdin
4096
```

## O laço do-while

`do-while` é igual ao `while`, mas verifica a condição **no final**. Consequência: o bloco é executado **pelo menos uma vez**.

```java-run
public class Main {
    public static void main(String[] args) {
        int tentativas = 0;

        do {
            tentativas++;
            System.out.println("Tentativa número " + tentativas);
        } while (tentativas < 3);
    }
}
```

Observe o ponto e vírgula depois do `while` final: aqui ele é obrigatório.

Seu uso típico é **pedir um dado até que seja válido**: é preciso pedi-lo pelo menos uma vez, e repetir só se estiver errado.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota;

        do {
            System.out.println("Digite uma nota (0-10):");
            nota = teclado.nextInt();
        } while (nota < 0 || nota > 10);

        System.out.println("Nota aceita: " + nota);
    }
}
```
```stdin
15
-2
8
```

A variável `nota` é declarada **fora** do laço: se fosse declarada dentro do bloco `do`, não existiria na condição do `while`.

## while ou do-while?

| Laço | A condição é verificada | Mínimo de voltas |
| --- | --- | --- |
| `while` | Antes de cada volta | 0 |
| `do-while` | Depois de cada volta | 1 |

> **Moka:** Antes de escrever um laço, responda a duas perguntas: «o que precisa acontecer para que ele termine?» e «que linha faz isso acabar acontecendo?». Se você não encontrar a segunda, tem um laço infinito.
