Ter os dados em um array permite fazer perguntas a eles: qual é o maior? Quanto somam? Este valor está aqui? Em que posição? As respostas são sempre variações dos padrões que você aprendeu com os laços, aplicados agora aos elementos de um array. São **algoritmos** que todo programador conhece de cor.

## Somar e calcular a média

Um acumulador e um percurso:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 4, 9, 6, 8};
        int soma = 0;

        for (int nota : notas) {
            soma += nota;
        }

        double media = (double) soma / notas.length;
        System.out.println("Soma: " + soma);
        System.out.printf("Média: %.2f%n", media);
    }
}
```

## Máximo e mínimo

Toma-se o **primeiro elemento** como candidato e compara-se com os demais:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] temperaturas = {-3, -8, -1, -12, -5};

        int maxima = temperaturas[0];
        for (int i = 1; i < temperaturas.length; i++) {
            if (temperaturas[i] > maxima) {
                maxima = temperaturas[i];
            }
        }

        System.out.println("Máxima: " + maxima);
    }
}
```

Se o que interessa é **onde** está o máximo, e não só quanto ele vale, guarde o **índice** em vez do valor:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] cidades = {"Curitiba", "Manaus", "Recife", "Cuiabá"};
        int[] temperaturas = {22, 38, 25, 41};

        int posicao = 0;
        for (int i = 1; i < temperaturas.length; i++) {
            if (temperaturas[i] > temperaturas[posicao]) {
                posicao = i;
            }
        }

        System.out.println("A mais quente: " + cidades[posicao] + " (" + temperaturas[posicao] + ")");
    }
}
```

Dois arrays que compartilham índice (a cidade `i` e sua temperatura `i`) se chamam **arrays paralelos**. São um quebra-galho útil até você aprender a criar suas próprias classes.

## Contar

Quantos elementos cumprem uma condição? Um contador dentro do percurso:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] idades = {15, 22, 17, 30, 18, 12};
        int maiores = 0;

        for (int idade : idades) {
            if (idade >= 18) {
                maiores++;
            }
        }

        System.out.println("Maiores de idade: " + maiores);
    }
}
```

## Busca linear

Para saber se um valor está no array (e onde), os elementos são revisados **um a um** até encontrá-lo. Chama-se **busca linear** ou sequencial. A convenção é devolver o índice, ou **`-1` se ele não estiver**:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] codigos = {104, 250, 87, 311, 42};

        System.out.println(buscar(codigos, 311));
        System.out.println(buscar(codigos, 999));
    }

    static int buscar(int[] dados, int procurado) {
        for (int i = 0; i < dados.length; i++) {
            if (dados[i] == procurado) {
                return i;        // encontrado: para-se de procurar
            }
        }
        return -1;               // percorreu-se tudo sem encontrá-lo
    }
}
```

O `return` dentro do laço faz o papel de `break`: assim que o valor aparece, não faz sentido continuar. O `return -1` só pode vir **depois** do laço; um erro muito frequente é colocá-lo em um `else` dentro dele, e com isso o método desiste depois de olhar só o primeiro elemento.

Para procurar textos, lembre-se de comparar com `equals`:

```java
if (nomes[i].equals(procurado)) { ... }
```

## Busca binária

Se o array estiver **ordenado**, é possível procurar muitíssimo mais rápido. É o que você faz ao procurar uma palavra em um dicionário: abre no meio, vê se a palavra vem antes ou depois e descarta a outra metade. E repete.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] ordenado = {3, 8, 15, 21, 34, 47, 52, 68, 79, 90};

        System.out.println(buscaBinaria(ordenado, 52));
        System.out.println(buscaBinaria(ordenado, 50));
    }

    static int buscaBinaria(int[] dados, int procurado) {
        int esquerda = 0;
        int direita = dados.length - 1;

        while (esquerda <= direita) {
            int meio = (esquerda + direita) / 2;

            if (dados[meio] == procurado) {
                return meio;
            } else if (dados[meio] < procurado) {
                esquerda = meio + 1;    // está na metade direita
            } else {
                direita = meio - 1;     // está na metade esquerda
            }
        }
        return -1;
    }
}
```

Cada passo descarta metade do que resta. A diferença de velocidade é enorme:

| Elementos | Busca linear (pior caso) | Busca binária (pior caso) |
| --- | --- | --- |
| 100 | 100 comparações | 7 |
| 1 000 000 | 1 000 000 | 20 |
| 1 000 000 000 | 1 000 000 000 | 30 |

> **Atenção:** A busca binária **só funciona se o array estiver ordenado**. Sobre dados desordenados, ela dá resultados incorretos sem avisar.

## Verificar se todos ou algum cumprem algo

Dois padrões com flag que se confundem com facilidade:

- **Algum cumpre?** Começa-se supondo que não (`false`) e muda-se para `true` ao encontrar um.
- **Todos cumprem?** Começa-se supondo que sim (`true`) e muda-se para `false` ao encontrar um que **não** cumpre.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {7, 5, 9, 6};

        boolean todosAprovados = true;
        for (int nota : notas) {
            if (nota < 5) {
                todosAprovados = false;
                break;
            }
        }

        System.out.println(todosAprovados ? "Todos foram aprovados" : "Há algum reprovado");
    }
}
```

> **Moka:** Soma, máximo, contagem, busca. Antes de escrever código, pergunte-se de qual desses algoritmos você precisa: nove em cada dez problemas com arrays são um deles, ou dois combinados.
