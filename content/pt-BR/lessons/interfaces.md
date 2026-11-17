A herança agrupa classes que **são** a mesma coisa. Mas às vezes classes que não têm nada a ver **sabem fazer** a mesma coisa: um pato, um avião e um drone podem voar, e não faz sentido que eles herdem de uma superclasse comum. Para expressar «sabe fazer isto», Java tem as **interfaces**.

## O que é uma interface

Uma **interface** é uma lista de métodos que uma classe se compromete a oferecer. Ela é declarada com `interface` e seus métodos, por padrão, são **públicos e abstratos**:

```java
interface Voador {
    void decolar();
    void pousar();
    int altitudeMaxima();
}
```

Uma interface é um **contrato**: não diz como as coisas são feitas, só o que é preciso saber fazer.

## Implementar uma interface

Uma classe assina o contrato com **`implements`** e é obrigada a implementar todos os seus métodos, como `public`:

```java-run
public class Main {
    public static void main(String[] args) {
        Voador[] voadores = { new Pato(), new Aviao() };

        for (Voador v : voadores) {
            v.decolar();
            System.out.println("Altitude máxima: " + v.altitudeMaxima() + " m");
        }
    }
}

interface Voador {
    void decolar();
    int altitudeMaxima();
}

class Pato implements Voador {
    @Override
    public void decolar() {
        System.out.println("O pato bate as asas");
    }

    @Override
    public int altitudeMaxima() {
        return 1000;
    }
}

class Aviao implements Voador {
    @Override
    public void decolar() {
        System.out.println("O avião acelera pela pista");
    }

    @Override
    public int altitudeMaxima() {
        return 12000;
    }
}
```

`Pato` e `Aviao` não têm nenhuma relação de herança, mas os dois são `Voador`, então cabem no mesmo array e são tratados igualmente. O polimorfismo funciona com interfaces exatamente como com superclasses.

Como com as classes abstratas, **não é possível fazer `new Voador()`**, mas é possível declarar variáveis, arrays e parâmetros do tipo `Voador`.

## Várias interfaces ao mesmo tempo

Uma classe só pode herdar de **uma** classe, mas pode implementar **quantas interfaces quiser**. E pode fazer as duas coisas ao mesmo tempo:

```java-run
public class Main {
    public static void main(String[] args) {
        Pato p = new Pato("Lucas");

        p.comer();
        p.decolar();
        p.nadar();
    }
}

interface Voador {
    void decolar();
}

interface Nadador {
    void nadar();
}

class Animal {
    protected String nome;

    Animal(String nome) {
        this.nome = nome;
    }

    void comer() {
        System.out.println(nome + " come");
    }
}

class Pato extends Animal implements Voador, Nadador {
    Pato(String nome) {
        super(nome);
    }

    @Override
    public void decolar() {
        System.out.println(nome + " voa");
    }

    @Override
    public void nadar() {
        System.out.println(nome + " nada");
    }
}
```

Um `Pato` **é um** `Animal`, e além disso **sabe** voar e nadar. Ele pode ser guardado em uma variável de qualquer um dos quatro tipos: `Pato`, `Animal`, `Voador` ou `Nadador`.

## Constantes em uma interface

Os atributos de uma interface são sempre **constantes**: `public static final`, mesmo que isso não seja escrito:

```java
interface Limites {
    int VELOCIDADE_MAXIMA = 120;     // equivale a public static final int
}
```

## Métodos default

Desde o Java 8 uma interface pode incluir métodos **com corpo**, marcados com **`default`**. As classes que a implementam os recebem prontos e podem sobrescrevê-los se quiserem:

```java-run
public class Main {
    public static void main(String[] args) {
        Saudador[] todos = { new Portugues(), new Ingles() };
        for (Saudador s : todos) {
            s.saudarVariasVezes(2);
        }
    }
}

interface Saudador {
    String saudacao();                         // abstrato

    default void saudarVariasVezes(int n) {    // com corpo
        for (int i = 0; i < n; i++) {
            System.out.println(saudacao());
        }
    }
}

class Portugues implements Saudador {
    @Override
    public String saudacao() {
        return "Olá";
    }
}

class Ingles implements Saudador {
    @Override
    public String saudacao() {
        return "Hello";
    }
}
```

Os métodos `default` nasceram para poder **acrescentar métodos a uma interface já publicada** sem quebrar todas as classes que a implementavam. As interfaces também podem ter métodos `static`, que são chamados com o nome da interface.

## Interfaces da biblioteca

Java está cheio de interfaces que suas classes podem implementar para se encaixar na biblioteca:

| Interface | Método | O que permite |
| --- | --- | --- |
| `Comparable<T>` | `int compareTo(T outro)` | Que seus objetos possam ser ordenados (você vai ver isso em coleções) |
| `Runnable` | `void run()` | Que seu objeto seja executado como uma tarefa |
| `AutoCloseable` | `void close()` | Usá-lo em um `try-with-resources` |
| `Iterable<T>` | `iterator()` | Percorrê-lo com um for-each |

## Classe abstrata ou interface?

| | Classe abstrata | Interface |
| --- | --- | --- |
| Relação que expressa | **É um** | **Sabe fazer** |
| Quantas por classe | Uma (`extends`) | Várias (`implements`) |
| Atributos | Qualquer um | Só constantes |
| Construtores | Sim | Não |
| Métodos com corpo | Sim | Só `default` e `static` |

Uma regra prática: se as classes compartilham **estado** (atributos) e código, uma classe abstrata. Se compartilham só uma **capacidade**, uma interface. E elas podem ser combinadas: uma classe abstrata pode implementar uma interface e deixar para suas subclasses os métodos que faltarem.

## Programar para a interface

Um conselho que você vai ouvir muito: declare as variáveis e os parâmetros com o tipo **mais geral que lhe sirva**, normalmente uma interface. Assim o código funciona com qualquer implementação:

```java
void decolarTodos(Voador[] frota) {    // serve para patos, aviões, drones...
    for (Voador v : frota) {
        v.decolar();
    }
}
```

> **Atenção:** Os métodos de uma interface são `public` mesmo que você não coloque. Ao implementá-los é preciso escrever `public`, porque não se pode reduzir a visibilidade: se você esquecer, o erro é `attempting to assign weaker access privileges`.

> **Moka:** Uma interface não diz o que um objeto é, mas o que você pode pedir a ele. E muitas vezes isso é tudo o que você precisa saber.
