Toda variável do Java tem um **tipo**, e o tipo decide três coisas: que valores ela pode guardar, quanta memória ocupa e que operações podem ser feitas com ela. Escolher bem o tipo é a primeira decisão de projeto que você toma em qualquer programa.

## Os oito tipos primitivos

O Java tem oito **tipos primitivos**: os mais básicos, os que a linguagem traz «de fábrica».

| Tipo | O que guarda | Tamanho | Intervalo ou exemplo |
| --- | --- | --- | --- |
| `byte` | Inteiro | 8 bits | de -128 a 127 |
| `short` | Inteiro | 16 bits | de -32.768 a 32.767 |
| `int` | Inteiro | 32 bits | ±2.147.483.647 aprox. |
| `long` | Inteiro | 64 bits | ±9,2 quintilhões aprox. |
| `float` | Decimal | 32 bits | cerca de 7 algarismos significativos |
| `double` | Decimal | 64 bits | cerca de 15 algarismos significativos |
| `char` | Um caractere | 16 bits | `'A'`, `'ç'`, `'7'` |
| `boolean` | Verdadeiro ou falso | — | `true`, `false` |

Na prática você vai usar quatro quase sempre: **`int`** para inteiros, **`double`** para decimais, **`boolean`** para condições e **`char`** para caracteres avulsos.

> **Moka:** `String` não está na tabela porque não é um tipo primitivo: é uma **classe**. Por isso se escreve com maiúscula. Vamos estudá-la a fundo na unidade de objetos.

## Literais: os valores escritos no código

Um **literal** é um valor escrito diretamente no código-fonte. Cada tipo tem a sua forma de escrevê-los:

```java-run
public class Main {
    public static void main(String[] args) {
        int alunos = 30;
        long populacaoMundial = 8_100_000_000L;   // o L indica long
        double nota = 7.5;                        // ponto decimal, nunca vírgula
        float temperatura = 36.6f;                // o f indica float
        char letra = 'J';                         // aspas simples
        boolean aprovado = true;
        String modulo = "Programação";            // aspas duplas

        System.out.println(alunos);
        System.out.println(populacaoMundial);
        System.out.println(nota);
        System.out.println(temperatura);
        System.out.println(letra);
        System.out.println(aprovado);
        System.out.println(modulo);
    }
}
```

Detalhes que vale a pena gravar:

- Um literal inteiro é `int` por padrão. Se não couber em um `int`, precisa do sufixo **`L`**.
- Um literal com decimais é `double` por padrão. Para `float` é preciso acrescentar **`f`**.
- Os sublinhados (`8_100_000_000L`) só servem para que os números longos fiquem mais fáceis de ler.
- **`'J'`** (aspas simples) é um `char`; **`"J"`** (aspas duplas) é uma `String`. Não são intercambiáveis.

## Inteiros que estouram

Cada tipo tem um intervalo limitado. O que acontece se você passar dele? O Java não avisa: o valor **dá a volta**, como o hodômetro de um carro antigo. Isso se chama **estouro** (*overflow*):

```java-run
public class Main {
    public static void main(String[] args) {
        int maximo = Integer.MAX_VALUE;
        System.out.println(maximo);
        System.out.println(maximo + 1);

        long semProblema = maximo + 1L;
        System.out.println(semProblema);
    }
}
```

`Integer.MAX_VALUE` é o maior valor que cabe em um `int`. Ao somar 1 aparece o número mais negativo possível. Se você prevê que um cálculo pode passar dos dois bilhões, use `long`.

## Decimais: precisos, mas não exatos

`double` e `float` armazenam os números em binário, e muitos decimais comuns (como 0,1) não têm representação exata em binário. O resultado surpreende na primeira vez:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2);
        System.out.println(0.1 + 0.2 == 0.3);
    }
}
```

Não é uma falha do Java: acontece em quase todas as linguagens. A lição prática é dupla: **não compare decimais com `==`** e não use `double` para dinheiro em aplicações reais (existe a classe `BigDecimal` para isso).

## char: um caractere é um número

Um `char` guarda um único caractere, mas internamente é um número: o seu código **Unicode**. Por isso ele aceita alguns caracteres especiais por meio de **sequências de escape**:

| Escape | Significado |
| --- | --- |
| `\n` | Quebra de linha |
| `\t` | Tabulação |
| `\"` | Aspas duplas dentro de uma `String` |
| `\\` | Uma barra invertida |

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Linha 1\nLinha 2");
        System.out.println("Nome:\tAda");
        System.out.println("Ela disse: \"Olá\"");
    }
}
```

## boolean: sim ou não

Um `boolean` só pode valer `true` ou `false`. Parece pouco, mas todas as decisões de um programa («foi aprovado?», «ainda há vidas?») acabam sendo um `boolean`.

```java
boolean ehMaiorDeIdade = true;
boolean temBolsa = false;
```

Por convenção, os nomes costumam começar por `eh`, `tem`, `esta`, `pode`...

## Que tipo eu escolho?

- Dá para contar nos dedos (unidades, idades, quantidades)? → **`int`**.
- Pode passar dos dois bilhões? → **`long`**.
- Tem decimais (médias, preços, medidas)? → **`double`**.
- É um sim ou um não? → **`boolean`**.
- É uma única letra ou símbolo? → **`char`**.
- É um texto? → **`String`**.

> **Atenção:** Um número de telefone ou um CEP não são números com os quais você vai fazer contas, e podem começar por zero. Guarde-os como `String`.
