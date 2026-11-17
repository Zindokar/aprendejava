Os arrays têm um problema que você já deve ter sofrido: seu tamanho é fixado ao criá-los. Na UT6, para guardar os jogadores de uma equipe, você precisava de um array, um contador e verificar à mão se ainda havia espaço. **`ArrayList`** resolve tudo isso: é uma lista que **cresce e encolhe sozinha**.

## Criar uma lista

`ArrayList` está no pacote `java.util`. Ao criá-la, indica-se entre `< >` o **tipo dos elementos**:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> nomes = new ArrayList<>();

        nomes.add("Ada");
        nomes.add("Alan");
        nomes.add("Grace");

        System.out.println(nomes);
        System.out.println("Há " + nomes.size() + " nomes");
    }
}
```

- `ArrayList<String>` se lê «lista de `String`». O compilador não vai deixar colocar outra coisa.
- O `<>` vazio da direita (o **operador diamante**) pega o tipo da esquerda.
- A lista começa vazia, e `add` acrescenta no final. Não é preciso se preocupar com o tamanho.
- `System.out.println` mostra a lista inteira entre colchetes.

## Operações básicas

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> compras = new ArrayList<>();
        compras.add("pão");
        compras.add("leite");
        compras.add("ovos");

        System.out.println(compras.get(1));         // ler a posição 1
        compras.set(1, "leite sem lactose");        // mudar a posição 1
        compras.add(0, "café");                     // inserir no começo
        System.out.println(compras);

        compras.remove("pão");                      // apagar por valor
        compras.remove(0);                          // apagar por posição
        System.out.println(compras);

        System.out.println(compras.contains("ovos"));
        System.out.println(compras.indexOf("ovos"));
        System.out.println(compras.isEmpty());
    }
}
```

| Método | O que faz |
| --- | --- |
| `add(e)` | Acrescenta no final |
| `add(i, e)` | Insere na posição `i` e desloca o resto |
| `get(i)` | Devolve o elemento da posição `i` |
| `set(i, e)` | Substitui o elemento da posição `i` |
| `remove(i)` / `remove(e)` | Apaga por posição ou por valor (a primeira ocorrência) |
| `size()` | Número de elementos |
| `isEmpty()` | `true` se não tiver nenhum |
| `contains(e)` | `true` se estiver lá |
| `indexOf(e)` | Posição da primeira ocorrência, ou `-1` |
| `clear()` | Esvazia a lista |

As posições começam em 0, como nos arrays, e sair delas lança `IndexOutOfBoundsException`. Repare que é `size()`, com parênteses: nem `length` (arrays) nem `length()` (textos).

`contains`, `indexOf` e `remove(e)` usam **`equals`** para comparar. Com suas próprias classes, eles só vão funcionar bem se você tiver redefinido `equals`, como aprendeu na UT6.

## Percorrer uma lista

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> nomes = new ArrayList<>();
        nomes.add("Ada");
        nomes.add("Alan");
        nomes.add("Grace");

        // Com índice
        for (int i = 0; i < nomes.size(); i++) {
            System.out.println(i + ": " + nomes.get(i));
        }

        // Com for-each, quando a posição não é necessária
        for (String n : nomes) {
            System.out.println(n.toUpperCase());
        }
    }
}
```

## Listas de números: os wrappers

Entre `< >` só podem ir **classes**, não tipos primitivos. `ArrayList<int>` não compila. Para guardar números usam-se as classes empacotadoras que você viu na UT4: `Integer`, `Double`, `Character`, `Boolean`…

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> notas = new ArrayList<>();
        notas.add(7);          // autoboxing: o int 7 é convertido em Integer
        notas.add(10);
        notas.add(4);

        int soma = 0;
        for (int n : notas) {  // unboxing: cada Integer volta a ser int
            soma += n;
        }
        System.out.println("Média: " + (double) soma / notas.size());
    }
}
```

Java converte automaticamente entre `int` e `Integer` (*autoboxing* e *unboxing*), então quase não se nota. Há uma armadilha: com uma `ArrayList<Integer>`, `remove(2)` apaga a **posição** 2, não o número 2. Para apagar o valor é preciso escrever `remove(Integer.valueOf(2))`.

## Listas de objetos

O mais comum é guardar objetos das suas classes. A `Equipe` da UT6 fica muito mais simples:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        Equipe e = new Equipe();
        e.contratar(new Jogador("Ada", 12));
        e.contratar(new Jogador("Alan", 7));
        e.contratar(new Jogador("Grace", 20));

        System.out.println(e.totalGols());
        System.out.println(e.getJogadores());
    }
}

class Jogador {
    private String nome;
    private int gols;

    Jogador(String nome, int gols) {
        this.nome = nome;
        this.gols = gols;
    }

    int getGols() {
        return gols;
    }

    @Override
    public String toString() {
        return nome + " (" + gols + ")";
    }
}

class Equipe {
    private ArrayList<Jogador> jogadores = new ArrayList<>();

    void contratar(Jogador j) {
        jogadores.add(j);           // sem capacidade máxima nem contador
    }

    int totalGols() {
        int total = 0;
        for (Jogador j : jogadores) {
            total += j.getGols();
        }
        return total;
    }

    ArrayList<Jogador> getJogadores() {
        return jogadores;
    }
}
```

## Apagar enquanto se percorre

Apagar elementos dentro de um for-each lança `ConcurrentModificationException`. Para tirar os que cumprem uma condição, o mais simples é `removeIf` com uma lambda, como as da UT7:

```java-run
import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> numeros = new ArrayList<>();
        for (int i = 1; i <= 10; i++) {
            numeros.add(i);
        }

        numeros.removeIf(n -> n % 2 == 0);      // fora os pares
        System.out.println(numeros);
    }
}
```

## Array ou ArrayList

| | Array | `ArrayList` |
| --- | --- | --- |
| Tamanho | Fixo | Cresce e encolhe |
| Tipos primitivos | Sim (`int[]`) | Não, wrappers (`ArrayList<Integer>`) |
| Ler / escrever | `a[i]`, `a[i] = x` | `get(i)`, `set(i, x)` |
| Tamanho atual | `a.length` | `lista.size()` |
| Inserir ou apagar no meio | À mão | `add(i, x)`, `remove(i)` |

Use arrays quando o tamanho for fixo e conhecido (os dias da semana, a matriz de um tabuleiro). Para quase todo o resto, `ArrayList`.

> **Atenção:** Declare as variáveis com a interface `List` em vez da classe: `List<String> nomes = new ArrayList<>();`. Assim você pode trocar de implementação sem mexer no resto do código. Você vai ver isso com mais detalhe nas próximas lições.

> **Moka:** Se você se pegar escrevendo um array com um contador do lado, pare: isso é um `ArrayList` feito à mão.
