Quatro exercícios para praticar o essencial dos arrays: criá-los, preenchê-los com um laço, percorrê-los para acumular valores e trabalhar com arrays de duas dimensões.

## Como estão organizados

Em quase todos você vai escrever **um método** que recebe um array (ou os dados para criá-lo) e devolve um resultado. O `main` já está pronto: lê os dados da entrada, chama o seu método e mostra o que ele devolve. Você só precisa completar a parte marcada com `// Seu código aqui`.

> **Moka:** clique em **Executar** antes de começar. O programa compila e mostra um resultado errado (zeros, um array vazio...): assim você vê o que o `main` faz e o que cabe a você.

## Revisão: percorrer um array

Há duas formas de percorrer um array. Com um `for` clássico você tem a **posição** de cada elemento, e precisa dela se for escrever no array ou olhar o elemento anterior. Com um `for` aprimorado (*for-each*) você tem diretamente cada **valor**, e é mais prático se só for ler:

```java-run
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] v = new int[4];          // quatro posições, da 0 à 3, todas com 0

        for (int i = 0; i < v.length; i++) {
            v[i] = i * 10;             // escrever: é preciso a posição
        }

        int soma = 0;
        for (int x : v) {              // ler: basta o valor
            soma += x;
        }

        System.out.println(Arrays.toString(v) + " somam " + soma);
    }
}
```

`Arrays.toString(v)` converte o array em um texto como `[0, 10, 20, 30]`: é o que os exercícios usam para mostrar os arrays que você devolve.

## Revisão: arrays de duas dimensões

Um array bidimensional é um array de linhas, e cada linha é, por sua vez, um array. `mat.length` é o número de linhas, e `mat[l].length` o número de colunas da linha `l`:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] mat = {
            {1, 2, 3},
            {4, 5, 6},
        };

        for (int l = 0; l < mat.length; l++) {
            int somaLinha = 0;
            for (int c = 0; c < mat[l].length; c++) {
                somaLinha += mat[l][c];
            }
            System.out.println("Linha " + l + ": " + somaLinha);
        }
    }
}
```

> **Atenção:** nos exercícios com decimais, a entrada é escrita com **vírgula** (`1,5`), como nos computadores configurados em português, mas `println` sempre escreve os `float` com **ponto** (`1.5`).
