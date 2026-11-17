Muitos objetos ocupam **recursos** do sistema que precisam ser devolvidos ao terminar: um arquivo aberto, uma conexão com um banco de dados, um `Scanner` sobre um fluxo de dados. Se não forem fechados, o programa vai acumulando esses recursos até o sistema ficar sem eles. Fechar direito, mesmo quando algo falha, é mais difícil do que parece, e para isso existe o **try-with-resources**.

## O problema de fechar

Um recurso é aberto, usado e fechado com `close()`. O ingênuo seria isto:

```java
Recurso r = new Recurso();
r.usar();         // se isto lançar uma exceção...
r.close();        // ...isto nunca é executado
```

Se `usar()` falhar, `close()` não chega a ser executado e o recurso fica aberto. A solução clássica era `finally`:

```java
Recurso r = null;
try {
    r = new Recurso();
    r.usar();
} finally {
    if (r != null) {
        r.close();
    }
}
```

Funciona, mas é longo, fácil de escrever errado e se complica muito quando há dois ou três recursos.

## try-with-resources

Desde o Java 7, os recursos são declarados **entre parênteses** logo depois de `try`. Java os fecha **automaticamente** ao sair do bloco, haja exceção ou não:

```java-run
public class Main {
    public static void main(String[] args) {
        try (Conexao c = new Conexao("servidor-1")) {
            c.enviar("Olá");
            c.enviar("Tchau");
        }
        System.out.println("Fim do programa");
    }
}

class Conexao implements AutoCloseable {
    private String nome;

    Conexao(String nome) {
        this.nome = nome;
        System.out.println("Abrindo " + nome);
    }

    void enviar(String mensagem) {
        System.out.println("  " + nome + " <- " + mensagem);
    }

    @Override
    public void close() {
        System.out.println("Fechando " + nome);
    }
}
```

Não há nenhuma chamada a `close()` no `main` e, mesmo assim, ele é executado. O recurso só existe dentro do bloco: fora dele, a variável `c` já não pode ser usada.

## AutoCloseable

Para poder ser usada em um try-with-resources, a classe deve implementar a interface **`AutoCloseable`** (ou sua subinterface `Closeable`), que tem um único método: `close()`. Todos os recursos da biblioteca de Java a implementam: `Scanner`, os leitores e escritores de arquivos, as conexões JDBC…

## Fecha mesmo que haja exceção

A grande vantagem: se algo falhar dentro do bloco, o recurso **é fechado antes** que a exceção chegue ao `catch`:

```java-run
public class Main {
    public static void main(String[] args) {
        try (Conexao c = new Conexao("servidor-2")) {
            c.enviar("Primeira mensagem");
            c.enviar(null);                   // provoca uma exceção
            c.enviar("Nunca chega");
        } catch (IllegalArgumentException e) {
            System.out.println("Erro: " + e.getMessage());
        }
    }
}

class Conexao implements AutoCloseable {
    private String nome;

    Conexao(String nome) {
        this.nome = nome;
        System.out.println("Abrindo " + nome);
    }

    void enviar(String mensagem) {
        if (mensagem == null) {
            throw new IllegalArgumentException("mensagem vazia");
        }
        System.out.println("  " + nome + " <- " + mensagem);
    }

    @Override
    public void close() {
        System.out.println("Fechando " + nome);
    }
}
```

Observe a ordem da saída: primeiro `Fechando`, depois `Erro`. Quando o `catch` é executado, o recurso já está fechado.

## Vários recursos

É possível declarar vários, separados por `;`. Eles são fechados **em ordem inversa** à da abertura: o último a ser aberto é o primeiro a ser fechado, porque pode depender dos anteriores.

```java-run
public class Main {
    public static void main(String[] args) {
        try (Conexao a = new Conexao("banco de dados");
             Conexao b = new Conexao("registro")) {
            a.enviar("consulta");
            b.enviar("consulta feita");
        }
    }
}

class Conexao implements AutoCloseable {
    private String nome;

    Conexao(String nome) {
        this.nome = nome;
        System.out.println("Abrindo " + nome);
    }

    void enviar(String mensagem) {
        System.out.println("  " + nome + " <- " + mensagem);
    }

    @Override
    public void close() {
        System.out.println("Fechando " + nome);
    }
}
```

## Com um Scanner

`Scanner` é um recurso. Aqui ele lê de um texto em vez do teclado, e o try-with-resources o fecha ao terminar:

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String dados = "Ada 9\nAlan 7\nGrace 10";
        int soma = 0;

        try (Scanner sc = new Scanner(dados)) {
            while (sc.hasNext()) {
                String nome = sc.next();
                int nota = sc.nextInt();
                System.out.println(nome + ": " + nota);
                soma += nota;
            }
        }
        System.out.println("Total: " + soma);
    }
}
```

É exatamente o esquema que você vai usar na unidade de arquivos, trocando o texto por um arquivo do disco.

> **Atenção:** Não feche um `Scanner` que lê de `System.in` se depois você for ler do teclado de novo: ao fechá-lo, a entrada padrão também é fechada, e ela não pode ser reaberta. Os `Scanner` sobre arquivos ou textos, por outro lado, feche-os sempre.

## Quando usar

**Sempre** que você trabalhar com algo que tenha um método `close()`. É mais curto, mais claro e mais seguro que `finally`. Se `close()` lançar uma exceção checked (como acontece com os arquivos, que lançam `IOException`), será preciso capturá-la ou declará-la como qualquer outra.

| | `try-finally` | `try-with-resources` |
| --- | --- | --- |
| Fechar | À mão no `finally` | Automático |
| Com vários recursos | Muito complicado | Separados por `;` |
| Se fechar também falhar | A exceção original se perde | A original é conservada |
| Requisito | Nenhum | O recurso implementa `AutoCloseable` |

> **Moka:** Abra o mais tarde possível, feche o mais cedo possível. E, se puder, deixe que o Java feche.
