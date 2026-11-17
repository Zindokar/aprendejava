Até agora cada classe era independente e tinha nome. Mas há classes que só fazem sentido dentro de outra, ou que são usadas uma única vez. Java permite declará-las **dentro de outra classe**, ou até **sem nome**, no mesmo lugar onde são usadas. E quando essa classe só tem um método, uma **expressão lambda** diz isso em uma linha.

## Classes internas

Uma **classe interna** é declarada dentro de outra. Ela tem acesso a tudo da classe que a contém, até ao que é privado, e serve para modelar partes que não fazem sentido fora dela:

```java-run
public class Main {
    public static void main(String[] args) {
        Carro c = new Carro("Fiat");
        c.ligar();
    }
}

class Carro {
    private String marca;
    private Motor motor;

    Carro(String marca) {
        this.marca = marca;
        this.motor = new Motor();
    }

    void ligar() {
        motor.acionar();
    }

    class Motor {                          // classe interna
        void acionar() {
            System.out.println("O motor do " + marca + " pega");   // vê o atributo privado
        }
    }
}
```

Cada `Motor` está ligado ao `Carro` que o criou, e por isso pode usar sua `marca`.

## Classes aninhadas estáticas

Se a classe de dentro **não precisa** acessar os atributos do objeto externo, ela é declarada `static`. É uma classe normal que simplesmente vive dentro de outra para deixar claro a quem pertence:

```java-run
public class Main {
    public static void main(String[] args) {
        Pedido.Linha l = new Pedido.Linha("Teclado", 2, 30);
        System.out.println(l.total());
    }
}

class Pedido {
    static class Linha {
        private String artigo;
        private int unidades;
        private double preco;

        Linha(String artigo, int unidades, double preco) {
            this.artigo = artigo;
            this.unidades = unidades;
            this.preco = preco;
        }

        double total() {
            return unidades * preco;
        }
    }
}
```

De fora ela é nomeada como `Pedido.Linha`. Você já conhece um exemplo da biblioteca: `Map.Entry`, que vai ver em coleções.

## Classes anônimas

Às vezes é preciso um objeto que implemente uma interface **uma única vez**, e escrever uma classe com nome para isso dá muito trabalho. Uma **classe anônima** é declarada e instanciada na mesma expressão:

```java-run
public class Main {
    public static void main(String[] args) {
        Saudacao formal = new Saudacao() {             // uma classe sem nome que implementa Saudacao
            @Override
            public String saudar(String nome) {
                return "Bom dia, " + nome;
            }
        };

        Saudacao informal = new Saudacao() {
            @Override
            public String saudar(String nome) {
                return "E aí, " + nome + "!";
            }
        };

        System.out.println(formal.saudar("Ada"));
        System.out.println(informal.saudar("Alan"));
    }
}

interface Saudacao {
    String saudar(String nome);
}
```

Parece que se está fazendo `new Saudacao()` de uma interface, mas não: as chaves que vêm depois definem uma classe nova, sem nome, que a implementa.

## Interfaces funcionais

Repare em `Saudacao`: ela tem **um único método abstrato**. Interfaces assim se chamam **interfaces funcionais**, porque no fundo representam uma função. Elas podem ser marcadas com `@FunctionalInterface` para que o compilador verifique isso:

```java
@FunctionalInterface
interface Saudacao {
    String saudar(String nome);
}
```

Para elas, Java oferece uma sintaxe muito mais curta que a classe anônima.

## Expressões lambda

Uma **expressão lambda** é a implementação de uma interface funcional escrita como uma função: parâmetros, seta `->` e corpo.

```java-run
public class Main {
    public static void main(String[] args) {
        Saudacao formal = nome -> "Bom dia, " + nome;
        Saudacao informal = nome -> "E aí, " + nome + "!";

        System.out.println(formal.saudar("Ada"));
        System.out.println(informal.saudar("Alan"));
    }
}

@FunctionalInterface
interface Saudacao {
    String saudar(String nome);
}
```

Faz exatamente o mesmo que o exemplo anterior. Do bloco de seis linhas só sobra o importante: o que recebe e o que devolve. O compilador deduz o resto (o método, os tipos) a partir da interface.

## A sintaxe das lambdas

| Forma | Exemplo |
| --- | --- |
| Um parâmetro | `x -> x * 2` |
| Vários parâmetros | `(a, b) -> a + b` |
| Sem parâmetros | `() -> System.out.println("Olá")` |
| Com tipos explícitos | `(int a, int b) -> a + b` |
| Corpo com várias instruções | `x -> { int y = x * 2; return y + 1; }` |

Se o corpo for uma única expressão, seu valor é devolvido sem escrever `return`. Se tiver chaves, é preciso `return` (a não ser que o método seja `void`).

## Passar comportamento como parâmetro

A grande utilidade das lambdas é passar **um pedaço de código** para um método, assim como se passa um dado:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] numeros = { 3, 8, 15, 4, 23, 42 };

        mostrarSe(numeros, n -> n % 2 == 0);     // os pares
        mostrarSe(numeros, n -> n > 10);         // os maiores que 10
        mostrarSe(numeros, n -> n % 3 == 0);     // os múltiplos de 3
    }

    static void mostrarSe(int[] dados, Condicao c) {
        for (int n : dados) {
            if (c.cumpre(n)) {
                System.out.print(n + " ");
            }
        }
        System.out.println();
    }
}

@FunctionalInterface
interface Condicao {
    boolean cumpre(int n);
}
```

Um único método `mostrarSe` serve para qualquer filtro: o critério é passado de fora.

## Interfaces funcionais da biblioteca

Não é preciso inventar uma interface para cada caso: o pacote `java.util.function` traz as mais comuns.

| Interface | Método | Para quê |
| --- | --- | --- |
| `Predicate<T>` | `boolean test(T t)` | Uma condição |
| `Function<T, R>` | `R apply(T t)` | Transformar um valor em outro |
| `Consumer<T>` | `void accept(T t)` | Fazer algo com um valor |
| `Supplier<T>` | `T get()` | Produzir um valor |
| `BinaryOperator<T>` | `T apply(T a, T b)` | Combinar dois valores |

```java-run
import java.util.function.Function;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        Predicate<String> ehLonga = s -> s.length() > 5;
        Function<String, String> gritar = s -> s.toUpperCase() + "!";

        System.out.println(ehLonga.test("Java"));
        System.out.println(ehLonga.test("Programação"));
        System.out.println(gritar.apply("olá"));
    }
}
```

Você vai vê-las o tempo todo na unidade de coleções, com a Stream API.

## Referências a métodos

Quando uma lambda só chama um método que já existe, ela pode ser escrita ainda mais curta com `::`:

```java
Function<String, String> maius = s -> s.toUpperCase();
Function<String, String> maius2 = String::toUpperCase;      // o mesmo
```

> **Atenção:** Uma lambda só pode usar variáveis locais de fora se elas forem **efetivamente finais**: que não mudem depois de atribuídas. Se você tentar modificar um contador de dentro de uma lambda, não compila.

> **Moka:** Uma lambda é um método sem nome que você pode guardar em uma variável ou passar para outro método. Quando pegar o jeito, vai ver laços inteiros virarem uma linha.
