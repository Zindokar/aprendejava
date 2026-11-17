Uma `String` é, no fundo, um array de caracteres com métodos. Tudo o que você aprendeu sobre arrays (percorrer, contar, procurar, acumular) serve para **processar texto**: contar palavras, inverter uma frase, cifrar uma mensagem. Nesta lição você vai juntar `String`, `char` e `StringBuilder` para fazer isso bem.

## Percorrer um texto

Caractere a caractere, com um índice ou com um for-each sobre `toCharArray()`:

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "Olá Java";

        for (int i = 0; i < texto.length(); i++) {
            System.out.print(texto.charAt(i) + "-");
        }
        System.out.println();

        int espacos = 0;
        for (char c : texto.toCharArray()) {
            if (c == ' ') {
                espacos++;
            }
        }
        System.out.println("Espaços: " + espacos);
    }
}
```

Lembre-se: `charAt` devolve um `char`, e os `char` se comparam com `==` e se escrevem com aspas **simples**.

## Os char são números

Cada caractere tem um código numérico, e os das letras são **consecutivos**: `'a'` vale 97, `'b'` 98... Isso permite fazer aritmética com eles:

```java-run
public class Main {
    public static void main(String[] args) {
        char letra = 'c';

        System.out.println((int) letra);            // seu código
        System.out.println((char) (letra + 1));     // a letra seguinte
        System.out.println(letra - 'a');            // sua posição no alfabeto, a partir de 0
        System.out.println(letra >= 'a' && letra <= 'z');

        char digito = '7';
        System.out.println(digito - '0');           // o valor numérico do dígito
    }
}
```

`letra - 'a'` e `digito - '0'` são dois truques clássicos: convertem uma letra em seu número de ordem e um caractere dígito em seu valor.

## O problema de concatenar em um laço

Como as `String` são imutáveis, cada `+=` cria um **texto novo** copiando tudo o que havia antes. Em um laço longo, isso significa milhares de objetos descartados:

```java
String resultado = "";
for (int i = 0; i < 10000; i++) {
    resultado += i;        // cria 10 000 String intermediárias
}
```

## StringBuilder

**`StringBuilder`** é um texto **mutável**: o mesmo objeto é modificado, sem criar cópias. É a ferramenta adequada para construir um texto por partes.

| Método | O que faz |
| --- | --- |
| `append(x)` | Acrescenta no final (aceita qualquer tipo) |
| `insert(pos, x)` | Insere em uma posição |
| `deleteCharAt(pos)` | Apaga um caractere |
| `delete(de, ate)` | Apaga um trecho |
| `setCharAt(pos, c)` | Substitui um caractere |
| `reverse()` | Inverte o texto |
| `length()`, `charAt(pos)` | Igual a `String` |
| `toString()` | Devolve a `String` resultante |

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Java");

        sb.append(" 21");
        sb.insert(0, "Olá, ");
        sb.setCharAt(0, 'o');
        System.out.println(sb);

        sb.reverse();
        System.out.println(sb);

        String resultado = sb.toString();
        System.out.println(resultado.length());
    }
}
```

## Construir um texto transformado

O padrão habitual: percorrer o texto original, decidir o que fazer com cada caractere e acrescentar o resultado a um `StringBuilder`. Por exemplo, tirar as vogais:

```java-run
public class Main {
    public static void main(String[] args) {
        String texto = "Programar em Java";
        StringBuilder semVogais = new StringBuilder();

        for (char c : texto.toCharArray()) {
            if ("aeiouAEIOU".indexOf(c) == -1) {
                semVogais.append(c);
            }
        }

        System.out.println(semVogais);
    }
}
```

`"aeiouAEIOU".indexOf(c)` é um atalho para perguntar «`c` é uma destas letras?»: devolve `-1` se não for.

## Uma cifra simples

A **cifra de César** substitui cada letra pela que está algumas posições mais adiante no alfabeto. Ela combina tudo o que vimos: aritmética de `char`, módulo para dar a volta ao chegar ao `z` e um `StringBuilder`:

```java-run
public class Main {
    public static void main(String[] args) {
        String mensagem = "oi zebra";
        int deslocamento = 3;
        StringBuilder cifrado = new StringBuilder();

        for (char c : mensagem.toCharArray()) {
            if (c >= 'a' && c <= 'z') {
                int posicao = (c - 'a' + deslocamento) % 26;
                cifrado.append((char) ('a' + posicao));
            } else {
                cifrado.append(c);
            }
        }

        System.out.println(cifrado);
    }
}
```

## Palavras: split e join

Para trabalhar palavra a palavra, `split` divide um texto e devolve um array de `String`:

```java-run
public class Main {
    public static void main(String[] args) {
        String frase = "o rápido morcego noturno";
        String[] palavras = frase.split(" ");

        System.out.println("Palavras: " + palavras.length);

        String maisLonga = palavras[0];
        for (String p : palavras) {
            if (p.length() > maisLonga.length()) {
                maisLonga = p;
            }
        }
        System.out.println("A mais longa: " + maisLonga);

        System.out.println(String.join("-", palavras));
    }
}
```

Se entre as palavras puder haver **vários espaços seguidos**, `split(" ")` gera palavras vazias. A solução é `texto.trim().split("\\s+")`, que separa por «um ou mais espaços»; você vai entender isso por completo na próxima lição, sobre expressões regulares.

## String ou StringBuilder?

| Situação | Use |
| --- | --- |
| Um texto que não muda, ou que é usado do jeito que está | `String` |
| Algumas poucas concatenações fora de laços | `String` e `+` |
| Construir um texto dentro de um laço | `StringBuilder` |
| Inserir, apagar ou inverter caracteres | `StringBuilder` |

> **Atenção:** `StringBuilder` não tem um `equals` que compare o conteúdo: `sb1.equals(sb2)` compara referências. Para comparar, converta para `String`: `sb1.toString().equals(sb2.toString())`.

> **Moka:** Pense na `String` como um texto impresso e no `StringBuilder` como um rascunho a lápis. Escreve-se no rascunho e, quando estiver pronto, passa-se a limpo com `toString()`.
