Em um programa real os dados mudam de tipo o tempo todo: um inteiro acaba em uma média com decimais, um texto digitado pelo usuário precisa virar número... O Java é muito rígido com os tipos, então convém saber quando ele converte sozinho e quando você tem que pedir.

## Conversão implícita (alargamento)

Quando você guarda um valor em um tipo **maior**, não há como perder informação, então o Java converte automaticamente:

```java-run
public class Main {
    public static void main(String[] args) {
        int inteiro = 42;
        long longo = inteiro;       // int → long
        double decimal = inteiro;   // int → double

        System.out.println(longo);
        System.out.println(decimal);
    }
}
```

O caminho das conversões automáticas vai sempre «para cima»:

```text
byte → short → int → long → float → double
               ↑
              char
```

## Conversão explícita: o casting

No sentido contrário **pode** haver perda de informação (os decimais, ou parte do número), e o Java não quer fazer isso pelas suas costas. Se você tentar, não compila:

```java-run
public class Main {
    public static void main(String[] args) {
        double nota = 7.89;
        int notaInteira = nota;
        System.out.println(notaInteira);
    }
}
```

Para converter, é você quem tem que indicar, com um **casting** (ou *conversão explícita*): o tipo de destino entre parênteses na frente do valor. É a sua forma de dizer ao compilador «eu sei o que estou fazendo». Corrija o exemplo anterior escrevendo `(int) nota` e observe o resultado.

```java-run
public class Main {
    public static void main(String[] args) {
        double nota = 7.89;
        int notaInteira = (int) nota;
        System.out.println(notaInteira);

        System.out.println((int) 9.99);
        System.out.println((int) -9.99);
    }
}
```

> **Atenção:** O casting para inteiro **trunca**, não arredonda: `(int) 9.99` é `9`. Para arredondar existe `Math.round(9.99)`.

## Promoção nas expressões

Quando um operador trabalha com dois tipos diferentes, o Java **promove** o operando «pequeno» ao tipo do «grande» antes de operar, e o resultado é desse tipo:

- `int` com `double` → a operação é feita em `double`.
- `int` com `long` → a operação é feita em `long`.

Isso explica como evitar a divisão inteira. Para calcular uma média com decimais basta converter **um** dos operandos:

```java-run
public class Main {
    public static void main(String[] args) {
        int soma = 17;
        int quantidade = 2;

        System.out.println(soma / quantidade);
        System.out.println((double) soma / quantidade);
        System.out.println((double) (soma / quantidade));
    }
}
```

Olhe bem a terceira linha: os parênteses fazem com que **primeiro** se divida entre inteiros (8) e **depois** se converta (8.0). O casting tem mais precedência que a divisão, então em `(double) soma / quantidade` converte-se `soma` e depois se divide.

## char e int: letras que são números

Um `char` é, por dentro, o código numérico do caractere. Por isso ele se converte para `int` sem casting, e de `int` para `char` com ele:

```java-run
public class Main {
    public static void main(String[] args) {
        char letra = 'A';
        int codigo = letra;
        System.out.println(codigo);

        char seguinte = (char) (letra + 1);
        System.out.println(seguinte);
    }
}
```

`letra + 1` é uma operação entre `char` e `int`, então o resultado é um `int` (66). Para voltar a ter uma letra é preciso o casting.

## Números e texto: a concatenação

Você já usou `+` para juntar textos. A regra é: **se algum dos dois operandos for uma `String`, o `+` concatena**; o outro operando é convertido em texto automaticamente. Como a avaliação vai da esquerda para a direita, a ordem importa:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Total: " + 2 + 3);
        System.out.println("Total: " + (2 + 3));
        System.out.println(2 + 3 + " é o total");
    }
}
```

Na primeira linha, `"Total: " + 2` já é um texto (`"Total: 2"`), então o `3` também é juntado. Com parênteses você obriga a soma a ser feita antes.

## De texto para número

Uma `String` como `"2024"` **não é um número**: não dá para somar 1 a ela. E aqui o casting não serve, porque `String` não é um tipo primitivo. Usam-se métodos de conversão:

| Conversão | Método |
| --- | --- |
| `String` → `int` | `Integer.parseInt("2024")` |
| `String` → `double` | `Double.parseDouble("7.5")` |
| `String` → `boolean` | `Boolean.parseBoolean("true")` |
| Qualquer valor → `String` | `String.valueOf(2024)` |

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "2024";
        int ano = Integer.parseInt(texto);

        System.out.println(texto + 1);
        System.out.println(ano + 1);
    }
}
```

Se o texto não contiver um número válido (`Integer.parseInt("olá")`), o programa para com uma exceção `NumberFormatException`. Você vai aprender a tratá-la na unidade de exceções.

> **Moka:** Resumo de bolso: de pequeno para grande, o Java converte sozinho. De grande para pequeno, casting. De texto para número, `parse`.
