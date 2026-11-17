Além das associações, o diagrama de classes tem mais três relacionamentos, que correspondem diretamente a conceitos do Java que você já conhece: a **herança** (`extends`), a **realização** (`implements`) e a **dependência** (uma classe que usa outra de forma pontual).

## Generalização (herança)

A **generalização** é o relacionamento «**é um**» entre uma classe geral (superclasse) e outra mais específica (subclasse). Ela é desenhada com uma linha contínua terminada em um **triângulo vazado** que aponta para a superclasse:

```plantuml
abstract class Funcionario {
  # nome : String
  + {abstract} salario() : double
}
class Fixo {
  - mensal : double
  + salario() : double
}
class Comissionado {
  - vendas : double
  + salario() : double
}
Funcionario <|-- Fixo
Funcionario <|-- Comissionado
note right of Funcionario
  Abstrata: o nome e os
  métodos abstratos em itálico
end note
```

- A subclasse **não repete** os atributos e operações herdados; mostra só os seus e os que **sobrescreve** (`salario()`).
- Várias subclasses da mesma superclasse podem compartilhar uma única seta que se ramifica, como no desenho.
- Uma classe **abstrata** é indicada com o nome em itálico ou com `{abstract}`.

Em PlantUML: `Funcionario <|-- Fixo`.

## Realização (implementação de interfaces)

A **realização** indica que uma classe **implementa** uma interface: compromete-se a cumprir o contrato. Ela é desenhada com uma linha **tracejada** e um **triângulo vazado** em direção à interface:

```plantuml
interface Voador {
  + decolar()
}
class Pato
class Aviao
Voador <|.. Pato
Voador <|.. Aviao
```

Também se usa uma notação abreviada, o **pirulito** (*lollipop*): um círculo ligado à classe com o nome da interface.

Em PlantUML: `Voador <|.. Pato`.

## Dependência

Uma **dependência** indica que uma classe **usa** outra de forma temporária: recebe-a como parâmetro de um método, cria-a dentro de um método ou chama os seus métodos estáticos, mas **não a guarda** como atributo. Se a classe usada mudar, a que depende dela pode ser afetada. Ela é desenhada com uma linha **tracejada** e uma **seta aberta**:

```plantuml
class Relatorio {
  + imprimir(i : Impressora)
}
class Impressora
Relatorio .> Impressora : <<usa>>
```

```java
class Relatorio {
    void imprimir(Impressora impressora) {   // dependência: usa, mas não guarda
        impressora.enviar(this.toString());
    }
}
```

É o relacionamento mais fraco. A diferença em relação à associação está na duração: na associação, o objeto é guardado em um atributo; na dependência, ele só é usado durante um método.

## Resumo da notação

| Relacionamento | Linha | Extremo | Significado | Java |
| --- | --- | --- | --- | --- |
| Associação | Contínua | Nada ou seta aberta | Conhece | Atributo |
| Agregação | Contínua | Losango branco (no todo) | Tem (fraco) | Atributo que vem de fora |
| Composição | Contínua | Losango preto (no todo) | É formado por | Atributo criado dentro |
| Generalização | Contínua | Triângulo vazado (na superclasse) | É um | `extends` |
| Realização | Tracejada | Triângulo vazado (na interface) | Implementa | `implements` |
| Dependência | Tracejada | Seta aberta | Usa | Parâmetro, variável local |

Em PlantUML:

```plantuml codigo
@startuml
abstract class Funcionario
interface Pagavel
Funcionario <|-- Fixo
Funcionario <|-- Comissionado
Pagavel <|.. Funcionario
Empresa "1" *-- "1..*" Departamento : tem
Departamento "1" o-- "0..*" Funcionario
FolhaPagamento ..> Funcionario : usa
@enduml
```

(`*--` composição, `o--` agregação, `<|--` herança, `<|..` realização, `..>` dependência.)

## Do diagrama ao código e vice-versa

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Pagavel> pagamentos = List.of(new Fixo("Ada", 2000), new Comissionado("Alan", 1000, 5000));
        FolhaPagamento folha = new FolhaPagamento();
        for (Pagavel p : pagamentos) {
            folha.processar(p);
        }
    }
}

interface Pagavel {                                   // «interface»
    double valor();
}

abstract class Funcionario implements Pagavel {       // realização: Pagavel <|.. Funcionario
    protected final String nome;
    Funcionario(String nome) { this.nome = nome; }
}

class Fixo extends Funcionario {                      // generalização: Funcionario <|-- Fixo
    private final double mensal;
    Fixo(String nome, double mensal) { super(nome); this.mensal = mensal; }
    public double valor() { return mensal; }
    public String toString() { return nome; }
}

class Comissionado extends Funcionario {              // generalização: Funcionario <|-- Comissionado
    private final double base, vendas;
    Comissionado(String nome, double base, double vendas) { super(nome); this.base = base; this.vendas = vendas; }
    public double valor() { return base + vendas * 0.1; }
    public String toString() { return nome; }
}

class FolhaPagamento {                                // dependência: FolhaPagamento ..> Pagavel
    void processar(Pagavel p) {
        System.out.printf("Pagar R$ %.2f a %s%n", p.valor(), p);
    }
}
```

> **Atenção:** A seta da herança e a da realização apontam **para cima**, para a classe geral. É um erro muito comum desenhá-las ao contrário, «do pai para o filho».

> **Moka:** Repare no tipo de linha antes do extremo: contínua significa estrutura (atributos, herança); tracejada, compromisso ou uso (interfaces, dependências).
