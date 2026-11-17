Na lição anterior, a classe `Figura` tinha um método `area()` que devolvia `0`. Era um quebra-galho: qual é a área de uma figura qualquer? Não faz sentido. E também não faz sentido fazer `new Figura()`: no mundo real ninguém desenha «uma figura», e sim um círculo ou um retângulo. As **classes abstratas** expressam exatamente isso.

## Métodos abstratos

Um **método abstrato** é um método que é declarado mas **não implementado**: tem cabeçalho e termina em `;`, sem corpo. Ele é marcado com `abstract`:

```java
abstract double area();
```

Significa: «toda figura tem uma área, mas como ela é calculada cada subclasse vai dizer».

## Classes abstratas

Uma classe que tem algum método abstrato também deve ser declarada **`abstract`**:

```java-run
public class Main {
    public static void main(String[] args) {
        Figura[] figuras = { new Circulo(1), new Retangulo(4, 3) };

        for (Figura f : figuras) {
            f.descrever();
        }
    }
}

abstract class Figura {
    abstract double area();          // sem corpo
    abstract String nome();

    void descrever() {               // um método normal, que usa os abstratos
        System.out.printf("%s de área %.2f%n", nome(), area());
    }
}

class Circulo extends Figura {
    private double raio;

    Circulo(double raio) {
        this.raio = raio;
    }

    @Override
    double area() {
        return Math.PI * raio * raio;
    }

    @Override
    String nome() {
        return "Círculo";
    }
}

class Retangulo extends Figura {
    private double base;
    private double altura;

    Retangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    double area() {
        return base * altura;
    }

    @Override
    String nome() {
        return "Retângulo";
    }
}
```

Uma classe abstrata pode misturar métodos abstratos com métodos normais, atributos e construtores. Repare em `descrever()`: ele está implementado em `Figura` e chama `area()` e `nome()`, que não sabe como funcionam. Ao executar, são usados os da subclasse.

## Não é possível criar objetos

De uma classe abstrata **não é possível criar objetos**:

```java-run
public class Main {
    public static void main(String[] args) {
        Figura f = new Figura();
    }
}

abstract class Figura {
    abstract double area();
}
```

`Figura is abstract; cannot be instantiated`. Mas é possível declarar **variáveis** desse tipo (`Figura f = new Circulo(1);`), arrays e parâmetros. É exatamente o que o polimorfismo permite.

## As subclases são obrigadas

Uma subclasse de uma classe abstrata **deve implementar todos os métodos abstratos**, ou ser declarada abstrata também. Se esquecer algum, não compila:

```java-run
public class Main {
    public static void main(String[] args) {
        new Quadrado(3);
    }
}

abstract class Figura {
    abstract double area();
    abstract double perimetro();
}

class Quadrado extends Figura {
    private double lado;

    Quadrado(double lado) {
        this.lado = lado;
    }

    @Override
    double area() {
        return lado * lado;
    }
    // falta perimetro()
}
```

`Quadrado is not abstract and does not override abstract method perimetro() in Figura`. Essa obrigação é a grande vantagem: com o `area()` que devolvia `0`, uma subclasse podia esquecer de sobrescrevê-lo e o programa dava resultados errados sem avisar. Agora o esquecimento é um erro de compilação.

## Construtores em uma classe abstrata

Mesmo que não seja possível criar objetos dela, uma classe abstrata pode ter **construtores**: as subclasses os chamam com `super(...)` para inicializar a parte comum.

```java-run
public class Main {
    public static void main(String[] args) {
        Funcionario[] equipe = {
            new Fixo("Ada", 2000),
            new PorHora("Alan", 80, 15)
        };

        for (Funcionario f : equipe) {
            System.out.println(f.getNome() + ": " + f.salario());
        }
    }
}

abstract class Funcionario {
    private String nome;

    protected Funcionario(String nome) {
        this.nome = nome;
    }

    public String getNome() {
        return nome;
    }

    public abstract double salario();
}

class Fixo extends Funcionario {
    private double mensal;

    public Fixo(String nome, double mensal) {
        super(nome);
        this.mensal = mensal;
    }

    @Override
    public double salario() {
        return mensal;
    }
}

class PorHora extends Funcionario {
    private int horas;
    private double preco;

    public PorHora(String nome, int horas, double preco) {
        super(nome);
        this.horas = horas;
        this.preco = preco;
    }

    @Override
    public double salario() {
        return horas * preco;
    }
}
```

## O método template

O padrão de `descrever()` é muito comum e tem nome: **método template** (*template method*). A classe abstrata fixa os passos de um processo e deixa que as subclasses preencham as lacunas:

```java
abstract class Relatorio {
    public final void gerar() {          // final: a ordem dos passos não se mexe
        cabecalho();
        corpo();                         // cada relatório, o seu
        rodape();
    }

    private void cabecalho() { System.out.println("=== RELATÓRIO ==="); }
    private void rodape() { System.out.println("=== FIM ==="); }

    protected abstract void corpo();
}
```

## Resumo

| | Classe normal | Classe abstrata |
| --- | --- | --- |
| `new` | Sim | **Não** |
| Métodos abstratos | Não pode ter | Pode ter (zero ou mais) |
| Métodos com corpo, atributos, construtores | Sim | Sim |
| Variáveis do seu tipo | Sim | Sim |

Torne uma classe abstrata quando ela representar um **conceito geral** do qual só fazem sentido as versões concretas: `Figura`, `Funcionario`, `Animal`, `Veiculo`.

> **Atenção:** `abstract` e `final` são contrários: uma classe abstrata existe para ser herdada, e uma `final` proíbe isso. Um método abstrato também não pode ser `private` nem `static`, porque ninguém poderia sobrescrevê-lo.

> **Moka:** Um método abstrato é uma promessa que a classe faz em nome de todas as suas filhas: «todas nós vamos saber fazer isto». O compilador se encarrega de que elas a cumpram.
