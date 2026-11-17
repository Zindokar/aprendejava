Muitos laços sobre coleções repetem o mesmo esquema: percorrer, ficar com alguns elementos, transformá-los e acumular um resultado. A **Stream API**, combinada com as lambdas da UT7, permite escrever essas operações como uma **cadeia de passos**, dizendo *o que* você quer em vez de *como* percorrer.

## Do laço ao stream

Calcular a soma dos quadrados dos números pares, com um laço:

```java
int soma = 0;
for (int n : numeros) {
    if (n % 2 == 0) {
        soma += n * n;
    }
}
```

Com um stream:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numeros = List.of(1, 2, 3, 4, 5, 6);

        int soma = numeros.stream()
                .filter(n -> n % 2 == 0)      // fique com os pares
                .mapToInt(n -> n * n)         // transforme-os no seu quadrado
                .sum();                       // some-os

        System.out.println(soma);
    }
}
```

Lê-se quase como uma frase: «dos números, filtre os pares, passe-os para o seu quadrado e some-os».

## Como funciona um stream

Um **stream** é uma sequência de elementos que flui por uma cadeia de operações. Ele tem sempre três partes:

1. **Origem**: de onde saem os dados. `lista.stream()`, `Arrays.stream(array)`, `Stream.of(a, b, c)`.
2. **Operações intermediárias**: transformam o stream e devolvem outro stream. Dá para encadear quantas você quiser: `filter`, `map`, `sorted`, `distinct`, `limit`…
3. **Operação terminal**: produz o resultado e fecha o stream: `collect`, `count`, `sum`, `forEach`…

Um stream **não modifica** a coleção original e **só pode ser usado uma vez**. Além disso, as operações intermediárias não são executadas até chegar a terminal (são *preguiçosas*).

## filter, map e collect

As três operações mais importantes:

```java-run
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> nomes = List.of("Ada", "Alan", "Grace", "Linus", "Al");

        List<String> resultado = nomes.stream()
                .filter(n -> n.length() > 3)            // só os de mais de 3 letras
                .map(String::toUpperCase)               // em maiúsculas
                .collect(Collectors.toList());          // recolher em uma lista

        System.out.println(resultado);
        System.out.println(nomes);                      // a original não muda
    }
}
```

| Operação | Recebe | O que faz |
| --- | --- | --- |
| `filter(condição)` | Um `Predicate` | Deixa passar só os que a cumprem |
| `map(função)` | Uma `Function` | Transforma cada elemento em outro (pode ser de outro tipo) |
| `collect(coletor)` | Um `Collector` | Reúne o resultado em uma coleção |

Desde o Java 16, em vez de `.collect(Collectors.toList())` dá para escrever simplesmente **`.toList()`**, que devolve uma lista imutável.

## Mais operações intermediárias

```java-run
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> dados = List.of(5, 3, 8, 3, 1, 8, 9, 2);

        System.out.println(dados.stream().distinct().toList());              // sem repetidos
        System.out.println(dados.stream().sorted().toList());                // ordenados
        System.out.println(dados.stream()
                .sorted(Comparator.reverseOrder()).limit(3).toList());       // os 3 maiores
        System.out.println(dados.stream().skip(5).toList());                 // pular 5
    }
}
```

## Operações terminais

```java-run
import java.util.List;
import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        List<Integer> notas = List.of(7, 4, 9, 5, 10, 3);

        System.out.println(notas.stream().count());                          // quantos
        System.out.println(notas.stream().filter(n -> n >= 5).count());      // aprovados
        System.out.println(notas.stream().anyMatch(n -> n == 10));           // algum é 10?
        System.out.println(notas.stream().allMatch(n -> n >= 0));            // todos ≥ 0?

        System.out.println(notas.stream().mapToInt(n -> n).sum());
        System.out.println(notas.stream().mapToInt(n -> n).average().orElse(0));
        System.out.println(notas.stream().mapToInt(n -> n).max().getAsInt());

        Optional<Integer> primeiraReprovada = notas.stream().filter(n -> n < 5).findFirst();
        System.out.println(primeiraReprovada.orElse(-1));
    }
}
```

- `mapToInt` converte o stream em um **`IntStream`**, que tem `sum`, `average`, `max`, `min`.
- As operações que podem não ter resultado (`average`, `max`, `findFirst` em um stream vazio) devolvem um **`Optional`**: uma caixa que pode estar vazia. Com `orElse(valor)` você obtém o seu conteúdo ou um valor padrão.

## Streams de objetos

Onde eles mais brilham é com listas de objetos:

```java-run
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Aluno> turma = List.of(
                new Aluno("Ada", "DAM", 9.5),
                new Aluno("Alan", "ASIR", 4.0),
                new Aluno("Grace", "DAM", 7.0),
                new Aluno("Linus", "ASIR", 8.5),
                new Aluno("Margaret", "DAM", 3.5));

        // Nomes dos aprovados de DAM, ordenados por nota da maior para a menor
        List<String> dam = turma.stream()
                .filter(a -> a.curso().equals("DAM"))
                .filter(a -> a.nota() >= 5)
                .sorted(Comparator.comparingDouble(Aluno::nota).reversed())
                .map(Aluno::nome)
                .toList();
        System.out.println(dam);

        // Média de toda a turma
        double media = turma.stream().mapToDouble(Aluno::nota).average().orElse(0);
        System.out.printf("Média: %.2f%n", media);
    }
}

record Aluno(String nome, String curso, double nota) { }
```

## Agrupar e juntar

`Collectors` oferece coletores mais poderosos que `toList`:

```java-run
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        List<String> palavras = List.of("sol", "mar", "lua", "nuvem", "céu", "estrela");

        // Juntar em um texto
        System.out.println(palavras.stream().collect(Collectors.joining(", ", "[", "]")));

        // Agrupar por comprimento (em um TreeMap para sair ordenado)
        Map<Integer, List<String>> porComprimento = palavras.stream()
                .collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.toList()));
        System.out.println(porComprimento);

        // Contar por comprimento
        Map<Integer, Long> quantas = palavras.stream()
                .collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));
        System.out.println(quantas);
    }
}
```

Compare `groupingBy` com o `computeIfAbsent` da lição de mapas: ele faz o mesmo em uma linha.

## Laço ou stream?

Os streams não substituem todos os laços. Use-os quando o problema for **filtrar, transformar e resumir** uma coleção: ficam mais curtos e mais claros. Se o processo tiver muita lógica, vários resultados ao mesmo tempo ou você precisar sair no meio com `break`, um laço continua sendo a melhor opção.

> **Atenção:** Não modifique variáveis externas de dentro de um stream (`forEach(n -> soma += n)` não compila: a variável deve ser efetivamente final). Se você precisar de um resultado, use a operação terminal adequada: `sum`, `count`, `collect`…

> **Moka:** Um stream bem escrito se lê de cima para baixo como uma receita: de onde saem os dados, o que você faz com eles e o que obtém no final.
