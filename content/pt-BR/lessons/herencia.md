Em um programa de gestão de uma escola há alunos e professores. Os dois têm nome e CPF, os dois se apresentam… e além disso cada um tem coisas próprias. Escrever duas classes repetindo o que é comum é uma má ideia: cada mudança teria que ser feita duas vezes. A **herança** permite escrever o que é comum uma única vez.

## A relação «é um»

A composição expressava «tem um» (um carro *tem um* motor). A herança expressa **«é um»**: um aluno *é uma* pessoa, um professor *é uma* pessoa.

Com **`extends`**, uma classe recebe todos os atributos e métodos de outra e acrescenta os seus:

```java-run
public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno();
        a.nome = "Ada";            // herdado de Pessoa
        a.curso = "1º DAM";        // próprio de Aluno

        a.saudar();                // herdado
        a.estudar();               // próprio
    }
}

class Pessoa {
    String nome;

    void saudar() {
        System.out.println("Olá, eu sou " + nome);
    }
}

class Aluno extends Pessoa {
    String curso;

    void estudar() {
        System.out.println(nome + " estuda " + curso);
    }
}
```

`Aluno` não declara `nome` nem `saudar`, mas os tem: ele os **herdou**.

| Termo | Significado | No exemplo |
| --- | --- | --- |
| **Superclasse** (classe pai, classe base) | A classe da qual se herda | `Pessoa` |
| **Subclasse** (classe filha, classe derivada) | A classe que herda e amplia | `Aluno` |

A subclasse é uma versão **mais especializada** da superclasse: tem tudo o que ela tem e algo mais.

## Construtores e super

Os construtores **não são herdados**. Cada classe tem os seus, mas o da subclasse deve começar chamando um da superclasse, para que esta inicialize sua parte. Isso é feito com **`super(...)`**:

```java-run
public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno("Ada", "1º DAM");
        System.out.println(a.getNome() + ", " + a.getCurso());
    }
}

class Pessoa {
    private String nome;

    public Pessoa(String nome) {
        this.nome = nome;
    }

    public String getNome() {
        return nome;
    }
}

class Aluno extends Pessoa {
    private String curso;

    public Aluno(String nome, String curso) {
        super(nome);              // primeiro, a parte de Pessoa
        this.curso = curso;       // depois, o que é próprio
    }

    public String getCurso() {
        return curso;
    }
}
```

`super(...)` precisa ser a **primeira instrução** do construtor. Se você não a escrever, Java tenta chamar `super()` sem argumentos; e se a superclasse não tiver um construtor assim, o programa não compila.

A ordem de construção é sempre **de cima para baixo**: primeiro a superclasse, depois a subclasse.

```java-run
public class Main {
    public static void main(String[] args) {
        new Gato();
    }
}

class Animal {
    Animal() {
        System.out.println("1. O Animal é construído");
    }
}

class Gato extends Animal {
    Gato() {
        System.out.println("2. O Gato é construído");
    }
}
```

## O que é privado é herdado, mas não é visto

No exemplo de `Aluno`, `nome` é `private` em `Pessoa`. O aluno **tem** um nome (ele está dentro do objeto), mas o código de `Aluno` **não pode mexer nele** diretamente: deve usar `getNome()`.

```java
class Aluno extends Pessoa {
    void estudar() {
        System.out.println(nome + " estuda");           // não compila: nome é private
        System.out.println(getNome() + " estuda");      // correto
    }
}
```

## protected

Entre `private` e `public` há um nível pensado para a herança: **`protected`**. Um membro `protected` é acessível a partir da sua classe, das classes do seu pacote **e das subclasses**.

```java-run
public class Main {
    public static void main(String[] args) {
        ContaPoupanca c = new ContaPoupanca(1000, 0.05);
        c.aplicarJuros();
        System.out.println(c.getSaldo());
    }
}

class Conta {
    protected double saldo;          // as subclasses podem usá-lo

    public Conta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }
}

class ContaPoupanca extends Conta {
    private double juros;

    public ContaPoupanca(double saldo, double juros) {
        super(saldo);
        this.juros = juros;
    }

    public void aplicarJuros() {
        saldo = saldo + saldo * juros;       // acesso direto graças a protected
    }
}
```

Use com prudência: cada atributo `protected` é uma porta aberta para todas as subclasses presentes e futuras. Muitas vezes é melhor deixá-lo `private` e oferecer métodos.

## Hierarquias

Uma subclasse pode ser, por sua vez, superclasse de outras. Forma-se uma árvore:

```text
                Pessoa
               /      \
           Aluno    Funcionario
                    /         \
              Professor     Zelador
```

Um `Professor` herda de `Funcionario` e, por meio dele, de `Pessoa`. Em Java cada classe tem **uma única superclasse direta**: não existe herança múltipla de classes.

## Object: a raiz de tudo

Se uma classe não diz de quem herda, ela herda de **`Object`**. Por isso todas as classes têm `toString`, `equals` e `hashCode` mesmo que você não os escreva: elas os herdam de `Object`. E por isso o parâmetro de `equals` era do tipo `Object`.

## Quando usar herança

Aplique o **teste do «é um»**. Se a frase «um B é um A» soar verdadeira em todas as situações, a herança faz sentido:

- Um `Cachorro` é um `Animal` → herança.
- Um `Carro` é um `Motor` → não. Um carro *tem* um motor → composição.

Herdar só para aproveitar alguns métodos, sem que haja uma relação «é um», acaba dando problemas. Na dúvida, composição.

Para impedir que se herde de uma classe, ela é declarada **`final`**: `final class Matricula { ... }`. `String` é assim, por exemplo.

> **Atenção:** `this(...)` chama outro construtor da mesma classe e `super(...)` um da superclasse. Os dois devem ser a primeira instrução, então não podem aparecer juntos no mesmo construtor.

> **Moka:** A herança não serve para escrever menos, e sim para dizer a verdade sobre o seu problema: que um aluno, seja lá o que for além disso, é uma pessoa.
