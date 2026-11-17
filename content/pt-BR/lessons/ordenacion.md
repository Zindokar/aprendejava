Uma lista de notas, um ranking, uma lista telefônica: os dados ordenados são lidos melhor e, como você viu com a busca binária, são consultados muito mais depressa. **Ordenar** é um dos problemas mais estudados da computação. No dia a dia você vai usar o método que Java traz, mas convém saber escrever à mão um par de algoritmos simples: é um exercício clássico e ensina a pensar com arrays.

## Trocar dois elementos

Todos os algoritmos de ordenação se baseiam na mesma operação: **trocar** dois elementos do array. É preciso uma variável auxiliar para não perder um valor pelo caminho:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] dados = {10, 20, 30};

        int aux = dados[0];
        dados[0] = dados[2];
        dados[2] = aux;

        System.out.println(dados[0] + " " + dados[1] + " " + dados[2]);
    }
}
```

## Ordenação por bolha

A ideia da **bolha** (*bubble sort*): percorrer o array comparando cada elemento com o **seguinte** e, se estiverem na ordem errada, trocá-los. A cada passada o maior valor «flutua» até o final, como uma bolha. Repete-se até que tudo fique ordenado.

Com `{5, 2, 8, 1}`, a primeira passada faz isto:

| Comparação | Troca? | Array |
| --- | --- | --- |
| 5 e 2 | Sim | `2 5 8 1` |
| 5 e 8 | Não | `2 5 8 1` |
| 8 e 1 | Sim | `2 5 1 8` |

O 8 já está no seu lugar. A segunda passada vai colocar o 5, e assim por diante.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] dados = {5, 2, 8, 1, 9, 3};

        for (int passada = 0; passada < dados.length - 1; passada++) {
            for (int i = 0; i < dados.length - 1 - passada; i++) {
                if (dados[i] > dados[i + 1]) {
                    int aux = dados[i];
                    dados[i] = dados[i + 1];
                    dados[i + 1] = aux;
                }
            }
        }

        for (int d : dados) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
```

Dois detalhes dos limites:

- O laço interno vai até `length - 1` porque compara `dados[i]` com `dados[i + 1]`: se `i` chegasse ao último índice, `i + 1` sairia do array.
- Subtrai-se também `passada` porque os últimos elementos já estão no lugar e não é preciso olhá-los de novo.

## Ordenação por seleção

A **seleção** (*selection sort*) raciocina de outra maneira: procura o **menor** elemento de todo o array e o coloca na primeira posição; depois procura o menor do que resta e o coloca na segunda; e assim até o final.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] dados = {5, 2, 8, 1, 9, 3};

        for (int i = 0; i < dados.length - 1; i++) {
            int posMinimo = i;
            for (int j = i + 1; j < dados.length; j++) {
                if (dados[j] < dados[posMinimo]) {
                    posMinimo = j;
                }
            }

            int aux = dados[i];
            dados[i] = dados[posMinimo];
            dados[posMinimo] = aux;
        }

        for (int d : dados) {
            System.out.print(d + " ");
        }
        System.out.println();
    }
}
```

O laço interno é o algoritmo de «posição do mínimo» que você já conhece, aplicado à parte do array que falta ordenar. Ele faz muito menos trocas que a bolha: uma por passada.

## Ordem decrescente

Para ordenar do maior para o menor basta **inverter a comparação**: na bolha, trocar quando `dados[i] < dados[i + 1]`; na seleção, procurar o máximo em vez do mínimo.

## Ordenar textos

As `String` não se comparam com `<` nem `>`, mas com `compareTo`, que devolve um número negativo se o primeiro texto vier antes em ordem alfabética:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] nomes = {"Marta", "Ana", "Zoe", "Luis"};

        for (int passada = 0; passada < nomes.length - 1; passada++) {
            for (int i = 0; i < nomes.length - 1 - passada; i++) {
                if (nomes[i].compareTo(nomes[i + 1]) > 0) {
                    String aux = nomes[i];
                    nomes[i] = nomes[i + 1];
                    nomes[i + 1] = aux;
                }
            }
        }

        System.out.println(String.join(", ", nomes));
    }
}
```

`compareTo` distingue maiúsculas de minúsculas (todas as maiúsculas vêm antes das minúsculas); para ignorar isso existe `compareToIgnoreCase`.

## Na prática: Arrays.sort

Bolha e seleção são fáceis de entender, mas **lentas**: com o dobro de dados demoram quatro vezes mais. Para um milhão de elementos fariam da ordem de um trilhão de comparações. Os algoritmos profissionais (quicksort, mergesort) fazem o mesmo trabalho em uns vinte milhões.

Você não precisa programá-los: eles já estão na biblioteca. O método estático **`Arrays.sort`** ordena um array do menor para o maior:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] dados = {5, 2, 8, 1, 9, 3};
        String[] nomes = {"Marta", "Ana", "Zoe", "Luis"};

        Arrays.sort(dados);
        Arrays.sort(nomes);

        System.out.println(Arrays.toString(dados));
        System.out.println(Arrays.toString(nomes));
    }
}
```

`Arrays.sort` **modifica o próprio array** (não devolve uma cópia), e `Arrays.toString` o converte em um texto pronto para imprimir. A classe `Arrays` tem sua própria lição um pouco mais adiante.

| | Bolha / seleção | `Arrays.sort` |
| --- | --- | --- |
| Quando? | Para aprender, em exercícios e provas | Em qualquer programa real |
| Velocidade | Lenta com muitos dados | Muito rápida |
| Código | Você o escreve | Uma linha |

> **Atenção:** Na bolha, o erro típico é deixar `i + 1` sair do array. Se aparecer uma `ArrayIndexOutOfBoundsException`, revise o limite do laço interno: ele precisa ser `length - 1`, não `length`.

> **Moka:** Saber escrever uma bolha não vai fazer de você um programador melhor por si só; saber **por que** ela é lenta, sim. Escolher bem o algoritmo importa mais que escrever rápido.
