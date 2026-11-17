Uma cadeia de `else if` que compara **a mesma variável** com uma lista de valores fixos é ruim de ler e pior de escrever. Para esse caso concreto Java tem uma estrutura específica: `switch`.

## switch com setas

Desde o Java 14 existe uma forma moderna de `switch`, com setas `->`. A expressão entre parênteses é avaliada e é executado **apenas** o caso (`case`) cujo valor coincide:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int dia = teclado.nextInt();

        switch (dia) {
            case 1 -> System.out.println("Segunda-feira");
            case 2 -> System.out.println("Terça-feira");
            case 3 -> System.out.println("Quarta-feira");
            case 4 -> System.out.println("Quinta-feira");
            case 5 -> System.out.println("Sexta-feira");
            case 6, 7 -> System.out.println("Fim de semana");
            default -> System.out.println("Dia inválido");
        }
    }
}
```
```stdin
3
```

Três detalhes:

- Um `case` pode agrupar **vários valores** separados por vírgulas (`case 6, 7`).
- `default` é o caso «para todo o resto», como o `else` final. É opcional, mas convém colocá-lo.
- Se um caso precisa de mais de uma instrução, elas ficam entre chaves: `case 1 -> { ...; ...; }`.

## Sobre o que se pode fazer switch

A expressão de um `switch` pode ser um inteiro (`int`, `byte`, `short`), um `char`, uma `String` ou um tipo enumerado (você vai vê-los mais adiante). **Não** vale um `double`, nem um `boolean`, nem uma condição como `nota >= 5`: o `switch` compara com valores concretos, não com intervalos.

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String comando = teclado.next();

        switch (comando) {
            case "norte" -> System.out.println("Você avança em direção à floresta");
            case "sul" -> System.out.println("Você volta para a aldeia");
            case "leste", "oeste" -> System.out.println("Há um muro");
            default -> System.out.println("Não entendo essa ordem");
        }
    }
}
```
```stdin
norte
```

## switch como expressão

O `switch` com setas pode **devolver um valor**, que é guardado em uma variável. Nesse caso ele termina em ponto e vírgula e precisa cobrir todos os valores possíveis (por isso precisa de `default`):

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int mes = teclado.nextInt();

        int dias = switch (mes) {
            case 2 -> 28;
            case 4, 6, 9, 11 -> 30;
            default -> 31;
        };

        System.out.println("O mês " + mes + " tem " + dias + " dias");
    }
}
```
```stdin
4
```

Compare com o que você faria com `if`: declarar a variável, três blocos e três atribuições. Quando o que você quer é **escolher um valor**, a expressão `switch` é a forma mais clara.

## O switch clássico e o break

Em código antigo (e em muitas provas) você vai ver a forma clássica, com dois-pontos:

```java-run
public class Main {
    public static void main(String[] args) {
        int opcao = 2;

        switch (opcao) {
            case 1:
                System.out.println("Um");
                break;
            case 2:
                System.out.println("Dois");
            case 3:
                System.out.println("Três");
                break;
            default:
                System.out.println("Outro");
        }
    }
}
```

Execute: imprime «Dois» **e** «Três». No `switch` clássico, ao entrar por um `case` a execução **continua para baixo** pelos casos seguintes até encontrar um `break`. Isso se chama *fall-through* (queda), e esquecer um `break` é um dos erros mais clássicos de Java.

> **Atenção:** No `switch` clássico cada caso deve terminar em `break`, a não ser que você queira a queda de propósito. A forma com setas não tem esse problema: use-a sempre que escrever código novo.

## switch ou if?

| Situação | Melhor |
| --- | --- |
| Comparar uma variável com valores concretos (menu, dia, mês, letra) | `switch` |
| Intervalos (`nota >= 5`), condições com `&&` ou `\|\|`, decimais | `if` / `else if` |
| Só dois casos | `if` / `else` |

> **Moka:** Se você se pegar escrevendo `if (x == 1) ... else if (x == 2) ... else if (x == 3) ...`, é porque estava pedindo um `switch` aos gritos.
