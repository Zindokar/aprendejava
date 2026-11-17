As exceções são objetos, e suas classes formam uma **hierarquia de herança** como as que você construiu na unidade anterior. Entendê-la explica duas coisas importantes: por que um `catch` captura exceções que não nomeia, e por que com alguns métodos o compilador **obriga** você a usar `try-catch`.

## A árvore das exceções

```text
                       Throwable
                      /         \
                 Error           Exception
                   |            /    |     \
     OutOfMemoryError    IOException  ...  RuntimeException
     StackOverflowError       |              /      |       \
                    FileNotFoundException  Arithmetic  NullPointer  IllegalArgument
                                                                      |
                                                              NumberFormatException
```

- **`Throwable`** é a raiz: só os objetos desta classe (ou das suas subclasses) podem ser lançados e capturados.
- **`Error`**: problemas graves da máquina virtual. Não são capturados.
- **`Exception`**: situações das quais o programa pode se recuperar.
- **`RuntimeException`**: uma subclasse especial de `Exception`, que agrupa os erros de programação.

## Capturar pela superclasse

Um `catch` captura seu tipo **e todas as suas subclasses**. É polimorfismo puro: uma `NumberFormatException` *é uma* `IllegalArgumentException`, que *é uma* `RuntimeException`, que *é uma* `Exception`.

```java-run
public class Main {
    public static void main(String[] args) {
        String[] casos = { "abc", "-5" };

        for (String c : casos) {
            try {
                int n = Integer.parseInt(c);
                int[] dados = new int[n];
            } catch (RuntimeException e) {
                System.out.println("Capturada: " + e.getClass().getSimpleName());
            }
        }
    }
}
```

Um único `catch (RuntimeException e)` capturou uma `NumberFormatException` e uma `NegativeArraySizeException`. E um `catch (Exception e)` capturaria quase tudo.

## A ordem dos catch

Por isso, quando há vários `catch`, os tipos **mais concretos vêm primeiro**. Se o geral vier antes, ele ficaria com tudo e os seguintes nunca seriam alcançados:

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            Integer.parseInt("x");
        } catch (Exception e) {
            System.out.println("Geral");
        } catch (NumberFormatException e) {       // inalcançável
            System.out.println("Formato");
        }
    }
}
```

Não compila: `exception NumberFormatException has already been caught`. O compilador detecta o `catch` morto. Ao contrário, primeiro `NumberFormatException` e depois `Exception`, está correto.

## Checked e unchecked

Aqui está a grande diferença entre ramos da árvore:

| | Unchecked (não verificadas) | Checked (verificadas) |
| --- | --- | --- |
| Classes | `RuntimeException`, `Error` e suas subclasses | Todas as demais subclasses de `Exception` |
| O compilador obriga a tratá-las? | **Não** | **Sim** |
| O que costumam indicar | Um erro de programação | Um problema externo que pode ocorrer mesmo com o código certo |
| Exemplos | `NullPointerException`, `ArithmeticException`, `IndexOutOfBounds` | `IOException`, `FileNotFoundException`, `SQLException`, `InterruptedException` |

A ideia é esta:

- As **unchecked** se devem a falhas do seu código: um índice mal calculado, uma referência não inicializada. A solução não é capturá-las, mas **corrigir o código**. Por isso o compilador não insiste.
- As **checked** se devem a coisas que você não controla: o disco está cheio, o arquivo não existe, a rede cai. Elas podem acontecer mesmo que seu programa seja perfeito, então o compilador **obriga você a pensar nelas**.

## O que o compilador exige

Se você chamar um método que pode lançar uma exceção checked, há duas opções, e o compilador não deixa você seguir sem escolher uma:

1. **Capturá-la** com `try-catch`.
2. **Declarar** que seu método também pode lançá-la, com `throws` (você vai ver isso na próxima lição).

`Thread.sleep`, que pausa o programa, lança a exceção checked `InterruptedException`:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Espere...");
        Thread.sleep(500);
        System.out.println("Pronto!");
    }
}
```

Não compila: `unreported exception InterruptedException; must be caught or declared to be thrown`. Com `try-catch`, sim:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Espere...");
        try {
            Thread.sleep(500);
        } catch (InterruptedException e) {
            System.out.println("Fui interrompido");
        }
        System.out.println("Pronto!");
    }
}
```

O mesmo vai acontecer na unidade de arquivos com `IOException`: tudo o que lê ou escreve em disco pode falhar, e Java não deixa você esquecer.

## Como saber o que um método lança

A documentação de cada método (o Javadoc) lista suas exceções na seção *Throws*. No ambiente de desenvolvimento, ao passar o mouse sobre um método você vai vê-las. E se for checked e você não a tratar, o compilador vai dizer.

## Capturar Exception?

Capturar `Exception` de qualquer jeito é tentador, mas costuma ser um erro: pega também as unchecked, que indicam falhas de programação que você deveria ver e corrigir. Capture os tipos concretos que você espera. O `catch (Exception e)` faz sentido em lugares muito específicos, como o nível mais alto de um programa, para registrar qualquer falha inesperada antes de terminar.

> **Atenção:** `Error` não herda de `Exception`, então `catch (Exception e)` não captura um `StackOverflowError`. E é bom que seja assim: você não deveria tentar se recuperar de algo assim.

> **Moka:** Se o compilador obriga você a tratar uma exceção, ele não está incomodando: está lembrando que o mundo exterior falha, e perguntando o que você quer fazer quando isso acontecer.
