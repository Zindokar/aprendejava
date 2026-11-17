Até agora quem lançava as exceções era o Java: ao dividir por zero, ao sair de um array. Mas seus próprios métodos também podem detectar situações impossíveis e **avisar** lançando uma exceção. É a forma correta de dizer «com estes dados não consigo fazer meu trabalho».

## O problema dos valores especiais

O que este método deveria fazer se pedirem para sacar mais dinheiro do que há?

```java
public void sacar(double quantia) {
    if (quantia > saldo) {
        // o que eu faço aqui?
    }
    saldo -= quantia;
}
```

Opções que você usou até agora: não fazer nada (e ninguém ficar sabendo), imprimir uma mensagem (mas o método não deveria decidir como o usuário é informado), ou devolver `false` (e confiar que quem chama vai verificar). Nenhuma é boa para um erro de verdade. Uma exceção, por outro lado, **não pode ser ignorada sem querer**: se ninguém a tratar, o programa para e aponta o lugar.

## throw

A instrução **`throw`** lança uma exceção. Cria-se o objeto com `new`, normalmente com uma mensagem, e ele é lançado:

```java-run
public class Main {
    public static void main(String[] args) {
        Conta c = new Conta(100);
        c.sacar(30);
        System.out.println("Saldo: " + c.getSaldo());

        c.sacar(500);
        System.out.println("Esta linha não é executada");
    }
}

class Conta {
    private double saldo;

    public Conta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }

    public void sacar(double quantia) {
        if (quantia <= 0) {
            throw new IllegalArgumentException("A quantia deve ser positiva");
        }
        if (quantia > saldo) {
            throw new IllegalStateException("Saldo insuficiente: há " + saldo);
        }
        saldo -= quantia;
    }
}
```

`throw` funciona como um `return` de emergência: o método termina naquele ponto e a exceção sobe para quem o chamou, que pode capturá-la:

```java-run
public class Main {
    public static void main(String[] args) {
        Conta c = new Conta(100);
        double[] tentativas = { 30, -5, 500, 70 };

        for (double quantia : tentativas) {
            try {
                c.sacar(quantia);
                System.out.println("Sacados " + quantia + ", restam " + c.getSaldo());
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println("Não foi possível: " + e.getMessage());
            }
        }
    }
}

class Conta {
    private double saldo;

    public Conta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }

    public void sacar(double quantia) {
        if (quantia <= 0) {
            throw new IllegalArgumentException("a quantia deve ser positiva");
        }
        if (quantia > saldo) {
            throw new IllegalStateException("saldo insuficiente");
        }
        saldo -= quantia;
    }
}
```

Repare na divisão de papéis: `Conta` **detecta** o problema e o comunica; o `main` **decide** o que fazer com ele. Cada um faz o que lhe cabe.

## Exceções padrão para lançar

Não é preciso inventar classes novas para os casos típicos. Java traz exceções unchecked pensadas para você lançar:

| Exceção | Quando lançá-la |
| --- | --- |
| `IllegalArgumentException` | Um parâmetro tem um valor inválido (idade negativa, mês 13) |
| `IllegalStateException` | O objeto não está em um estado em que se possa fazer isso (sacar de uma conta encerrada) |
| `NullPointerException` | Um parâmetro é `null` e não deveria ser (`Objects.requireNonNull` faz isso por você) |
| `UnsupportedOperationException` | A operação não está disponível nesta classe |

## Validar no construtor

Na UT6 o construtor corrigia os dados impossíveis (um preço negativo passava a 0). Com exceções há uma alternativa melhor: **recusar-se a criar o objeto**.

```java-run
public class Main {
    public static void main(String[] args) {
        Data boa = new Data(15, 3);
        System.out.println("Criada: " + boa);

        Data ruim = new Data(31, 13);
        System.out.println("Criada: " + ruim);
    }
}

class Data {
    private int dia;
    private int mes;

    public Data(int dia, int mes) {
        if (mes < 1 || mes > 12) {
            throw new IllegalArgumentException("Mês inválido: " + mes);
        }
        if (dia < 1 || dia > 31) {
            throw new IllegalArgumentException("Dia inválido: " + dia);
        }
        this.dia = dia;
        this.mes = mes;
    }

    @Override
    public String toString() {
        return dia + "/" + mes;
    }
}
```

Se o construtor lançar uma exceção, o objeto **não chega a existir**. Assim é impossível ter uma data do mês 13 circulando pelo programa.

## throws

Quando um método pode lançar uma exceção **checked** e não a captura, ele deve **declarar** isso no seu cabeçalho com **`throws`**. É a segunda opção que você tinha diante de uma checked: em vez de tratá-la, passá-la para quem chama você.

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            contagemRegressiva(3);
        } catch (InterruptedException e) {
            System.out.println("Contagem regressiva interrompida");
        }
    }

    static void contagemRegressiva(int de) throws InterruptedException {
        for (int i = de; i > 0; i--) {
            System.out.println(i);
            Thread.sleep(200);          // pode lançar InterruptedException
        }
        System.out.println("Decolar!");
    }
}
```

`contagemRegressiva` não sabe o que fazer se for interrompida, então declara isso com `throws InterruptedException` e deixa a decisão para `main`. Agora é `main` que é obrigado a capturá-la (ou a declará-la também).

Não confunda as duas palavras:

| | `throw` | `throws` |
| --- | --- | --- |
| O que é | Uma **instrução** | Parte do **cabeçalho** de um método |
| O que faz | Lança uma exceção, agora | Avisa que o método pode lançá-la |
| Vem seguida de | Um objeto: `throw new X(...)` | Um ou vários tipos: `throws X, Y` |

As exceções unchecked também podem ser colocadas em `throws` para documentá-las, mas não é obrigatório.

## Capturar ou propagar

Diante de uma exceção checked, a pergunta é: **eu sei resolver isso aqui?**

- Se sim (pedir outro dado, usar um valor padrão, tentar de novo), **capture-a**.
- Se não, **propague-a** com `throws` até um nível que saiba o que fazer, normalmente perto da interface com o usuário.

O que você não deve fazer é capturá-la só para o compilador ficar quieto.

> **Atenção:** `throw` precisa de um objeto: `throw new IllegalArgumentException(...)`. Escrever `throw IllegalArgumentException;`, sem `new`, não compila.

> **Moka:** Lance cedo, capture tarde. Detecte o problema assim que ele aparecer, e trate-o onde você realmente souber o que fazer.
