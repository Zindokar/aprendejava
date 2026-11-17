O nome de uma classe diz o que ela é; os seus atributos e operações dizem o que ela sabe e o que sabe fazer. A UML tem uma sintaxe precisa para escrevê-los, com a **visibilidade**, o **tipo**, a **multiplicidade** e outros detalhes, que corresponde quase um a um ao código Java.

## Atributos

A sintaxe completa de um atributo é:

```text
visibilidade nome : tipo [multiplicidade] = valorInicial {propriedades}
```

| UML | Java |
| --- | --- |
| `- nome : String` | `private String nome;` |
| `- notas : double[0..*]` | `private double[] notas;` (ou uma lista) |
| `+ MAX_ALUNOS : int = 30 {readOnly}` (sublinhado) | `public static final int MAX_ALUNOS = 30;` |
| `# saldo : double = 0` | `protected double saldo = 0;` |
| `- / idade : int` | Atributo **derivado**: é calculado a partir de outros (a data de nascimento) |

Só o nome é obrigatório; o resto é acrescentado conforme o nível de detalhe.

## Visibilidade

| Símbolo UML | Visibilidade | Java |
| --- | --- | --- |
| `+` | Pública | `public` |
| `-` | Privada | `private` |
| `#` | Protegida | `protected` |
| `~` | De pacote | sem modificador |

A regra de projeto é a mesma da UT6 de Programação: atributos privados (`-`) e operações públicas (`+`), a menos que haja um motivo.

## Operações

```text
visibilidade nome(parâmetro : tipo, ...) : tipoRetorno {propriedades}
```

| UML | Java |
| --- | --- |
| `+ getSaldo() : double` | `public double getSaldo()` |
| `+ depositar(quantia : double)` | `public void depositar(double quantia)` (sem tipo = `void`) |
| `+ transferir(destino : Conta, quantia : double) : boolean` | `public boolean transferir(Conta destino, double quantia)` |
| `+ Conta(titular : String)` | Construtor |
| `+ getTotal() : int` (sublinhado) | `public static int getTotal()` |
| *`+ area() : double`* (itálico) | `public abstract double area()` |

Os parâmetros podem ter uma direção (`in`, `out`, `inout`), embora em Java todos sejam de entrada.

## Multiplicidade

A **multiplicidade** indica quantos valores um atributo pode ter (ou, como você verá na próxima lição, quantos objetos participam de um relacionamento):

| Multiplicidade | Significado |
| --- | --- |
| `1` | Exatamente um (padrão) |
| `0..1` | Zero ou um (opcional) |
| `*` ou `0..*` | Qualquer número, inclusive nenhum |
| `1..*` | Pelo menos um |
| `2..5` | Entre dois e cinco |

Em Java, uma multiplicidade maior que um é implementada com um **array** ou, melhor, com uma **coleção** (`List`, `Set`).

## Um exemplo completo

```plantuml
class Aluno {
  - cpf : String {readOnly}
  - nome : String
  - notas : double [0..*]
  - {static} totalAlunos : int = 0
  + Aluno(cpf : String, nome : String)
  + getNome() : String
  + adicionarNota(nota : double)
  + media() : double
  + {static} getTotalAlunos() : int
}
```

Que em Java é:

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno("111", "Ada");
        a.adicionarNota(8);
        a.adicionarNota(9.5);
        new Aluno("222", "Alan");

        System.out.println(a.getNome() + ": " + a.media());
        System.out.println("Alunos: " + Aluno.getTotalAlunos());
    }
}

class Aluno {
    private final String cpf;                           // {readOnly} → final
    private String nome;
    private List<Double> notas = new ArrayList<>();     // [0..*] → coleção
    private static int totalAlunos = 0;                 // sublinhado → static

    public Aluno(String cpf, String nome) {
        this.cpf = cpf;
        this.nome = nome;
        totalAlunos++;
    }

    public String getNome() {
        return nome;
    }

    public void adicionarNota(double nota) {            // sem tipo de retorno → void
        notas.add(nota);
    }

    public double media() {
        return notas.stream().mapToDouble(Double::doubleValue).average().orElse(0);
    }

    public static int getTotalAlunos() {
        return totalAlunos;
    }
}
```

## Nível de detalhe

Não é preciso colocar tudo em todos os diagramas:

- Em um diagrama de **análise** (para entender o problema com o cliente): classes, atributos principais sem tipos e relacionamentos.
- Em um diagrama de **projeto** (para programar): visibilidades, tipos, parâmetros, multiplicidades.
- Os getters e setters triviais costumam ser **omitidos** para não saturar o diagrama: ficam subentendidos.

> **Atenção:** Na UML o tipo vem **depois** do nome (`saldo : double`) e em Java **antes** (`double saldo`). É o erro mais comum ao passar de um para o outro.

> **Moka:** A visibilidade no diagrama não é um detalhe estético: é uma decisão de projeto. Cada `+` é uma promessa que a classe terá de cumprir.
