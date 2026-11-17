A herança e a sobrescrita preparam o terreno para a ideia mais poderosa da programação orientada a objetos: o **polimorfismo**. Significa «muitas formas»: uma mesma variável pode se referir a objetos de classes diferentes, e uma mesma chamada faz coisas diferentes conforme o objeto que está por trás.

## Uma variável da superclasse

Se um `Cachorro` **é um** `Animal`, então é possível guardar um cachorro em uma variável do tipo `Animal`:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Cachorro();   // um Cachorro guardado como Animal
        a.emitirSom();

        a = new Gato();              // a mesma variável, agora um Gato
        a.emitirSom();
    }
}

class Animal {
    void emitirSom() {
        System.out.println("...");
    }
}

class Cachorro extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Au au!");
    }
}

class Gato extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Miau!");
    }
}
```

A variável é do tipo `Animal`, mas a cada vez é executado o método do objeto que ela contém naquele momento. O contrário não é possível: `Cachorro c = new Animal();` não compila, porque nem todo animal é um cachorro.

## Tipo da variável e tipo do objeto

Em `Animal a = new Cachorro();` há dois tipos em jogo:

| | Qual é | O que decide |
| --- | --- | --- |
| **Tipo da variável** (estático) | `Animal` | Que métodos **podem ser chamados**. Quem verifica é o compilador. |
| **Tipo do objeto** (dinâmico) | `Cachorro` | Que versão do método **é executada**. É decidido ao executar. |

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Cachorro();

        a.emitirSom();       // existe em Animal: pode ser chamado; executa-se o de Cachorro
        a.buscarBola();      // não existe em Animal: não compila
    }
}

class Animal {
    void emitirSom() {
        System.out.println("...");
    }
}

class Cachorro extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Au au!");
    }

    void buscarBola() {
        System.out.println("Toma a bola");
    }
}
```

O compilador só sabe que `a` é um `Animal`, e animais não buscam bolas. Mesmo que na verdade haja um cachorro lá dentro, ele não deixa chamar o método.

## Ligação dinâmica

A decisão de que método executar é tomada **ao executar o programa**, olhando o objeto real. Isso se chama **ligação dinâmica** (*dynamic binding*). É o que permite escrever código que trabalha com a superclasse sem conhecer as subclasses:

```java-run
public class Main {
    public static void main(String[] args) {
        Figura[] figuras = {
            new Circulo(1),
            new Retangulo(4, 3),
            new Circulo(2),
            new Retangulo(1, 1)
        };

        double total = 0;
        for (Figura f : figuras) {
            System.out.printf("%s: %.2f%n", f.nome(), f.area());
            total += f.area();
        }
        System.out.printf("Total: %.2f%n", total);
    }
}

class Figura {
    String nome() {
        return "Figura";
    }

    double area() {
        return 0;
    }
}

class Circulo extends Figura {
    private double raio;

    Circulo(double raio) {
        this.raio = raio;
    }

    @Override
    String nome() {
        return "Círculo";
    }

    @Override
    double area() {
        return Math.PI * raio * raio;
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
    String nome() {
        return "Retângulo";
    }

    @Override
    double area() {
        return base * altura;
    }
}
```

Um único array guarda círculos e retângulos, e o laço trata todos igualmente: `f.area()`. Cada figura sabe calcular a sua. Não há nenhum `if` perguntando que tipo de figura ela é.

## A vantagem: código aberto ao novo

Imagine que amanhã seja preciso um `Triangulo`. Basta escrever a classe nova:

```java
class Triangulo extends Figura {
    // ... nome() e area() próprios
}
```

O laço que soma áreas **não muda**: funciona com triângulos sem nunca tê-los visto. Sem polimorfismo seria preciso procurar todos os lugares do programa que perguntam «é um círculo? é um retângulo?» e acrescentar mais um caso.

## Parâmetros polimórficos

O mesmo vale para os parâmetros. Um método que recebe um `Animal` aceita qualquer subclasse:

```java-run
public class Main {
    public static void main(String[] args) {
        Veterinario v = new Veterinario();
        v.examinar(new Cachorro());
        v.examinar(new Gato());
    }
}

class Veterinario {
    void examinar(Animal a) {
        System.out.print("Examinando... ");
        a.emitirSom();
    }
}

class Animal {
    void emitirSom() {
        System.out.println("...");
    }
}

class Cachorro extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Au au!");
    }
}

class Gato extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Miau!");
    }
}
```

É o que `System.out.println(Object x)` já fazia: aceita qualquer objeto porque todos são `Object`, e chama seu `toString()`, que cada classe sobrescreve à sua maneira.

## O que não é polimórfico

Só os **métodos de instância** têm ligação dinâmica. Os atributos e os métodos `static` são escolhidos conforme o tipo da **variável**:

```java-run
public class Main {
    public static void main(String[] args) {
        A x = new B();
        System.out.println(x.nome);       // atributo: o de A
        System.out.println(x.quem());     // método: o de B
    }
}

class A {
    String nome = "atributo de A";

    String quem() {
        return "método de A";
    }
}

class B extends A {
    String nome = "atributo de B";        // não sobrescreve: esconde

    @Override
    String quem() {
        return "método de B";
    }
}
```

É mais um motivo para ter os atributos `private` e acessá-los com métodos.

> **Atenção:** Se em um programa você vir uma cadeia de `if` que pergunta pelo tipo de um objeto para decidir o que fazer, quase sempre é um método que deveria estar sobrescrito em cada subclasse.

> **Moka:** O polimorfismo permite dizer «faça o seu» sem saber com quem você está falando. Quem chama não muda; o que muda é quem responde.
