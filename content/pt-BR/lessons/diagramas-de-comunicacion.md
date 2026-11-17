O **diagrama de comunicação** (na UML 1 ele se chamava **de colaboração**) mostra a mesma informação que um diagrama de sequência, as mensagens que os objetos trocam, mas organizada de outra maneira: em vez de ordenar as mensagens no tempo, de cima para baixo, ele destaca **quais objetos estão conectados** com quais. A ordem das mensagens é indicada com **números**.

## Elementos

```plantuml
left to right direction
rectangle ":Caixa" as Caixa
rectangle ":Banco" as Banco
rectangle ":Conta" as Conta
Caixa -- Banco : "1: validarSenha(senha) →\n2: sacar(c, 50) →"
Banco -- Conta : "2.1: getSaldo() →\n2.2: debitar(50) →"
```

| Elemento | Representação | Significado |
| --- | --- | --- |
| **Objeto** | Retângulo com `nome:Classe` | Um participante, como no diagrama de sequência |
| **Ligação** | Linha entre dois objetos | Os objetos se conhecem e podem trocar mensagens (corresponde a uma associação do diagrama de classes, ou a um parâmetro) |
| **Mensagem** | Seta curta junto da ligação, com um **número de sequência** e o nome do método | Uma chamada, na ordem que o número marca |

## A numeração

Os números indicam a ordem e o **aninhamento** das mensagens:

- `1`, `2`, `3`… são as mensagens de primeiro nível, em ordem.
- `2.1`, `2.2` são as mensagens enviadas **enquanto a mensagem `2` é executada**: as chamadas que o método chamado em `2` faz.
- `2.1.1` seria uma chamada feita dentro da `2.1`, e assim por diante.

Esse sistema de **numeração decimal** permite reconstruir a ordem exata: `1`, `2`, `2.1`, `2.2`, `3`. Atenção: não é uma ordem numérica normal, e sim por níveis: `2.10` vem **depois** de `2.9`, não entre `2.1` e `2.2`.

Também é possível indicar:

- **Condições**: `[saldo >= 50] 2.2: debitar(50)`, a mensagem só é enviada se a condição for cumprida.
- **Iteração**: `*[i = 1..n] 3: imprimirLinha(i)`, a mensagem se repete.

## Sequência em comparação com comunicação

Os dois diagramas são **equivalentes**: contêm a mesma informação e as ferramentas conseguem converter um no outro. Cada um destaca algo diferente:

| | Sequência | Comunicação |
| --- | --- | --- |
| Destaca | A **ordem temporal** | A **estrutura**: quem está conectado com quem |
| Ordem das mensagens | Posição vertical | Números de sequência |
| Fácil de ver | A sequência completa, os laços e as alternativas | Que objetos colaboram e com quantos cada um se relaciona |
| Com muitas mensagens | Continua legível (cresce para baixo) | Fica cheio de setas e números |
| Fragmentos `alt`, `loop` | Sim | Não (só condições e iteração nas mensagens) |

Por isso o de sequência é muito mais usado. O de comunicação é útil para verificar o projeto: se um objeto aparece conectado com todos os outros, provavelmente tem responsabilidades demais. E cada ligação deve corresponder a um relacionamento do diagrama de classes: se dois objetos trocam mensagens, um deles precisa conseguir chegar ao outro.

## Do diagrama ao código

O diagrama anterior corresponde a este código, com os números de sequência como comentários:

```java-run
public class Main {
    public static void main(String[] args) {
        Caixa caixa = new Caixa(new Banco(new Conta(120)));
        caixa.atender(1234, 50);
    }
}

class Caixa {
    private final Banco banco;          // ligação Caixa ── Banco

    Caixa(Banco banco) { this.banco = banco; }

    void atender(int senha, double quantia) {
        System.out.println("1: validarSenha");
        if (banco.validarSenha(senha)) {              // 1
            System.out.println("2: sacar");
            banco.sacar(quantia);                     // 2
        }
    }
}

class Banco {
    private final Conta conta;          // ligação Banco ── Conta

    Banco(Conta conta) { this.conta = conta; }

    boolean validarSenha(int senha) { return senha == 1234; }

    void sacar(double quantia) {
        System.out.println("  2.1: getSaldo");
        if (conta.getSaldo() >= quantia) {            // 2.1
            System.out.println("  2.2: debitar");
            conta.debitar(quantia);                   // 2.2
        }
    }
}

class Conta {
    private double saldo;

    Conta(double saldo) { this.saldo = saldo; }

    double getSaldo() { return saldo; }

    void debitar(double quantia) { saldo -= quantia; }
}
```

Repare que as mensagens `2.1` e `2.2` são enviadas pelo método `sacar`, que é o executado em consequência da mensagem `2`.

> **Atenção:** Ao ordenar os números de sequência, eles não são comparados como decimais: `1.10` vem depois de `1.9`. Compara-se nível a nível, como as seções de um documento (1.9, 1.10, 1.11).

> **Moka:** Desenhe um diagrama de comunicação quando a pergunta for «quem fala com quem?»; um de sequência quando for «o que acontece primeiro?».
