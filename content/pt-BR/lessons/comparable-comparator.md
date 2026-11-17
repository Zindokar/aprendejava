Ordenar números ou textos é fácil: Java sabe que 3 vem antes de 7 e que «Ada» vem antes de «Alan». Mas como se ordena uma lista de alunos? Por nome, por nota, por idade? Java não tem como adivinhar: é preciso dizer a ele. Para isso existem duas interfaces, **`Comparable`** e **`Comparator`**.

## Ordenar uma lista

`Collections.sort` e o método `sort` das listas ordenam os elementos **na própria lista**:

```java-run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numeros = new ArrayList<>(List.of(42, 7, 15, 3));
        Collections.sort(numeros);
        System.out.println(numeros);

        List<String> nomes = new ArrayList<>(List.of("Grace", "Ada", "Linus", "Alan"));
        Collections.sort(nomes);
        System.out.println(nomes);

        Collections.reverse(nomes);
        System.out.println(nomes);
    }
}
```

Funciona porque `Integer` e `String` implementam `Comparable`: sabem se comparar entre si. Com uma classe sua, `Collections.sort` não compila até você ensiná-la.

## Comparable: a ordem natural

Uma classe que implementa **`Comparable<T>`** define sua **ordem natural** com o método `compareTo`:

```java
int compareTo(T outro)
```

Ele deve devolver:

| Resultado | Significado |
| --- | --- |
| Negativo | `this` vem **antes** de `outro` |
| Zero | São equivalentes para a ordem |
| Positivo | `this` vem **depois** de `outro` |

```java-run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Aluno> turma = new ArrayList<>();
        turma.add(new Aluno("Grace", 9.5));
        turma.add(new Aluno("Ada", 8.0));
        turma.add(new Aluno("Alan", 7.25));

        Collections.sort(turma);
        System.out.println(turma);
    }
}

class Aluno implements Comparable<Aluno> {
    private String nome;
    private double nota;

    Aluno(String nome, double nota) {
        this.nome = nome;
        this.nota = nota;
    }

    String getNome() { return nome; }
    double getNota() { return nota; }

    @Override
    public int compareTo(Aluno outro) {
        return nome.compareTo(outro.nome);          // ordem natural: por nome
    }

    @Override
    public String toString() {
        return nome + " (" + nota + ")";
    }
}
```

Para comparar atributos aproveitam-se os métodos que já existem: `String.compareTo` para textos, `Integer.compare(a, b)` e `Double.compare(a, b)` para números.

```java
return Double.compare(nota, outro.nota);    // por nota, do menor para o maior
```

Não subtraia os números (`return idade - outro.idade;`): com valores muito grandes a subtração transborda e dá o sinal errado. `Integer.compare` é sempre correto.

Com a ordem natural definida, a classe funciona automaticamente em um **`TreeSet`** ou como chave de um **`TreeMap`**, que era o que faltava na lição de conjuntos.

## Comparator: outras ordens

Uma classe só tem uma ordem natural, mas às vezes são necessárias várias: a lista do boletim por nome, o ranking por nota. Um **`Comparator<T>`** é um objeto externo que sabe comparar dois elementos com `compare(a, b)`. Como é uma interface funcional, ele é escrito com uma **lambda**:

```java-run
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Aluno> turma = new ArrayList<>();
        turma.add(new Aluno("Grace", 9.5));
        turma.add(new Aluno("Ada", 8.0));
        turma.add(new Aluno("Alan", 7.25));

        turma.sort((a, b) -> Double.compare(a.getNota(), b.getNota()));
        System.out.println("Por nota: " + turma);

        turma.sort((a, b) -> Double.compare(b.getNota(), a.getNota()));
        System.out.println("Ranking: " + turma);
    }
}

class Aluno {
    private String nome;
    private double nota;

    Aluno(String nome, double nota) {
        this.nome = nome;
        this.nota = nota;
    }

    String getNome() { return nome; }
    double getNota() { return nota; }

    @Override
    public String toString() {
        return nome + " (" + nota + ")";
    }
}
```

Para inverter a ordem basta trocar `a` e `b`.

## Comparator.comparing

Escrever lambdas de comparação é tão comum que `Comparator` traz métodos para construí-las a partir de um getter:

```java-run
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Aluno> turma = new ArrayList<>();
        turma.add(new Aluno("Grace", 9.5, 2));
        turma.add(new Aluno("Ada", 8.0, 1));
        turma.add(new Aluno("Alan", 9.5, 1));
        turma.add(new Aluno("Linus", 7.0, 2));

        turma.sort(Comparator.comparing(Aluno::getNome));
        System.out.println(turma);

        turma.sort(Comparator.comparingDouble(Aluno::getNota).reversed());
        System.out.println(turma);

        // Por ano e, dentro de cada ano, por nota da maior para a menor
        turma.sort(Comparator.comparingInt(Aluno::getAno)
                .thenComparing(Comparator.comparingDouble(Aluno::getNota).reversed()));
        System.out.println(turma);
    }
}

class Aluno {
    private String nome;
    private double nota;
    private int ano;

    Aluno(String nome, double nota, int ano) {
        this.nome = nome;
        this.nota = nota;
        this.ano = ano;
    }

    String getNome() { return nome; }
    double getNota() { return nota; }
    int getAno() { return ano; }

    @Override
    public String toString() {
        return ano + "º " + nome + " (" + nota + ")";
    }
}
```

| Método | O que constrói |
| --- | --- |
| `Comparator.comparing(getter)` | Ordena por esse atributo (que deve ser `Comparable`) |
| `comparingInt`, `comparingDouble` | O mesmo, para números primitivos |
| `.reversed()` | A mesma ordem, invertida |
| `.thenComparing(outro)` | Critério de desempate |
| `Comparator.reverseOrder()` | Ordem natural invertida |

## Ordenar arrays e coleções ordenadas

O mesmo serve para arrays de objetos e para dar uma ordem a um `TreeSet` ou `TreeMap`:

```java
Arrays.sort(arrayDeAlunos, Comparator.comparing(Aluno::getNome));

TreeSet<String> porComprimento = new TreeSet<>(Comparator.comparingInt(String::length));
```

## Comparable ou Comparator

| | `Comparable` | `Comparator` |
| --- | --- | --- |
| Onde é escrito | Dentro da classe | Fora, onde for necessário |
| Método | `compareTo(outro)` | `compare(a, b)` |
| Quantos | Um: a ordem natural | Quantos você quiser |
| Quando | Há uma ordem óbvia (datas, números, códigos) | Ordenações pontuais ou classes que não são suas |

> **Atenção:** A ordem natural deveria ser coerente com `equals`: se `compareTo` devolver 0, os objetos deveriam ser iguais. Um `TreeSet` considera **repetidos** dois elementos cujo `compareTo` dê 0, mesmo que `equals` diga que são diferentes: se você ordenar alunos só por nota, dois alunos com a mesma nota não vão caber juntos no conjunto.

> **Moka:** `Comparable` é o que um objeto pensa de si mesmo; `Comparator`, o que você pensa dele em cada momento.
