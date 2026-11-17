Algumas exceções podem ser evitadas verificando os dados antes, como você fez na lição anterior. Mas outras não: você não tem como saber se o usuário vai digitar um número até tentar lê-lo, nem se um arquivo estará disponível até abri-lo. Para essas situações, Java permite **tentar** algo e **capturar** a exceção se ela ocorrer.

## try e catch

O código que pode falhar vai dentro de um bloco **`try`**. Logo depois, um bloco **`catch`** indica o que fazer se ocorrer uma exceção de um tipo concreto:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] entradas = { "42", "ola", "7" };

        for (String e : entradas) {
            try {
                int n = Integer.parseInt(e);
                System.out.println("O dobro de " + n + " é " + n * 2);
            } catch (NumberFormatException ex) {
                System.out.println("'" + e + "' não é um número");
            }
        }
        System.out.println("Fim");
    }
}
```

Como é executado:

- Se o `try` terminar sem problemas, o `catch` **é pulado**.
- Se ocorrer uma exceção do tipo indicado, o resto do `try` **é abandonado** e o `catch` é executado.
- Nos dois casos, o programa **continua** depois do bloco. Ele já não morre.

## O objeto da exceção

O `catch` recebe a exceção como um parâmetro (aqui `ex`). É um objeto com métodos úteis:

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            int[] dados = new int[3];
            dados[10] = 1;
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("Mensagem: " + ex.getMessage());
            System.out.println("Completo: " + ex);
        }
    }
}
```

| Método | O que devolve |
| --- | --- |
| `getMessage()` | A mensagem de detalhe |
| `toString()` | O tipo e a mensagem |
| `printStackTrace()` | Imprime o rastreamento completo (pela saída de erro) |

## Ler números com segurança

O uso mais comum em programas de console: pedir o dado de novo até que seja válido.

```java-run
import java.util.InputMismatchException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int idade = 0;
        boolean valido = false;

        while (!valido) {
            System.out.print("Idade: ");
            try {
                idade = teclado.nextInt();
                valido = true;
            } catch (InputMismatchException ex) {
                System.out.println("Isso não é um número.");
                teclado.next();                 // descartar o que foi digitado errado
            }
        }
        System.out.println("Você tem " + idade + " anos");
    }
}
```
```stdin
vinte
20
```

Repare em `teclado.next()` dentro do `catch`: quando `nextInt()` falha, ele **não consome** o texto errado. Se você não o descartar, o próximo `nextInt()` o encontra de novo e o laço nunca termina.

## Vários catch

Um mesmo `try` pode ser seguido de **vários `catch`**, um para cada tipo de exceção que você queira tratar de forma diferente:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] casos = { "4", "0", "x", "9" };
        int[] tabela = { 100, 200, 300 };

        for (String c : casos) {
            try {
                int i = Integer.parseInt(c);
                System.out.println(tabela[i] / i);
            } catch (NumberFormatException ex) {
                System.out.println(c + ": não é um número");
            } catch (ArithmeticException ex) {
                System.out.println(c + ": divisão por zero");
            } catch (ArrayIndexOutOfBoundsException ex) {
                System.out.println(c + ": essa posição não existe");
            }
        }
    }
}
```

É executado **só o primeiro** que coincidir com o tipo da exceção. Se nenhum coincidir, a exceção continua subindo, como se não houvesse `try`.

Quando vários tipos são tratados igualmente, eles podem ser agrupados em um único `catch` com `|`:

```java
catch (NumberFormatException | ArithmeticException ex) {
    System.out.println("Dado inválido");
}
```

## finally

Um bloco **`finally`** é executado **sempre** ao sair do `try`: haja exceção ou não, seja ela capturada ou não, e até se houver um `return` dentro.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(dividir(10, 2));
        System.out.println(dividir(10, 0));
    }

    static String dividir(int a, int b) {
        try {
            return "Resultado: " + a / b;
        } catch (ArithmeticException ex) {
            return "Não é possível dividir";
        } finally {
            System.out.println("(fim da divisão " + a + "/" + b + ")");
        }
    }
}
```

Serve para o código de **limpeza**: fechar um arquivo, liberar uma conexão, deixar um objeto em estado coerente. O que vai no `finally` acontece aconteça o que acontecer.

As combinações válidas são `try-catch`, `try-finally` e `try-catch-finally`. Um `try` sozinho, sem nenhum dos outros, não compila.

## O que não fazer

```java
try {
    // ...
} catch (Exception ex) {
    // nada
}
```

Um `catch` vazio **engole** o erro: o programa continua como se nada tivesse acontecido, com dados incorretos, e ninguém fica sabendo. É uma das piores falhas que se podem cometer, porque transforma um erro visível em um invisível. Se você capturar uma exceção, faça algo com ela: avisar, tentar de novo, usar um valor padrão razoável.

Também não use `try-catch` para o que pode ser verificado com um `if`. Capturar `ArrayIndexOutOfBoundsException` em vez de verificar o índice, ou `NullPointerException` em vez de verificar se algo é `null`, esconde erros de programação em vez de corrigi-los.

> **Atenção:** As variáveis declaradas dentro do `try` só existem dentro dele. Se você precisar delas depois (como `idade` no exemplo), declare-as antes do bloco.

> **Moka:** Capture uma exceção só onde você souber o que fazer com ela. Se não souber como resolver ali, deixe-a subir até alguém que saiba.
