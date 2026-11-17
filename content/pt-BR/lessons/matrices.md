Um array guarda uma fileira de dados. Mas muitos dados têm duas dimensões: um tabuleiro de xadrez, as notas de cada aluno em cada disciplina, os pixels de uma imagem, uma planilha. Para eles existem os **arrays bidimensionais**, ou **matrizes**.

## Linhas e colunas

Uma matriz é uma tabela em que cada elemento é identificado por **dois índices**: primeiro a **linha**, depois a **coluna**. Os dois começam em 0.

```text
              coluna 0    coluna 1    coluna 2
   linha 0        7           4           9
   linha 1        6           8           5

   notas[1][2] vale 5   (linha 1, coluna 2)
```

## Declarar e criar

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = new int[2][3];     // 2 linhas, 3 colunas

        notas[0][0] = 7;
        notas[1][2] = 5;

        System.out.println(notas[0][0]);
        System.out.println(notas[1][2]);
        System.out.println(notas[0][1]);   // valor padrão: 0
    }
}
```

O tipo leva dois pares de colchetes, `int[][]`. Assim como com os arrays, ela pode ser criada com os valores já colocados, uma lista entre chaves para cada linha:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = {
            {7, 4, 9},
            {6, 8, 5}
        };

        System.out.println(notas[1][0]);
    }
}
```

## Uma matriz é um array de arrays

Em Java não existem matrizes «de verdade»: uma matriz é **um array cujos elementos são arrays**. `notas` é um array de 2 elementos, e cada um (`notas[0]`, `notas[1]`) é um array de 3 inteiros. Daí saem os dois comprimentos:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = {
            {7, 4, 9},
            {6, 8, 5}
        };

        System.out.println(notas.length);      // número de linhas
        System.out.println(notas[0].length);   // número de colunas (da linha 0)
    }
}
```

## Percorrer uma matriz

Duas dimensões, **dois laços aninhados**: o externo percorre as linhas e o interno, as colunas de cada linha.

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] tabela = {
            {1, 2, 3, 4},
            {5, 6, 7, 8},
            {9, 10, 11, 12}
        };

        for (int linha = 0; linha < tabela.length; linha++) {
            for (int col = 0; col < tabela[linha].length; col++) {
                System.out.printf("%4d", tabela[linha][col]);
            }
            System.out.println();
        }
    }
}
```

O limite do laço interno é `tabela[linha].length`: o comprimento **dessa linha**. Se você só vai ler, também serve um duplo for-each:

```java
for (int[] linha : tabela) {
    for (int valor : linha) {
        System.out.print(valor + " ");
    }
    System.out.println();
}
```

## Somar por linhas e por colunas

Para processar **linha a linha**, o acumulador é reiniciado no começo de cada linha:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = {
            {7, 4, 9},
            {6, 8, 5}
        };

        for (int linha = 0; linha < notas.length; linha++) {
            int soma = 0;
            for (int col = 0; col < notas[linha].length; col++) {
                soma += notas[linha][col];
            }
            System.out.println("Aluno " + linha + ": soma " + soma);
        }
    }
}
```

Para processar **coluna a coluna**, os laços são trocados: o externo percorre as colunas e o interno, as linhas.

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] notas = {
            {7, 4, 9},
            {6, 8, 5}
        };

        for (int col = 0; col < notas[0].length; col++) {
            int soma = 0;
            for (int linha = 0; linha < notas.length; linha++) {
                soma += notas[linha][col];
            }
            System.out.println("Disciplina " + col + ": soma " + soma);
        }
    }
}
```

Nos dois casos o acesso é `notas[linha][col]`: o que muda é **qual laço fica por fora**.

> **Atenção:** A ordem dos índices é sempre `[linha][coluna]`. Confundi-los não dá erro de compilação: dá uma `ArrayIndexOutOfBoundsException` ou, pior, resultados errados se a matriz for quadrada.

## Ler uma matriz

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int linhas = teclado.nextInt();
        int colunas = teclado.nextInt();

        int[][] m = new int[linhas][colunas];
        for (int l = 0; l < linhas; l++) {
            for (int c = 0; c < colunas; c++) {
                m[l][c] = teclado.nextInt();
            }
        }

        System.out.println("Canto inferior direito: " + m[linhas - 1][colunas - 1]);
    }
}
```
```stdin
2 3
1 2 3
4 5 6
```

## Matrizes quadradas e diagonais

Uma matriz com o mesmo número de linhas e de colunas é **quadrada**. Nela faz sentido falar da **diagonal principal**, formada pelos elementos em que a linha coincide com a coluna:

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };

        int soma = 0;
        for (int i = 0; i < m.length; i++) {
            soma += m[i][i];
        }
        System.out.println("Diagonal principal: " + soma);
    }
}
```

Para a diagonal não são necessários dois laços: basta um índice que serve de linha e de coluna.

## Linhas de comprimentos diferentes

Como cada linha é um array independente, as linhas **não precisam ter o mesmo tamanho**. É uma *matriz irregular* (ou serrilhada):

```java-run
public class Main {
    public static void main(String[] args) {
        int[][] triangulo = {
            {1},
            {1, 1},
            {1, 2, 1},
            {1, 3, 3, 1}
        };

        for (int[] linha : triangulo) {
            for (int valor : linha) {
                System.out.print(valor + " ");
            }
            System.out.println();
        }
    }
}
```

Por isso convém usar sempre `m[linha].length` no laço interno, e não dar por certo que todas as linhas são iguais.

> **Moka:** Se você se enrolar com os índices, desenhe a tabela em um papel e escreva os números das linhas à esquerda e os das colunas em cima. Trinta segundos de lápis poupam meia hora de depuração.
