Até agora cada atributo pertencia a um objeto: cada aluno tem seu nome, cada conta seu saldo. Mas há dados que não são de nenhum objeto concreto, e sim **da classe inteira**: quantos alunos foram criados, qual é o imposto aplicado a todos os produtos. Para isso existe `static`.

## Atributos static

Um atributo **`static`** (ou *de classe*) existe **uma única vez**, compartilhado por todos os objetos. Não importa quantos objetos sejam criados, nem mesmo se nenhum for criado.

```java-run
public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno("Ada");
        Aluno b = new Aluno("Alan");
        Aluno c = new Aluno("Grace");

        System.out.println(Aluno.total);
    }
}

class Aluno {
    static int total;        // um para a classe toda
    String nome;             // um para cada aluno

    Aluno(String nome) {
        this.nome = nome;
        total++;             // cada aluno novo incrementa o contador comum
    }
}
```

Há três nomes diferentes na memória, mas um único `total`. Ele é acessado com o **nome da classe**: `Aluno.total`.

| | Atributo de instância | Atributo `static` |
| --- | --- | --- |
| Quantos há | Um por objeto | Um por classe |
| Pertence a | Cada objeto | A classe |
| Acessa-se com | `objeto.atributo` | `Classe.atributo` |
| Existe | Quando o objeto é criado | Desde que a classe é carregada |

## Um uso clássico: identificadores automáticos

Um contador estático serve para dar a cada objeto um número único:

```java-run
public class Main {
    public static void main(String[] args) {
        Pedido a = new Pedido("Teclado");
        Pedido b = new Pedido("Mouse");
        Pedido c = new Pedido("Monitor");

        System.out.println(b.getId() + ": " + b.getArtigo());
        System.out.println(c.getId() + ": " + c.getArtigo());
    }
}

class Pedido {
    private static int proximoId = 1;     // compartilhado

    private int id;                        // próprio de cada pedido
    private String artigo;

    public Pedido(String artigo) {
        this.artigo = artigo;
        this.id = proximoId;
        proximoId++;
    }

    public int getId() {
        return id;
    }

    public String getArtigo() {
        return artigo;
    }
}
```

## Métodos static

Um método **`static`** pertence à classe e é chamado **sem criar nenhum objeto**: `Math.sqrt(9)`, `Integer.parseInt("42")`, `LocalDate.now()`. São os métodos que você escrevia nas primeiras unidades.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Conversor.paraFahrenheit(100));
        System.out.println(Conversor.paraCelsius(32));
    }
}

class Conversor {
    static double paraFahrenheit(double celsius) {
        return celsius * 9 / 5 + 32;
    }

    static double paraCelsius(double fahrenheit) {
        return (fahrenheit - 32) * 5 / 9;
    }
}
```

Faz sentido que um método seja `static` quando seu resultado **depende só dos seus parâmetros**, não do estado de nenhum objeto.

## O que um método static não pode fazer

Um método estático não é executado sobre nenhum objeto, então **não tem `this`** e **não pode usar atributos nem métodos de instância** diretamente:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Aluno.descrever());
    }
}

class Aluno {
    String nome;

    static String descrever() {
        return "Aluno " + nome;     // o nome de quem?
    }
}
```

O erro, `non-static variable nome cannot be referenced from a static context`, é dos mais frequentes no começo. Significa exatamente isso: você está em um método de classe e pede um dado que só existe dentro de um objeto. Ao contrário não há problema: um método de instância pode, sim, usar os membros estáticos.

Por isso `main`, que é `static`, não conseguia chamar seus métodos se eles não fossem também `static`… ou se você não criasse antes um objeto.

## Constantes de classe

A combinação **`static final`** define uma constante compartilhada: ela existe uma vez e nunca muda. Escreve-se em maiúsculas com sublinhados e costuma ser `public`, porque, como não pode ser modificada, não há perigo em mostrá-la.

```java-run
public class Main {
    public static void main(String[] args) {
        Produto p = new Produto("Teclado", 100);

        System.out.println(p.precoComImposto());
        System.out.println(Produto.IMPOSTO);
        System.out.println(Math.PI);
    }
}

class Produto {
    public static final double IMPOSTO = 0.21;

    private String nome;
    private double preco;

    public Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    public double precoComImposto() {
        return preco * (1 + IMPOSTO);
    }
}
```

`Math.PI`, `Integer.MAX_VALUE` ou `Double.MAX_VALUE` são constantes desse tipo.

## Atributos final de instância

`final` sem `static` também é útil: um atributo `final` é próprio de cada objeto, mas **só pode ser atribuído uma vez**, na declaração ou no construtor. É perfeito para dados que identificam o objeto e não devem mudar:

```java
class Pessoa {
    private final String cpf;       // é fixado ao nascer e não muda
    private String endereco;        // este pode mudar

    Pessoa(String cpf) {
        this.cpf = cpf;
    }
}
```

## Classes utilitárias

Uma classe com apenas métodos e constantes estáticos, como `Math` ou `Arrays`, se chama **classe utilitária**. Não faz sentido criar objetos dela, e isso costuma ser impedido com um construtor privado:

```java
class Geometria {
    public static final double PI = 3.14159265;

    private Geometria() { }           // ninguém pode fazer new Geometria()

    public static double areaCirculo(double raio) {
        return PI * raio * raio;
    }
}
```

## Static ou não?

Faça esta pergunta: **o dado ou a operação muda de um objeto para outro?**

- O nome de um aluno → muda → **de instância**.
- O número total de alunos → não é de nenhum aluno → **`static`**.
- `saudar()`, que usa o nome → **de instância**.
- `Aluno.getTotal()` → **`static`**.

> **Atenção:** Java permite escrever `a.total` com um objeto na frente, mas isso engana: parece um dado de `a` e é da classe toda. Escreva sempre `Aluno.total`.

> **Moka:** Se você se pegar colocando `static` em tudo para o compilador parar de reclamar, pare. O que o compilador está dizendo é que falta um objeto.
