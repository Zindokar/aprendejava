As exceções padrão cobrem os casos gerais, mas em uma aplicação real aparecem erros **do próprio domínio**: um aluno que já está matriculado, um produto sem estoque, um CPF com o dígito verificador errado. Criar suas próprias classes de exceção permite nomear esses problemas com precisão e tratá-los separadamente.

## Criar uma exceção

Uma exceção própria é simplesmente uma classe que **herda** de `Exception` (se você quiser que ela seja checked) ou de `RuntimeException` (se quiser que seja unchecked). O mínimo é um construtor que receba a mensagem e a passe para a superclasse:

```java-run
public class Main {
    public static void main(String[] args) {
        Conta c = new Conta(100);
        try {
            c.sacar(30);
            System.out.println("Restam " + c.getSaldo());
            c.sacar(500);
            System.out.println("Restam " + c.getSaldo());
        } catch (SaldoInsuficienteException e) {
            System.out.println("Erro: " + e.getMessage());
        }
    }
}

class SaldoInsuficienteException extends Exception {
    public SaldoInsuficienteException(String mensagem) {
        super(mensagem);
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

    public void sacar(double quantia) throws SaldoInsuficienteException {
        if (quantia > saldo) {
            throw new SaldoInsuficienteException("Faltam " + (quantia - saldo) + " reais");
        }
        saldo -= quantia;
    }
}
```

Por convenção, o nome termina em **`Exception`**. `getMessage()` funciona sem escrever mais nada porque é herdado: `super(mensagem)` entrega o texto a `Exception`, que o guarda.

## Checked ou unchecked

A decisão é a mesma que a hierarquia explica:

- **Herde de `Exception`** (checked) se for uma situação **esperável** que quem chama deve levar em conta: saldo insuficiente, usuário não encontrado, vaga já ocupada. O compilador vai obrigar a tratá-la.
- **Herde de `RuntimeException`** (unchecked) se ela indicar um **uso incorreto** do código, um erro de programação: chamar um método com um argumento que nunca deveria chegar.

```java
class SaldoInsuficienteException extends Exception { ... }          // checked
class CodigoProdutoInvalidoException extends RuntimeException { ... }  // unchecked
```

Hoje muitos projetos preferem exceções unchecked para quase tudo, porque as checked obrigam a escrever `throws` em cadeia pelo programa inteiro. As duas opções são defensáveis; o importante é ser coerente.

## Acrescentar informação

Uma exceção é uma classe como qualquer outra: pode ter **atributos** com dados sobre o problema, para que quem a capture não precise analisar o texto da mensagem:

```java-run
public class Main {
    public static void main(String[] args) {
        Deposito d = new Deposito();
        try {
            d.reservar("teclado", 8);
        } catch (SemEstoqueException e) {
            System.out.println(e.getMessage());
            System.out.println("Pedido: " + e.getPedidas() + ", disponível: " + e.getDisponiveis());
            System.out.println("Faltam: " + e.getFaltam());
        }
    }
}

class SemEstoqueException extends Exception {
    private final int pedidas;
    private final int disponiveis;

    public SemEstoqueException(String produto, int pedidas, int disponiveis) {
        super("Não há " + produto + " suficiente");
        this.pedidas = pedidas;
        this.disponiveis = disponiveis;
    }

    public int getPedidas() {
        return pedidas;
    }

    public int getDisponiveis() {
        return disponiveis;
    }

    public int getFaltam() {
        return pedidas - disponiveis;
    }
}

class Deposito {
    private int teclados = 5;

    public void reservar(String produto, int unidades) throws SemEstoqueException {
        if (unidades > teclados) {
            throw new SemEstoqueException(produto, unidades, teclados);
        }
        teclados -= unidades;
    }
}
```

Com `getFaltam()`, o programa pode, por exemplo, oferecer reservar só as que há, sem precisar picotar a mensagem.

## Hierarquias de exceções próprias

Assim como as de Java, suas exceções podem ser organizadas em uma hierarquia. Assim é possível capturar todas as da sua aplicação de uma vez, ou cada uma separadamente:

```java-run
public class Main {
    public static void main(String[] args) {
        Matricula m = new Matricula();
        String[][] pedidos = { { "Ada", "DAM" }, { "Ada", "DAM" }, { "Alan", "ASIR" } };

        for (String[] p : pedidos) {
            try {
                m.matricular(p[0], p[1]);
                System.out.println(p[0] + " matriculada em " + p[1]);
            } catch (JaMatriculadoException e) {
                System.out.println("Repetida: " + e.getMessage());
            } catch (MatriculaException e) {               // qualquer outra da família
                System.out.println("Recusada: " + e.getMessage());
            }
        }
    }
}

class MatriculaException extends Exception {
    public MatriculaException(String mensagem) {
        super(mensagem);
    }
}

class JaMatriculadoException extends MatriculaException {
    public JaMatriculadoException(String aluno) {
        super(aluno + " já está matriculado");
    }
}

class CursoInexistenteException extends MatriculaException {
    public CursoInexistenteException(String curso) {
        super("O curso " + curso + " não existe");
    }
}

class Matricula {
    private String ultimo = "";

    public void matricular(String aluno, String curso) throws MatriculaException {
        if (!curso.equals("DAM") && !curso.equals("DAW")) {
            throw new CursoInexistenteException(curso);
        }
        if (aluno.equals(ultimo)) {
            throw new JaMatriculadoException(aluno);
        }
        ultimo = aluno;
    }
}
```

O método declara `throws MatriculaException`, e isso cobre todas as subclasses.

## Encadear exceções

Às vezes você captura uma exceção técnica e quer lançar outra mais significativa para sua aplicação, sem perder a original. Todas as exceções têm um construtor que recebe a **causa**:

```java
try {
    int idade = Integer.parseInt(texto);
} catch (NumberFormatException e) {
    throw new DadoInvalidoException("A idade deve ser um número", e);   // e é a causa
}
```

Para isso, sua classe precisa de um segundo construtor:

```java
public DadoInvalidoException(String mensagem, Throwable causa) {
    super(mensagem, causa);
}
```

O rastreamento vai mostrar as duas, com `Caused by:`, e `getCause()` permite recuperar a original.

> **Atenção:** Não crie uma exceção nova para cada `if`. Se `IllegalArgumentException` descreve bem o problema, use-a. Uma exceção própria se justifica quando alguém vai querer capturá-la **separadamente**.

> **Moka:** Um bom nome de exceção conta o problema antes de você ler a mensagem. `SaldoInsuficienteException` diz mais em uma palavra que `Exception("erro")` em uma frase.
