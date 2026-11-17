`String` é, de longe, a classe que você mais vai usar. Desde a primeira lição você escreve textos entre aspas; agora é hora de conhecê-la de verdade: como se comparam dois textos, como se buscam e extraem partes e por que uma `String` nunca muda.

## Caracteres com posição

Uma `String` é uma sequência de caracteres numerados **a partir de 0**. O último está na posição `length() - 1`:

```text
 J   a   v   a
 0   1   2   3        length() = 4
```

```java-run
public class Main {
    public static void main(String[] args) {
        String palavra = "Java";

        System.out.println(palavra.length());
        System.out.println(palavra.charAt(0));
        System.out.println(palavra.charAt(palavra.length() - 1));

        for (int i = 0; i < palavra.length(); i++) {
            System.out.println(i + ": " + palavra.charAt(i));
        }
    }
}
```

Pedir uma posição que não existe (`palavra.charAt(4)`) interrompe o programa com uma `StringIndexOutOfBoundsException`.

## Comparar textos: equals, nunca ==

É **o** erro clássico de Java. Com objetos, `==` compara referências («são o mesmo objeto?»), não o conteúdo. Para saber se dois textos têm os mesmos caracteres, é preciso usar **`equals`**:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String resposta = teclado.nextLine();

        System.out.println(resposta == "sim");
        System.out.println(resposta.equals("sim"));
        System.out.println(resposta.equalsIgnoreCase("SIM"));
    }
}
```
```stdin
sim
```

O `==` dá `false` mesmo que o usuário tenha digitado exatamente `sim`: o texto lido e o literal são dois objetos diferentes. `equalsIgnoreCase` compara sem distinguir maiúsculas de minúsculas.

> **Atenção:** Às vezes `==` entre duas `String` «funciona» (por exemplo, entre dois literais iguais, que Java reutiliza). Não confie: é coincidência da implementação. Para comparar textos, **sempre `equals`**.

Para ordenar alfabeticamente existe `compareTo`, que devolve um número negativo, zero ou positivo conforme o primeiro texto venha antes, seja igual ou venha depois:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("ana".compareTo("luis"));   // negativo: "ana" vem antes
        System.out.println("luis".compareTo("ana"));   // positivo
        System.out.println("ana".compareTo("ana"));    // zero
    }
}
```

## Procurar dentro de um texto

| Método | Devolve |
| --- | --- |
| `contains("va")` | `true` se o texto contém esse fragmento |
| `startsWith("Ja")`, `endsWith("va")` | Se começa ou termina assim |
| `indexOf("a")` | A posição da **primeira** ocorrência, ou `-1` se não estiver |
| `lastIndexOf("a")` | A posição da **última** ocorrência, ou `-1` |
| `isEmpty()` | `true` se tem comprimento 0 |
| `isBlank()` | `true` se está vazio ou só tem espaços |

```java-run
public class Main {
    public static void main(String[] args) {
        String email = "ada@exemplo.com";

        System.out.println(email.contains("@"));
        System.out.println(email.indexOf("@"));
        System.out.println(email.indexOf("#"));
        System.out.println(email.endsWith(".com"));
    }
}
```

## Extrair partes: substring

`substring(inicio, fim)` devolve o fragmento que vai da posição `inicio` **incluída** até `fim` **não incluída**. Com um único argumento, vai até o final:

```java-run
public class Main {
    public static void main(String[] args) {
        String email = "ada@exemplo.com";
        int arroba = email.indexOf("@");

        String usuario = email.substring(0, arroba);
        String dominio = email.substring(arroba + 1);

        System.out.println(usuario);
        System.out.println(dominio);
    }
}
```

Um truque para não errar: o comprimento do resultado é sempre `fim - inicio`.

## Métodos que «transformam»

| Método | Resultado para `"  Olá Mundo  "` |
| --- | --- |
| `toUpperCase()` | `"  OLÁ MUNDO  "` |
| `toLowerCase()` | `"  olá mundo  "` |
| `trim()` | `"Olá Mundo"` (sem espaços nas pontas) |
| `replace("o", "0")` | `"  Olá Mund0  "` |
| `repeat(2)` | O texto duas vezes seguidas |

Você também pode dividir um texto com `split`, que devolve suas partes em um array, e juntar textos com `String.join`:

```java-run
public class Main {
    public static void main(String[] args) {
        String linha = "maçã,pera,uva";
        String[] frutas = linha.split(",");

        System.out.println(frutas.length);
        System.out.println(frutas[0]);
        System.out.println(String.join(" + ", frutas));
    }
}
```

## As String são imutáveis

Repare que escrevi «transformam» entre aspas. Uma `String`, depois de criada, **nunca muda**: ela é **imutável**. Nenhum método modifica o texto original; todos devolvem uma `String` **nova**.

```java-run
public class Main {
    public static void main(String[] args) {
        String nome = "ada";

        nome.toUpperCase();          // o resultado se perde
        System.out.println(nome);

        nome = nome.toUpperCase();   // a String nova é guardada
        System.out.println(nome);
    }
}
```

A primeira chamada não faz nada útil: cria `"ADA"` e o joga fora. Para «mudar» um texto é preciso **atribuir o resultado** à variável.

## Construir textos: StringBuilder

Como cada concatenação cria uma `String` nova, construir um texto longo dentro de um laço com `+=` gera milhares de objetos intermediários. Para isso existe o **`StringBuilder`**, um texto **mutável** pensado para ir sendo modificado:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();

        for (int i = 1; i <= 5; i++) {
            sb.append(i).append(" ");
        }

        String resultado = sb.toString();
        System.out.println(resultado);
    }
}
```

`append` aceita qualquer tipo e devolve o próprio `StringBuilder`, por isso pode ser encadeado. No final, `toString()` entrega a `String` definitiva.

## Textos e números

- De número para texto: `String.valueOf(42)` ou, mais curto, `"" + 42`.
- De texto para número: `Integer.parseInt("42")`, `Double.parseDouble("3.5")`.
- Com formato: `String.format("%.2f", 3.14159)` funciona como `printf`, mas **devolve** o texto em vez de imprimi-lo.

> **Moka:** Duas frases para gravar a fogo: «textos se comparam com `equals`» e «os métodos de `String` não mudam o texto, devolvem outro». Juntas, elas explicam metade das falhas dos programas que lidam com texto.
