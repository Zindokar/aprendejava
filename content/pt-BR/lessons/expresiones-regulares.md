Como você verifica que um texto é um CEP válido? Com o que sabe até agora: olhando se ele tem cinco dígitos, um hífen e mais três dígitos, com um laço. E um CPF, um telefone, uma placa de carro? Cada formato exigiria seu próprio laço. As **expressões regulares** resolvem todos esses casos com uma única ideia: **descrever a forma** que o texto deve ter.

## O que é uma expressão regular

Uma **expressão regular** (ou *regex*) é um **padrão**: um texto que, com alguns símbolos especiais, descreve um conjunto de textos possíveis. «Cinco dígitos» se escreve `\d{5}`; «uma ou mais letras minúsculas», `[a-z]+`.

O método `matches` de `String` verifica se um texto **inteiro** se encaixa em um padrão:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("01001-000".matches("\\d{5}-\\d{3}"));
        System.out.println("01001000".matches("\\d{5}-\\d{3}"));
        System.out.println("01001-00A".matches("\\d{5}-\\d{3}"));
    }
}
```

> **Atenção:** Nas expressões regulares a barra invertida `\` tem significado próprio, e dentro de uma `String` de Java também. Por isso no código é preciso escrevê-la **dupla**: o padrão `\d` se escreve `"\\d"`.

## Os símbolos básicos

**Classes de caracteres**: descrevem *que* caractere pode aparecer.

| Padrão | Coincide com |
| --- | --- |
| `a` | Exatamente o caractere `a` |
| `.` | Qualquer caractere |
| `[abc]` | Um desses caracteres: `a`, `b` ou `c` |
| `[a-z]` | Uma letra minúscula (um intervalo) |
| `[A-Za-z0-9]` | Uma letra ou um dígito |
| `[^abc]` | Qualquer caractere **exceto** esses |
| `\d` | Um dígito, igual a `[0-9]` |
| `\w` | Uma letra, um dígito ou um sublinhado |
| `\s` | Um espaço em branco (espaço, tabulação, quebra de linha) |

**Quantificadores**: indicam *quantas vezes* se repete o que está logo antes deles.

| Padrão | Repetições |
| --- | --- |
| `x?` | Zero ou uma vez (opcional) |
| `x*` | Zero ou mais vezes |
| `x+` | Uma ou mais vezes |
| `x{3}` | Exatamente três |
| `x{2,4}` | Entre duas e quatro |
| `x{2,}` | Duas ou mais |

**Outros**:

| Padrão | Significado |
| --- | --- |
| `(ab)+` | Os parênteses agrupam: `ab` repetido uma ou mais vezes |
| `gato\|cachorro` | Alternativa: uma coisa ou a outra |
| `\.` | Um ponto literal (a barra tira o significado especial) |

## Validar formatos

Com essas peças é possível descrever quase todos os formatos habituais:

```java-run
public class Main {
    public static void main(String[] args) {
        // CPF: 123.456.789-09
        System.out.println("123.456.789-09".matches("\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}"));

        // Celular com DDD: dois dígitos, espaço, 9 e mais oito dígitos com hífen
        System.out.println("11 91234-5678".matches("\\d{2} 9\\d{4}-\\d{4}"));

        // Placa Mercosul: três letras, um dígito, uma letra e dois dígitos
        System.out.println("BRA2E19".matches("[A-Z]{3}\\d[A-Z]\\d{2}"));

        // Hora no formato hh:mm (de forma aproximada)
        System.out.println("09:45".matches("\\d{2}:\\d{2}"));
    }
}
```

Leia cada padrão da esquerda para a direita, peça por peça: `\d{2}` (dois dígitos), um espaço, `9` (um nove), `\d{4}` (quatro dígitos)...

Um programa que valida o que o usuário digita:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String codigo = teclado.nextLine();

        if (codigo.matches("[A-Z]{3}-\\d{4}")) {
            System.out.println("Código de produto válido");
        } else {
            System.out.println("Formato incorreto: esperava-se algo como ABC-1234");
        }
    }
}
```
```stdin
JAV-2025
```

`matches` exige que **todo** o texto coincida: `"ABC-1234x"` não é válido.

## Substituir: replaceAll

`replaceAll(padrao, substituto)` troca **todas** as partes do texto que coincidem com o padrão:

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "Tel: 11 91234 5678  (celular)";

        System.out.println(texto.replaceAll("\\d", "#"));       // esconde os dígitos
        System.out.println(texto.replaceAll("\\s+", " "));      // vários espaços → um
        System.out.println(texto.replaceAll("[^0-9]", ""));     // deixa só os dígitos
    }
}
```

O último é um truque muito útil: `[^0-9]` significa «tudo o que não for um dígito», e substituí-lo por nada limpa o texto.

## Dividir: split

`split` também recebe uma expressão regular, o que permite separar por mais de um símbolo ou por espaços repetidos:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        String frase = "  um   dois tres    quatro ";
        String[] palavras = frase.trim().split("\\s+");
        System.out.println(palavras.length);
        System.out.println(Arrays.toString(palavras));

        String dados = "ana;luis,marta;pedro";
        System.out.println(Arrays.toString(dados.split("[;,]")));
    }
}
```

## Encontrar todas as ocorrências: Pattern e Matcher

Para localizar **cada pedaço** do texto que se encaixa em um padrão, usam-se duas classes do pacote `java.util.regex`: `Pattern` (o padrão compilado) e `Matcher` (o buscador). Com `find()` avança-se de ocorrência em ocorrência, e `group()` devolve o texto encontrado:

```java-run
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String texto = "Pedidos: A-104, B-27 e C-3301. Total: 3.";

        Pattern padrao = Pattern.compile("[A-Z]-\\d+");
        Matcher buscador = padrao.matcher(texto);

        while (buscador.find()) {
            System.out.println(buscador.group() + " na posição " + buscador.start());
        }
    }
}
```

## Com bom senso

As expressões regulares são muito poderosas e, por isso mesmo, abusa-se delas. Dois conselhos:

- Um padrão **verifica a forma**, não o significado: `\d{2}:\d{2}` aceita `99:99`, que não é uma hora. Valide o formato com a regex e os valores com código normal.
- Se o padrão não cabe em uma linha ou ninguém consegue lê-lo, divida-o ou resolva o problema de outro jeito.

> **Moka:** Uma piada velha de programadores: «Eu tinha um problema e decidi usar uma expressão regular. Agora tenho dois problemas». Use-as para aquilo em que são boas, validar e dividir formatos simples, e elas vão lhe poupar muito código.
