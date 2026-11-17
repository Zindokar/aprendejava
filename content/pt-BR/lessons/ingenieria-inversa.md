Na prática, muitas vezes o código existe e o diagrama não: você herda um projeto sem documentação, entra em uma equipe, ou o diagrama original ficou obsoleto há anos. A **engenharia reversa** percorre o caminho contrário ao da lição anterior: **obter o diagrama a partir do código**, para entender como um sistema está organizado.

## O que é a engenharia reversa

A **engenharia reversa** (*reverse engineering*) consiste em analisar um sistema existente para identificar os seus componentes e os seus relacionamentos, e representá-lo com um nível de abstração maior. No caso do diagrama de classes, trata-se de ler o código e desenhar as suas classes, atributos, métodos e relacionamentos.

Ela serve para:

- **Entender** um sistema desconhecido antes de modificá-lo.
- **Documentar** um sistema que não tem documentação.
- **Verificar** se o código segue o projeto previsto.
- **Detectar problemas de projeto**: dependências circulares, classes com relacionamentos demais, hierarquias profundas demais.

## Regras de tradução do código para o diagrama

São as da lição anterior, no sentido contrário:

| No código | No diagrama |
| --- | --- |
| `private int x;` | `- x : int` |
| `public static int contar()` | `+ contar() : int` sublinhado |
| `abstract class` / método `abstract` | Nome em itálico |
| `class B extends A` | Generalização: `A <\|-- B` |
| `class C implements I` | Realização: `I <\|.. C` |
| Atributo cujo tipo é outra classe do sistema | Associação navegável para essa classe, multiplicidade `1` ou `0..1` |
| Atributo `List<Outra>`, `Set<Outra>`, `Outra[]` | Associação com multiplicidade `*` |
| A classe faz `new` das suas partes e não as compartilha | Composição |
| Parâmetro ou variável local de outra classe | Dependência |

Há decisões que o código **não** diz explicitamente e que é preciso deduzir: se um relacionamento é agregação ou composição, a multiplicidade mínima (o atributo pode ser `null`?), ou o nome da associação.

## Ferramentas

Fazer à mão é útil com poucas classes, mas em um projeto real usam-se ferramentas:

- **IntelliJ IDEA Ultimate**: *Diagrams → Show Diagram* sobre um pacote gera o diagrama de classes.
- **Eclipse** com plugins como ObjectAid.
- **StarUML, Visual Paradigm, Modelio**: importam o código-fonte e criam o modelo.
- **Geradores de PlantUML** a partir do código, que podem ser executados na integração contínua para manter a documentação sempre em dia.

Uma ferramenta automática desenha **tudo**, e o resultado costuma ser ilegível. O trabalho do analista é **filtrar**: escolher as classes importantes, ocultar getters e setters, agrupar por pacotes e ficar com o que responde à pergunta que se quer responder.

## Introspecção: o código que descreve a si mesmo

O Java permite que um programa examine as suas próprias classes enquanto é executado, por meio da **reflexão** (`java.lang.reflect`). É exatamente o que usam as ferramentas de engenharia reversa que trabalham com os `.class`, e também o que o JUnit usa para encontrar os métodos `@Test`:

```java-run
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;

public class Main {
    public static void main(String[] args) {
        descrever(Conta.class);
    }

    static void descrever(Class<?> c) {
        System.out.println(c.getSimpleName() + (c.getSuperclass() != Object.class ? " extends " + c.getSuperclass().getSimpleName() : ""));
        for (Field f : c.getDeclaredFields()) {
            System.out.println("  " + simbolo(f.getModifiers()) + " " + f.getName() + " : " + f.getType().getSimpleName());
        }
        for (Method m : c.getDeclaredMethods()) {
            System.out.println("  " + simbolo(m.getModifiers()) + " " + m.getName() + "() : " + m.getReturnType().getSimpleName());
        }
    }

    static String simbolo(int modificadores) {
        if (Modifier.isPublic(modificadores)) return "+";
        if (Modifier.isPrivate(modificadores)) return "-";
        if (Modifier.isProtected(modificadores)) return "#";
        return "~";
    }
}

class Produto {
    protected String nome;
}

class Conta extends Produto {
    private double saldo;
    private final String agencia = "0001";

    public double getSaldo() {
        return saldo;
    }

    void bloquear() { }
}
```

(A ordem em que a reflexão devolve os atributos e métodos não é garantida.)

## Um exemplo de engenharia reversa

Dado este código:

```java
public abstract class Veiculo {
    private String placa;
    public abstract double imposto();
}

public class Carro extends Veiculo implements Comparable<Carro> {
    private int lugares;
    private Motor motor = new Motor();
    private List<Revisao> revisoes = new ArrayList<>();
    public double imposto() { ... }
    public int compareTo(Carro outro) { ... }
}

public class Oficina {
    public void consertar(Carro carro) { ... }
}
```

O diagrama é:

```plantuml codigo
@startuml
abstract class Veiculo {
  - placa : String
  + {abstract} imposto() : double
}
class Carro {
  - lugares : int
  + imposto() : double
  + compareTo(outro : Carro) : int
}
interface "Comparable<Carro>" as Comparable
Veiculo <|-- Carro
Comparable <|.. Carro
Carro *-- "1" Motor
Carro --> "0..*" Revisao
Oficina ..> Carro : usa
@enduml
```

- `Motor` é criado dentro de `Carro`: composição.
- `revisoes` é uma lista: associação com multiplicidade `0..*`. (Agregação? O código não esclarece: depende de as revisões existirem sem o carro.)
- `Oficina` recebe um `Carro` como parâmetro: dependência.

> **Atenção:** Um diagrama obtido por engenharia reversa reflete o código **como ele é**, não como deveria ser. Se o projeto for ruim, o diagrama vai mostrar isso com toda a clareza, e essa é justamente uma das suas utilidades.

> **Moka:** Quando você chegar a um projeto novo, desenhe primeiro as cinco ou seis classes mais importantes e como elas se relacionam. Você vai entender o sistema muito antes do que lendo arquivo por arquivo.
