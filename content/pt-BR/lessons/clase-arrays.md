Imprimir, ordenar, procurar, comparar, copiar... São operações tão comuns com arrays que Java as traz já programadas em uma classe utilitária: **`Arrays`**, do pacote `java.util`. Todos os seus métodos são estáticos e recebem o array como argumento.

## Imprimir um array

Se você imprimir um array diretamente, não verá seus elementos:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] dados = {5, 2, 8};

        System.out.println(dados);
        System.out.println(Arrays.toString(dados));

        int[][] matriz = {{1, 2}, {3, 4}};
        System.out.println(Arrays.deepToString(matriz));
    }
}
```

A primeira linha mostra algo como `[I@1b6d3586`: o tipo do array e um código interno, não seu conteúdo. `Arrays.toString` o converte em um texto legível, e `Arrays.deepToString` faz o mesmo com as matrizes. São imprescindíveis para depurar.

## Os métodos mais usados

| Método | O que faz |
| --- | --- |
| `Arrays.toString(a)` | Devolve o array como texto: `[5, 2, 8]` |
| `Arrays.sort(a)` | Ordena o array do menor para o maior (modifica-o) |
| `Arrays.fill(a, valor)` | Preenche todo o array com esse valor |
| `Arrays.equals(a, b)` | `true` se têm os mesmos elementos na mesma ordem |
| `Arrays.copyOf(a, n)` | Devolve uma **cópia** com `n` elementos |
| `Arrays.copyOfRange(a, de, ate)` | Cópia de um pedaço (`ate` não incluído) |
| `Arrays.binarySearch(a, valor)` | Busca binária; o array **precisa estar ordenado** |

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] dados = new int[5];
        Arrays.fill(dados, 7);
        System.out.println(Arrays.toString(dados));

        int[] notas = {6, 3, 9, 1, 8};
        Arrays.sort(notas);
        System.out.println(Arrays.toString(notas));

        System.out.println(Arrays.binarySearch(notas, 8));
    }
}
```

## Comparar arrays

Um array é um objeto, então `==` compara **referências**: só diz se são o mesmo array. Para comparar o conteúdo existe `Arrays.equals`:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        int[] b = {1, 2, 3};

        System.out.println(a == b);
        System.out.println(Arrays.equals(a, b));
    }
}
```

## Copiar um array

Você já sabe que `b = a` **não copia** o array: copia a referência, e as duas variáveis compartilham os dados. Para ter um array **independente** é preciso criar outro e copiar os elementos. `Arrays.copyOf` faz isso em uma linha:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] original = {1, 2, 3};

        int[] alias = original;                                 // o mesmo array
        int[] copia = Arrays.copyOf(original, original.length); // outro array

        alias[0] = 99;
        copia[1] = 77;

        System.out.println(Arrays.toString(original));
        System.out.println(Arrays.toString(copia));
    }
}
```

A mudança feita por meio de `alias` afeta `original`; a feita em `copia`, não. Também existe `original.clone()`, que faz o mesmo, e você sempre pode copiar à mão com um laço.

## Mudar de tamanho

Um array não pode crescer, mas `copyOf` permite criar uma **cópia maior** (as posições novas são preenchidas com o valor padrão) ou menor (ela é cortada). Reatribuindo a variável, consegue-se o efeito de «ampliar» o array:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] dados = {1, 2, 3};

        dados = Arrays.copyOf(dados, 5);     // agora tem 5 posições
        dados[3] = 4;
        dados[4] = 5;
        System.out.println(Arrays.toString(dados));

        int[] primeiros = Arrays.copyOf(dados, 2);
        int[] centro = Arrays.copyOfRange(dados, 1, 4);
        System.out.println(Arrays.toString(primeiros));
        System.out.println(Arrays.toString(centro));
    }
}
```

É assim que funcionam por dentro as listas dinâmicas (`ArrayList`) que você vai ver na unidade de coleções: quando ficam sem espaço, criam um array maior e copiam os dados.

## Cópia rasa

Em um array de **objetos** (ou em uma matriz), `copyOf` copia as **referências**, não os objetos. A cópia é um array novo, mas suas casas apontam para os mesmos objetos que o original. Isso se chama **cópia rasa** (*shallow copy*):

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[][] original = {{1, 2}, {3, 4}};
        int[][] copia = Arrays.copyOf(original, original.length);

        copia[0][0] = 99;     // as duas compartilham a linha 0

        System.out.println(Arrays.deepToString(original));
    }
}
```

Para copiar uma matriz de verdade é preciso copiar **cada linha**:

```java
int[][] copia = new int[original.length][];
for (int i = 0; i < original.length; i++) {
    copia[i] = Arrays.copyOf(original[i], original[i].length);
}
```

> **Atenção:** `Arrays.binarySearch` sobre um array desordenado não avisa: devolve um resultado qualquer. Ordene primeiro com `Arrays.sort`.

> **Moka:** Regra geral da biblioteca de Java: as classes cujo nome é um plural (`Arrays`, `Collections`, `Files`, `Objects`) são caixas de ferramentas com métodos estáticos para trabalhar com o que seu nome diz no singular.
