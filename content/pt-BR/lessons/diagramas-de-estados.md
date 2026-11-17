Há objetos cujo comportamento depende de **em que situação eles estão**. Um pedido pendente pode ser pago; um enviado, não. Uma partida em pausa não responde aos disparos. Um documento em revisão não pode ser publicado. O **diagrama de estados** (ou **máquina de estados**) descreve esses objetos: os estados por que passam, os **eventos** que os fazem mudar e as condições para cada mudança.

## Elementos

| Elemento | Representação | Significado |
| --- | --- | --- |
| **Estado** | Retângulo com cantos arredondados e o seu nome | Uma situação em que o objeto permanece por um tempo e responde de uma forma específica |
| **Estado inicial** | Círculo preto | Onde a vida do objeto começa |
| **Estado final** | Círculo preto dentro de outro | O objeto termina o seu ciclo de vida |
| **Transição** | Seta de um estado para outro com o rótulo `evento [guarda] / ação` | A mudança de estado |

O rótulo de uma transição tem três partes, todas opcionais:

- **Evento**: o que acontece e provoca a mudança: `pagar`, `enviar`, `prazo vencido`.
- **Guarda**: uma condição entre colchetes que deve ser cumprida: `[valor > 0]`.
- **Ação**: o que se faz ao mudar de estado, depois de uma barra: `/ enviarEmail()`.

## Um exemplo: o ciclo de vida de um pedido

```plantuml
[*] --> Pendente
Pendente --> Pago : pagar [valor correto] / emitirNota()
Pendente --> Cancelado : cancelar
Pago --> Enviado : enviar / avisarCliente()
Pago --> Cancelado : cancelar / devolverDinheiro()
Enviado --> Entregue : entregar
Entregue --> [*]
Cancelado --> [*]
```

O que o diagrama **não** mostra é tão importante quanto o que mostra: não há nenhuma seta de *Entregue* para *Cancelado*, então um pedido entregue **não pode ser cancelado**. Qualquer evento que não tenha transição a partir do estado atual não é permitido.

## Ações dentro dos estados

Um estado pode ter as suas próprias atividades:

```plantuml
state Enviado
Enviado : entry / gerarRastreio
Enviado : do / atualizarPosicao
Enviado : exit / encerrarRastreio
note right of Enviado
  **entry**: ao entrar no estado
  **do**: enquanto se está nele
  **exit**: ao sair
end note
```

## Estados compostos

Um estado pode conter outros **subestados**. Por exemplo, *Enviado* pode ser dividido em *No centro de distribuição*, *Saiu para entrega* e *No ponto de retirada*, e a transição *cancelar* que sai do estado composto se aplica a partir de qualquer um dos seus subestados. Assim se simplificam diagramas que, de outra forma, teriam muitas setas repetidas.

## Em PlantUML

O diagrama do pedido acima foi desenhado a partir deste texto. `[*]` é o estado inicial (e o final, se estiver à direita da seta), e o rótulo vem depois dos dois-pontos:

```text
@startuml
[*] --> Pendente
Pendente --> Pago : pagar [valor correto] / emitirNota()
Pendente --> Cancelado : cancelar
Pago --> Enviado : enviar / avisarCliente()
Pago --> Cancelado : cancelar / devolverDinheiro()
Enviado --> Entregue : entregar
Entregue --> [*]
Cancelado --> [*]
@enduml
```

## Do diagrama ao código

A forma mais direta de implementar uma máquina de estados é:

1. Um **`enum`** com os estados.
2. Um **atributo** com o estado atual, inicializado com o estado inicial.
3. Um **método por evento** que verifica se a transição é válida a partir do estado atual, executa a ação e muda de estado. Se ela não for válida, é rejeitada (com uma exceção ou devolvendo `false`).

```java-run
public class Main {
    public static void main(String[] args) {
        Pedido p = new Pedido();
        System.out.println(p.getEstado());
        p.pagar();
        p.enviar();
        p.entregar();
        System.out.println(p.getEstado());

        try {
            p.cancelar();                     // não há transição a partir de ENTREGUE
        } catch (IllegalStateException e) {
            System.out.println("Rejeitado: " + e.getMessage());
        }
    }
}

enum EstadoPedido { PENDENTE, PAGO, ENVIADO, ENTREGUE, CANCELADO }

class Pedido {
    private EstadoPedido estado = EstadoPedido.PENDENTE;    // estado inicial

    EstadoPedido getEstado() {
        return estado;
    }

    void pagar() {
        exigir(EstadoPedido.PENDENTE, "pagar");
        System.out.println("  emitirNota()");
        estado = EstadoPedido.PAGO;
    }

    void enviar() {
        exigir(EstadoPedido.PAGO, "enviar");
        System.out.println("  avisarCliente()");
        estado = EstadoPedido.ENVIADO;
    }

    void entregar() {
        exigir(EstadoPedido.ENVIADO, "entregar");
        estado = EstadoPedido.ENTREGUE;
    }

    void cancelar() {
        switch (estado) {
            case PENDENTE -> estado = EstadoPedido.CANCELADO;
            case PAGO -> {
                System.out.println("  devolverDinheiro()");
                estado = EstadoPedido.CANCELADO;
            }
            default -> throw new IllegalStateException("não é possível cancelar um pedido " + estado);
        }
    }

    private void exigir(EstadoPedido necessario, String evento) {
        if (estado != necessario) {
            throw new IllegalStateException("não é possível " + evento + " um pedido " + estado);
        }
    }
}
```

Quando há muitos estados com comportamentos muito diferentes, usa-se o **padrão State**: uma classe por estado, todas implementando a mesma interface, em vez de um `switch` em cada método (é a refatoração «substituir condicional por polimorfismo» da UT4).

> **Atenção:** Não confunda os diagramas de estados com os de atividades. No de atividades, cada caixa é algo que **se faz** (uma ação); no de estados, cada caixa é uma situação em que **se está**, esperando um evento.

> **Moka:** Muitos erros dos programas reais são transições que ninguém desenhou: cancelar algo já entregue, pagar duas vezes. Um diagrama de estados os torna visíveis antes de programar.
