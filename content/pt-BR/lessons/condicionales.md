Até agora seus programas faziam sempre a mesma coisa: executavam todas as instruções, uma depois da outra. Um programa útil precisa **decidir**: foi aprovado ou reprovado? Tem saldo suficiente? A senha está correta? As instruções que permitem decidir se chamam **condicionais**.

## A instrução if

`if` executa um bloco de código **somente se** uma condição for verdadeira. A condição vai entre parênteses e precisa ser uma expressão `boolean`:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        if (nota >= 5) {
            System.out.println("Você foi aprovado");
        }

        System.out.println("Fim do programa");
    }
}
```
```stdin
7
```

Troque a entrada por `3` e execute de novo: a mensagem desaparece, mas a última linha é impressa do mesmo jeito porque está **fora** do bloco do `if`.

## if-else: dois caminhos

Com `else` você acrescenta o bloco que é executado quando a condição é falsa. Sempre é executado um dos dois, nunca os dois:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();

        if (numero % 2 == 0) {
            System.out.println(numero + " é par");
        } else {
            System.out.println(numero + " é ímpar");
        }
    }
}
```
```stdin
14
```

## else if: vários casos

Quando há mais de duas possibilidades, as condições são encadeadas com `else if`. Java as verifica **em ordem** e executa apenas o bloco da **primeira** que for verdadeira; as outras nem são olhadas:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        if (nota >= 9) {
            System.out.println("Excelente");
        } else if (nota >= 7) {
            System.out.println("Muito bom");
        } else if (nota >= 5) {
            System.out.println("Aprovado");
        } else {
            System.out.println("Reprovado");
        }
    }
}
```
```stdin
8
```

A ordem importa. Se a primeira condição fosse `nota >= 5`, um 10 sairia como «Aprovado», porque essa condição já é verdadeira e a cadeia termina ali. O `else` final é opcional: ele recolhe tudo o que não entrou em nenhum caso anterior.

## As chaves e a indentação

Se o bloco tem uma única instrução, Java permite omitir as chaves. É uma má ideia:

```java
if (saldo < 0)
    System.out.println("Conta no vermelho");
    bloquearCartao();   // isto é executado SEMPRE!
```

A indentação engana: sem chaves, o `if` só controla a primeira instrução. **Use sempre chaves**, mesmo que haja uma única linha.

> **Atenção:** Não coloque ponto e vírgula depois da condição: `if (nota >= 5);` é um `if` com o corpo vazio, e o bloco que vier depois será executado sempre. O compilador não avisa.

## Condicionais aninhados

Dentro de um bloco `if` pode haver outro `if`. Cada nível acrescenta um nível de indentação:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int idade = teclado.nextInt();
        boolean temIngresso = teclado.nextBoolean();

        if (idade >= 18) {
            if (temIngresso) {
                System.out.println("Pode entrar");
            } else {
                System.out.println("Você precisa de um ingresso");
            }
        } else {
            System.out.println("Somente maiores de idade");
        }
    }
}
```
```stdin
20 false
```

Mais de dois ou três níveis de aninhamento deixam o código difícil de ler. Na lição sobre condições compostas você vai ver como achatá-lo com `&&` e `||`.

## Escopo das variáveis

Uma variável declarada dentro de um bloco **só existe dentro desse bloco**. Fora das suas chaves, o compilador não a conhece:

```java-run
public class Main {
    public static void main(String[] args) {
        int nota = 8;

        if (nota >= 5) {
            String mensagem = "Aprovado";
        }

        System.out.println(mensagem);
    }
}
```

O erro se corrige declarando `mensagem` **antes** do `if` e atribuindo o valor dentro dele. Essa região em que uma variável é visível se chama seu **escopo**.

> **Moka:** Um truque para ler condicionais: leia `if` como «se», `else if` como «senão, se» e `else` como «senão». Se a frase em voz alta não fizer sentido, a condição também não faz.
