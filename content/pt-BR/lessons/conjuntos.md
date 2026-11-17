Uma lista guarda tudo o que você der a ela, em ordem e com repetições. Mas muitas vezes o que importa é **que elementos há**, sem repetidos: as etiquetas de um artigo, os alunos que entregaram um trabalho, as palavras diferentes de um texto. Para isso existem os **conjuntos** (`Set`).

## Um conjunto não aceita repetidos

```java-run
import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> entregues = new HashSet<>();

        System.out.println(entregues.add("Ada"));      // true: acrescentado
        System.out.println(entregues.add("Alan"));     // true
        System.out.println(entregues.add("Ada"));      // false: já estava

        System.out.println(entregues.size());
        System.out.println(entregues.contains("Alan"));
    }
}
```

`add` devolve `false` quando o elemento já estava, e o conjunto não muda. Não é preciso verificar antes com `contains`: o próprio conjunto cuida disso.

Os conjuntos **não têm posições**: não existe `get(i)`. Eles são percorridos com for-each ou com um iterador.

## HashSet: rápido, sem ordem

**`HashSet`** é a implementação mais usada. É muito rápido para acrescentar, apagar e verificar se algo está lá, mesmo com milhões de elementos. Em troca, **não garante nenhuma ordem** ao percorrê-lo:

```java-run
import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> frutas = new HashSet<>();
        frutas.add("pera");
        frutas.add("maçã");
        frutas.add("uva");
        frutas.add("kiwi");

        System.out.println(frutas);      // em uma ordem que você não controla
    }
}
```

A ordem depende do `hashCode` de cada elemento e pode mudar de uma versão de Java para outra. Nunca escreva um programa que dependa dela.

## TreeSet: sempre ordenado

**`TreeSet`** mantém os elementos **ordenados** de forma natural: os números do menor para o maior, os textos alfabeticamente. É um pouco mais lento que `HashSet`, mas oferece métodos que aproveitam a ordem:

```java-run
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> notas = new TreeSet<>();
        notas.add(7);
        notas.add(3);
        notas.add(10);
        notas.add(5);
        notas.add(7);

        System.out.println(notas);
        System.out.println("Menor: " + notas.first());
        System.out.println("Maior: " + notas.last());
        System.out.println("Menores que 7: " + notas.headSet(7));
        System.out.println("A partir de 5: " + notas.tailSet(5));
        System.out.println("Primeiro maior que 5: " + notas.higher(5));
    }
}
```

## LinkedHashSet: a ordem de chegada

Há uma terceira opção, **`LinkedHashSet`**, que conserva a **ordem em que os elementos foram acrescentados**. É perfeita para tirar repetidos de uma lista sem desordená-la:

```java-run
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        List<String> visitas = List.of("inicio", "loja", "inicio", "carrinho", "loja", "pagamento");

        Set<String> paginas = new LinkedHashSet<>(visitas);
        System.out.println(paginas);

        List<String> semRepetidos = new ArrayList<>(paginas);
        System.out.println(semRepetidos.get(2));
    }
}
```

Todas as coleções têm um construtor que recebe outra coleção e copia seus elementos. É assim que se passa de lista para conjunto e vice-versa.

| Implementação | Ordem ao percorrer | Velocidade |
| --- | --- | --- |
| `HashSet` | Nenhuma garantida | A mais rápida |
| `LinkedHashSet` | Ordem de inserção | Quase igual |
| `TreeSet` | Ordenado (natural ou com `Comparator`) | Um pouco mais lenta |

## Operações de conjuntos

As operações da teoria dos conjuntos são feitas com métodos de `Collection`. Como elas **modificam** o conjunto sobre o qual são chamadas, costuma-se trabalhar sobre uma cópia:

```java-run
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Set<String> programacao = new TreeSet<>(Set.of("Ada", "Alan", "Grace", "Linus"));
        Set<String> ambientes = new TreeSet<>(Set.of("Alan", "Linus", "Margaret"));

        Set<String> uniao = new TreeSet<>(programacao);
        uniao.addAll(ambientes);
        System.out.println("Em alguma: " + uniao);

        Set<String> intersecao = new TreeSet<>(programacao);
        intersecao.retainAll(ambientes);
        System.out.println("Nas duas: " + intersecao);

        Set<String> diferenca = new TreeSet<>(programacao);
        diferenca.removeAll(ambientes);
        System.out.println("Só em Programação: " + diferenca);
    }
}
```

| Operação | Método |
| --- | --- |
| União A ∪ B | `a.addAll(b)` |
| Interseção A ∩ B | `a.retainAll(b)` |
| Diferença A − B | `a.removeAll(b)` |
| B ⊆ A? | `a.containsAll(b)` |

## Conjuntos de objetos próprios

Para saber se um elemento já está lá, um `HashSet` usa **`hashCode` e `equals`**. Se você guardar objetos de uma classe sua que não os redefine, dois objetos com os mesmos dados serão considerados diferentes e os dois entrarão:

```java-run
import java.util.HashSet;
import java.util.Objects;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<Aluno> turma = new HashSet<>();
        turma.add(new Aluno("111A", "Ada"));
        turma.add(new Aluno("111A", "Ada Lovelace"));    // mesmo CPF: não entra
        turma.add(new Aluno("222B", "Alan"));

        System.out.println(turma.size());
    }
}

class Aluno {
    private String cpf;
    private String nome;

    Aluno(String cpf, String nome) {
        this.cpf = cpf;
        this.nome = nome;
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof Aluno a && cpf.equals(a.cpf);
    }

    @Override
    public int hashCode() {
        return Objects.hash(cpf);
    }
}
```

Apague os dois métodos e você vai ver que o tamanho passa a 3. Esta é a razão prática da regra da UT6: **se você redefinir `equals`, redefina `hashCode`**.

Um `TreeSet`, por outro lado, não usa `hashCode`: ele precisa saber **comparar** os elementos, como você vai ver na lição de ordenação.

> **Atenção:** Não modifique um objeto que está dentro de um `HashSet` de forma que seu `hashCode` mude: o conjunto vai procurá-lo no lugar errado e deixará de encontrá-lo. O mais seguro é guardar em conjuntos objetos imutáveis (textos, números, records).

> **Moka:** Se você se pegar fazendo `if (!lista.contains(x)) lista.add(x);`, o que você precisa é de um conjunto.
