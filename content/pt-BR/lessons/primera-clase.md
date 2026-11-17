Até agora você **usou** classes que outros escreveram: `String`, `Scanner`, `LocalDate`. Chegou a hora de **criar as suas**. Projetar classes é o coração da programação orientada a objetos: consiste em inventar seus próprios tipos de dados, sob medida para o problema que você quer resolver.

## Por que elas são necessárias

Imagine um programa que gerencia alunos. Com o que você sabe, os dados de cada um iriam em variáveis soltas ou em arrays paralelos (um para os nomes, outro para as idades, outro para as notas), e seria preciso lembrar que a posição 3 dos três arrays é o mesmo aluno. O natural seria ter **um único dado «aluno»** que leve dentro seu nome, sua idade e sua nota. Isso é uma classe.

## Definir uma classe

Uma classe é definida com a palavra `class`, um nome em *UpperCamelCase* e, entre chaves, seus **atributos** (os dados de cada objeto) e seus **métodos** (o que ela sabe fazer):

```java-run
public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno();
        a.nome = "Ada";
        a.idade = 19;
        a.nota = 9.5;

        System.out.println(a.nome + " tem " + a.idade + " anos");
        a.saudar();
    }
}

class Aluno {
    // Atributos: os dados que cada aluno tem
    String nome;
    int idade;
    double nota;

    // Métodos: o que um aluno sabe fazer
    void saudar() {
        System.out.println("Olá, eu sou " + nome);
    }
}
```

Neste playground todo o programa fica em um único arquivo, então as classes novas são escritas **abaixo** de `Main`. Em um projeto real, cada classe fica em seu próprio arquivo, com o mesmo nome dela (`Aluno.java`).

Repare que os métodos de `Aluno` **não levam `static`**: são métodos de instância, que atuam sobre um objeto concreto.

## Atributos

Os **atributos** (também *campos* ou *variáveis de instância*) são declarados dentro da classe, mas fora dos métodos. Cada objeto tem **sua própria cópia** deles:

```java-run
public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno();
        a.nome = "Ada";
        a.nota = 9.5;

        Aluno b = new Aluno();
        b.nome = "Alan";
        b.nota = 7.0;

        System.out.println(a.nome + ": " + a.nota);
        System.out.println(b.nome + ": " + b.nota);
    }
}

class Aluno {
    String nome;
    double nota;
}
```

`a` e `b` são dois objetos da mesma classe, cada um com seu estado. Os atributos são acessados com o ponto: `objeto.atributo`.

Diferentemente das variáveis locais, os atributos **têm valor padrão**: `0` os numéricos, `false` os `boolean` e `null` os objetos. Um `Aluno` recém-criado tem `nome` em `null` e `nota` em `0.0`.

## Métodos que usam os atributos

O que torna especial um método de instância é que ele **vê os atributos do objeto** sobre o qual é chamado. Quando você escreve `a.saudar()`, dentro do método `nome` é o nome de `a`; com `b.saudar()`, o de `b`.

```java-run
public class Main {
    public static void main(String[] args) {
        Retangulo r = new Retangulo();
        r.base = 4;
        r.altura = 3;

        System.out.println(r.area());
        System.out.println(r.perimetro());
        System.out.println(r.ehQuadrado());

        r.escalar(2);
        System.out.println(r.area());
    }
}

class Retangulo {
    double base;
    double altura;

    double area() {
        return base * altura;
    }

    double perimetro() {
        return 2 * (base + altura);
    }

    boolean ehQuadrado() {
        return base == altura;
    }

    void escalar(double fator) {
        base = base * fator;
        altura = altura * fator;
    }
}
```

Há métodos que **consultam** o estado (`area`, `ehQuadrado`) e métodos que o **modificam** (`escalar`). Os dados e as operações que trabalham com eles estão juntos: quem usa um `Retangulo` não precisa saber a fórmula da área, só pedi-la.

## O estado muda com o tempo

Um objeto lembra seu estado entre uma chamada e outra. É a diferença fundamental em relação aos métodos estáticos que você escrevia antes, cujas variáveis locais desapareciam ao terminar:

```java-run
public class Main {
    public static void main(String[] args) {
        Contador cliques = new Contador();

        cliques.incrementar();
        cliques.incrementar();
        cliques.incrementar();

        System.out.println(cliques.valor);
    }
}

class Contador {
    int valor;

    void incrementar() {
        valor++;
    }
}
```

## Classe, objeto, atributo, método

| Conceito | O que é | No exemplo |
| --- | --- | --- |
| **Classe** | O molde: define atributos e métodos | `Retangulo` |
| **Objeto** (instância) | Um exemplar criado com `new` | o retângulo `r` |
| **Atributo** | Um dado que cada objeto tem | `base`, `altura` |
| **Método** | Uma operação que o objeto sabe fazer | `area()`, `escalar()` |
| **Estado** | Os valores atuais dos seus atributos | base 4, altura 3 |

## Como se projeta uma classe

Para decidir o que colocar em uma classe, faça duas perguntas sobre a coisa que ela representa:

- **Que dados a descrevem?** → atributos. (De uma conta bancária: titular, saldo.)
- **O que se pode fazer com ela?** → métodos. (Depositar, sacar, consultar o saldo.)

Os nomes das classes são **substantivos no singular** (`Aluno`, `Conta`, `Produto`) e os dos métodos, **verbos** (`depositar`, `calcularMedia`).

> **Atenção:** `Aluno a;` só declara a variável. Enquanto você não fizer `a = new Aluno();` não existe nenhum objeto, e `a.nome` daria um erro de compilação (ou uma `NullPointerException` se `a` valer `null`).

> **Moka:** Uma classe é um tipo novo que você inventa. Assim como pode declarar um `int` ou uma `String`, agora você pode declarar um `Aluno`. Você acaba de ampliar a linguagem.
