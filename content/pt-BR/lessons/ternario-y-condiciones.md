As decisões reais raramente dependem de uma única verificação: «se é maior de idade **e** tem ingresso», «se é sábado **ou** domingo». Nesta lição você vai combinar condições com os operadores lógicos e conhecer o operador ternário, um `if-else` em miniatura.

## Condições compostas

Você já conhece os operadores lógicos `&&` (E), `||` (OU) e `!` (NÃO). Dentro de um `if`, eles permitem substituir condicionais aninhados por uma única condição:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int idade = teclado.nextInt();
        boolean temIngresso = teclado.nextBoolean();

        if (idade >= 18 && temIngresso) {
            System.out.println("Pode entrar");
        } else {
            System.out.println("Você não pode entrar");
        }
    }
}
```
```stdin
20 true
```

## Verificar um intervalo

Em matemática se escreve `0 <= nota <= 10`. Em Java isso **não compila**: é preciso dividir em duas comparações unidas por `&&`.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        if (nota >= 0 && nota <= 10) {
            System.out.println("Nota válida");
        } else {
            System.out.println("Nota fora do intervalo");
        }
    }
}
```
```stdin
11
```

Para verificar que um valor está **fora** do intervalo se usa `||`: `nota < 0 || nota > 10`.

## Negar uma condição: as leis de De Morgan

Negar uma condição composta tem um truque. «Não (é feriado **e** está chovendo)» não equivale a «não é feriado **e** não está chovendo». As **leis de De Morgan** dizem como se faz: nega-se cada parte e troca-se o operador.

| Condição | Sua negação |
| --- | --- |
| `a && b` | `!a \|\| !b` |
| `a \|\| b` | `!a && !b` |
| `x >= 0 && x <= 10` | `x < 0 \|\| x > 10` |

E lembre-se de que o contrário de `>` é `<=` (não `<`), e o contrário de `>=` é `<`.

```java-run
public class Main {
    public static void main(String[] args) {
        int x = 15;
        System.out.println(!(x >= 0 && x <= 10));
        System.out.println(x < 0 || x > 10);
    }
}
```

## Curto-circuito

`&&` e `||` avaliam da esquerda para a direita e **param assim que conhecem o resultado**. Além de poupar trabalho, isso permite proteger operações perigosas:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int total = teclado.nextInt();
        int pessoas = teclado.nextInt();

        if (pessoas != 0 && total / pessoas >= 10) {
            System.out.println("Cada um recebe 10 ou mais");
        } else {
            System.out.println("Cada um recebe menos de 10 (ou não há ninguém)");
        }
    }
}
```
```stdin
50 0
```

Se `pessoas` for 0, a primeira parte já é falsa e a divisão **nem é tentada**. Com a ordem invertida (`total / pessoas >= 10 && pessoas != 0`), o programa pararia com uma `ArithmeticException`.

## Variáveis boolean com nome

Quando uma condição cresce, guarde-a por partes em variáveis `boolean` com bons nomes. O `if` fica quase como uma frase:

```java
boolean ehFimDeSemana = dia == 6 || dia == 7;
boolean estaDeFerias = mes == 8;

if (ehFimDeSemana || estaDeFerias) {
    System.out.println("Hoje não tem aula");
}
```

> **Atenção:** Não escreva `if (ehFimDeSemana == true)`. A variável já é um `boolean`: basta `if (ehFimDeSemana)`. E para o contrário, `if (!ehFimDeSemana)`.

## O operador ternário

O **operador ternário** escolhe entre dois valores conforme uma condição. Ele tem três partes: `condição ? valorSeVerdadeiro : valorSeFalso`.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nota = teclado.nextInt();

        String resultado = nota >= 5 ? "Aprovado" : "Reprovado";
        System.out.println(resultado);

        int a = 7, b = 12;
        int maior = a > b ? a : b;
        System.out.println("O maior é " + maior);
    }
}
```
```stdin
4
```

É uma **expressão**: produz um valor, então pode ser usada em uma atribuição ou diretamente dentro de um `println`. É muito prático para escolher um valor simples, por exemplo um singular ou um plural:

```java
System.out.println(pontos + (pontos == 1 ? " ponto" : " pontos"));
```

> **Moka:** O ternário serve para **escolher um valor**, não para substituir todos os `if`. Se você se pegar aninhando um ternário dentro de outro, volte ao `if-else`: o compilador entende, mas seus colegas não.
