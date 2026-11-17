Um caso de uso diz o que o sistema faz; o **diagrama de sequência** mostra **como** ele faz: que objetos participam e que mensagens são enviadas, em ordem, do começo ao fim. É o diagrama de comportamento mais usado no projeto, porque se traduz quase diretamente nas chamadas entre métodos.

## Elementos

```plantuml
participant ":Caixa" as Caixa
participant ":Banco" as Banco
participant ":Conta" as Conta
Caixa -> Banco : validarSenha(senha)
Banco --> Caixa : true
Caixa -> Banco : sacar(c, 50)
Banco -> Conta : getSaldo()
Conta --> Banco : 120
Banco -> Conta : debitar(50)
Banco --> Caixa : ok
```

| Elemento | Representação | Significado |
| --- | --- | --- |
| **Participante** | Retângulo em cima com `nome:Classe` (ou `:Classe` se o nome não importa) | Um objeto (ou um ator) que participa |
| **Linha de vida** | Linha tracejada vertical abaixo do participante | O tempo de vida do objeto durante a interação |
| **Mensagem** | Seta contínua com o nome do método e os seus argumentos | Uma chamada a um método do objeto de destino |
| **Resposta** | Seta tracejada de volta | O valor devolvido (pode ser omitido se não acrescentar nada) |
| **Ativação** | Retângulo estreito sobre a linha de vida | O período em que o objeto está executando um método |

**O tempo avança para baixo**: as mensagens são lidas de cima para baixo na ordem em que acontecem.

## Tipos de mensagem

| Tipo | Seta | Significado |
| --- | --- | --- |
| **Síncrona** | Contínua, ponta cheia | O emissor **espera** a resposta: uma chamada normal a um método |
| **Assíncrona** | Contínua, ponta aberta | O emissor **não espera**: continua trabalhando (uma mensagem para uma fila, uma thread) |
| **Resposta** | Tracejada | A volta de uma mensagem síncrona |
| **Criação** | Tracejada em direção ao retângulo do novo objeto, com «create» | `new`: o participante aparece mais abaixo, ao ser criado |
| **Destruição** | Um X no final da linha de vida | O objeto deixa de existir |
| **Mensagem para si mesmo** | Seta que sai e volta para a mesma linha de vida | O objeto chama um dos seus próprios métodos |

## Fragmentos combinados

Para representar decisões e laços, uma área do diagrama é envolvida em uma **moldura** com um operador:

| Operador | Significado | Em Java |
| --- | --- | --- |
| `alt` | Alternativas, cada uma com a sua condição entre colchetes | `if / else` |
| `opt` | Opcional: só se a condição for cumprida | `if` sem `else` |
| `loop` | Repete-se enquanto a condição for cumprida | `for`, `while` |
| `par` | Fragmentos que acontecem em paralelo | Threads |
| `ref` | Referência a outro diagrama de sequência | Chamada a um processo descrito à parte |

```plantuml
participant ":Caixa" as Caixa
participant ":Banco" as Banco
alt saldo suficiente
  Caixa -> Banco : entregarCedulas(50)
else else
  Caixa -> Caixa : mostrarErro("sem saldo")
end
```

## Em PlantUML

```plantuml codigo
@startuml
actor Cliente
participant ":Caixa" as Caixa
participant ":Banco" as Banco
Cliente -> Caixa : inserirCartao()
Caixa -> Banco : validarSenha(senha)
Banco --> Caixa : true
loop para cada cédula
    Caixa -> Caixa : dispensar()
end
@enduml
```

## Do diagrama ao código

Cada mensagem síncrona que **sai** da linha de vida de um objeto, dentro de uma ativação, é uma chamada feita pelo método que está sendo executado. O diagrama do começo corresponde a este código:

```java-run
public class Main {
    public static void main(String[] args) {
        Conta conta = new Conta(120);
        Banco banco = new Banco();
        Caixa caixa = new Caixa(banco);
        caixa.operar(1234, conta, 50);
    }
}

class Caixa {
    private final Banco banco;

    Caixa(Banco banco) {
        this.banco = banco;
    }

    void operar(int senha, Conta conta, double quantia) {
        System.out.println("Caixa -> Banco: validarSenha");
        if (banco.validarSenha(senha)) {
            System.out.println("Caixa -> Banco: sacar");
            String r = banco.sacar(conta, quantia);
            System.out.println("Caixa recebe: " + r);
        }
    }
}

class Banco {
    boolean validarSenha(int senha) {
        return senha == 1234;
    }

    String sacar(Conta conta, double quantia) {
        System.out.println("  Banco -> Conta: getSaldo");
        if (conta.getSaldo() >= quantia) {
            System.out.println("  Banco -> Conta: debitar");
            conta.debitar(quantia);
            return "ok";
        }
        return "sem saldo";
    }
}

class Conta {
    private double saldo;

    Conta(double saldo) {
        this.saldo = saldo;
    }

    double getSaldo() {
        return saldo;
    }

    void debitar(double quantia) {
        saldo -= quantia;
    }
}
```

As mensagens do diagrama viram chamadas a métodos, as respostas viram valores devolvidos, e o fragmento `alt` vira um `if`.

> **Atenção:** Um diagrama de sequência descreve **um cenário concreto** (normalmente, o fluxo principal de um caso de uso), não todos os caminhos possíveis. Se você tentar colocar todas as alternativas, ele fica ilegível: desenhe outro diagrama para cada cenário importante.

> **Moka:** Se para acompanhar um diagrama de sequência você precisa pular de um lado para o outro da folha sem parar, o projeto distribui mal as responsabilidades: provavelmente um objeto está fazendo o trabalho de outros.
