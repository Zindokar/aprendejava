Dentro de um laço pode ir qualquer instrução, inclusive **outro laço**. Os laços aninhados são a ferramenta para trabalhar com tudo o que tem linhas e colunas: tabelas, tabuleiros, combinações. Nesta lição você também vai ver duas instruções que alteram o curso normal de um laço: `break` e `continue`.

## Um laço dentro de outro

Para **cada** volta do laço externo, o laço interno dá **todas** as suas voltas:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int linha = 1; linha <= 3; linha++) {
            for (int coluna = 1; coluna <= 4; coluna++) {
                System.out.print("(" + linha + "," + coluna + ") ");
            }
            System.out.println();
        }
    }
}
```

O `println()` vazio fica **fora** do laço interno, mas **dentro** do externo: ele pula de linha ao terminar cada linha. No total o `print` é executado 3 × 4 = 12 vezes. Pense em um relógio: para cada volta do ponteiro das horas, o ponteiro dos minutos dá uma volta completa.

## Desenhar com laços

O laço externo decide quantas linhas há; o interno, o que é desenhado em cada uma. Se o limite do laço interno **depende da linha**, a figura deixa de ser um retângulo:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int linha = 1; linha <= 5; linha++) {
            for (int i = 1; i <= linha; i++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}
```

Na linha 1 o laço interno dá uma volta; na linha 2, duas; e assim por diante.

## Tabuadas

As tabuadas do 1 ao 3, cada uma com suas dez linhas:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int tabuada = 1; tabuada <= 3; tabuada++) {
            System.out.println("Tabuada do " + tabuada);
            for (int i = 1; i <= 10; i++) {
                System.out.println("  " + tabuada + " x " + i + " = " + tabuada * i);
            }
        }
    }
}
```

> **Atenção:** Cada laço precisa da **sua própria variável** de controle. Se você usar `i` nos dois, o interno estraga a contagem do externo. Use nomes com significado (`linha`, `coluna`) ou a dupla clássica `i`, `j`.

## break: sair do laço

`break` termina o laço **imediatamente**, mesmo que a condição continue verdadeira. Serve para parar de procurar assim que você encontra o que queria. Qual é o primeiro divisor de um número (diferente de 1)?

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();

        for (int i = 2; i <= numero; i++) {
            if (numero % i == 0) {
                System.out.println("O primeiro divisor de " + numero + " é " + i);
                break;
            }
        }
    }
}
```
```stdin
91
```

Sem o `break`, todos os divisores seriam impressos, não só o primeiro.

## continue: pular para a próxima volta

`continue` não sai do laço: ele **abandona a volta atual** e passa diretamente para a seguinte (em um `for`, executando antes a atualização).

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i % 3 == 0) {
                continue;
            }
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

Os múltiplos de 3 não são impressos porque o `continue` pula o `print`.

## break e continue em laços aninhados

As duas instruções afetam **apenas o laço mais interno** que as contém. Um `break` no laço interno não interrompe o externo:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int linha = 1; linha <= 3; linha++) {
            for (int coluna = 1; coluna <= 5; coluna++) {
                if (coluna == 3) {
                    break;
                }
                System.out.print(coluna + " ");
            }
            System.out.println("<- fim da linha " + linha);
        }
    }
}
```

## Com moderação

`break` e `continue` quebram a regra de que um laço termina quando sua condição é falsa, e um laço com vários pontos de saída é mais difícil de entender. Quase sempre há uma alternativa igualmente clara: um `if` que envolva o código em vez de um `continue`, ou uma condição mais completa em vez de um `break`.

> **Moka:** Regra prática: um `break` para parar de procurar é perfeitamente razoável. Três `break` e dois `continue` no mesmo laço são um sinal de que é preciso repensá-lo.
