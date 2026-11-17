O construtor garante que um objeto **nasce** bem. Mas se qualquer um puder escrever `conta.saldo = -5000;` de fora, essa garantia dura muito pouco. O **encapsulamento** consiste em esconder os atributos e permitir que o estado só mude por meio dos métodos da classe, que são os que sabem quais mudanças fazem sentido.

## O problema dos atributos abertos

```java-run
public class Main {
    public static void main(String[] args) {
        Conta c = new Conta("Ada", 100);

        c.saldo = -5000;          // ninguém impede
        System.out.println(c.saldo);
    }
}

class Conta {
    String titular;
    double saldo;

    Conta(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
}
```

A classe não consegue se defender: seu estado é modificado de qualquer parte do programa, sem passar por nenhuma verificação.

## private

O modificador **`private`** faz com que um membro só seja acessível **de dentro da sua própria classe**. Os atributos são declarados quase sempre assim:

```java-run
public class Main {
    public static void main(String[] args) {
        Conta c = new Conta("Ada", 100);
        c.saldo = -5000;
    }
}

class Conta {
    private String titular;
    private double saldo;

    Conta(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }
}
```

Agora não compila: `saldo has private access in Conta`. O erro já não acontece ao executar, mas antes: o compilador protege o objeto.

O contrário de `private` é **`public`**: acessível de qualquer lugar. A regra habitual é **atributos `private`, métodos `public`**.

## Getters: consultar

Se os atributos são privados, é preciso alguma forma de consultá-los. Um **getter** é um método público que devolve o valor de um atributo. Por convenção ele se chama `get` + o nome do atributo (`is` + nome se for `boolean`):

```java-run
public class Main {
    public static void main(String[] args) {
        Conta c = new Conta("Ada", 100);
        System.out.println(c.getTitular() + ": " + c.getSaldo());
    }
}

class Conta {
    private String titular;
    private double saldo;

    public Conta(String titular, double saldo) {
        this.titular = titular;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }

    public double getSaldo() {
        return saldo;
    }
}
```

De fora é possível **ler** o saldo, mas não mudá-lo: não há nenhum método que permita isso.

## Setters: modificar com controle

Um **setter** é um método público que muda um atributo. Ele se chama `set` + nome, recebe o novo valor e não devolve nada. Sua vantagem em relação ao atributo aberto é que ele **pode validar**:

```java-run
public class Main {
    public static void main(String[] args) {
        Produto p = new Produto("Teclado", 30);

        p.setPreco(45);
        System.out.println(p.getPreco());

        p.setPreco(-10);                  // é ignorado
        System.out.println(p.getPreco());
    }
}

class Produto {
    private String nome;
    private double preco;

    public Produto(String nome, double preco) {
        this.nome = nome;
        setPreco(preco);                  // o construtor aproveita a validação
    }

    public double getPreco() {
        return preco;
    }

    public void setPreco(double preco) {
        if (preco >= 0) {
            this.preco = preco;
        }
    }
}
```

A verificação está em **um só lugar**. Seja quem for que mude o preço, passa por ela.

## Nem tudo precisa de getter e setter

Gerar um getter e um setter para cada atributo, sem pensar, é quase o mesmo que deixá-los públicos. Decida atributo por atributo:

- **Só getter**: o dado pode ser consultado, mas não mudado (o CPF de uma pessoa, o titular de uma conta).
- **Nem getter nem setter**: é um detalhe interno que não interessa a ninguém.
- **Métodos com significado** em vez de setter: uma conta não tem `setSaldo`; tem `depositar` e `sacar`.

```java-run
public class Main {
    public static void main(String[] args) {
        Conta c = new Conta("Ada");

        c.depositar(200);
        System.out.println(c.sacar(50));       // true
        System.out.println(c.sacar(500));      // false: não há saldo
        System.out.println(c.getSaldo());
    }
}

class Conta {
    private String titular;
    private double saldo;

    public Conta(String titular) {
        this.titular = titular;
    }

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double quantia) {
        if (quantia > 0) {
            saldo += quantia;
        }
    }

    public boolean sacar(double quantia) {
        if (quantia <= 0 || quantia > saldo) {
            return false;
        }
        saldo -= quantia;
        return true;
    }
}
```

Com esse projeto é **impossível** que o saldo fique negativo. Não depende de quem usa a classe se lembrar de verificar: a classe mantém sozinha sua própria coerência. Essa condição que sempre se cumpre se chama **invariante**.

## Métodos privados

`private` também serve para os métodos. Um método privado é um ajudante interno: outros métodos da classe o usam, mas ele não faz parte do que é oferecido ao exterior.

```java
class Data {
    private int dia, mes, ano;

    public boolean ehValida() {
        return mes >= 1 && mes <= 12 && dia >= 1 && dia <= diasDoMes();
    }

    private int diasDoMes() {         // detalhe interno
        // ...
        return 31;
    }
}
```

## Interface e implementação

O que é público em uma classe é sua **interface**: o que ela promete a quem a usa. O que é privado é sua **implementação**: como ela consegue isso. A grande vantagem de separá-las é que a implementação **pode ser mudada** sem quebrar o resto do programa. Se amanhã `Conta` guardar o saldo em centavos (um `long`) em vez de em reais, basta adaptar `getSaldo`, `depositar` e `sacar`; o código que usa a classe nem fica sabendo.

| Modificador | Quem pode acessar |
| --- | --- |
| `private` | Só a própria classe |
| *(nenhum)* | As classes do mesmo pacote |
| `public` | Qualquer classe |

(Há um quarto, `protected`, que você vai ver com a herança.)

> **Atenção:** `private` protege no nível da **classe**, não do objeto: um método de `Conta` pode ler os atributos privados de **outra** `Conta` que receba como parâmetro. É o que permite escrever `transferir(Conta destino, double quantia)`.

> **Moka:** Pergunte-se sempre o que aconteceria se um atributo fosse público e alguém colocasse nele o pior valor possível. Se a resposta for «o objeto deixaria de fazer sentido», esse atributo é `private`.
