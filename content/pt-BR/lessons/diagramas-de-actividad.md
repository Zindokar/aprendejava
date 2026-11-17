O **diagrama de atividades** descreve um **processo** passo a passo: que ações são realizadas, em que ordem, que decisões são tomadas e que tarefas podem ser feitas ao mesmo tempo. Ele se parece com os fluxogramas clássicos, mas tem mais capacidade expressiva. Serve tanto para processos de negócio (como se processa uma matrícula) quanto para algoritmos (o que um método faz).

## Elementos

| Elemento | Representação | Significado |
| --- | --- | --- |
| **Nó inicial** | Círculo preto | Onde o processo começa |
| **Ação** | Retângulo com cantos arredondados | Um passo do processo: *Verificar o CPF* |
| **Fluxo de controle** | Seta | A passagem para a próxima ação |
| **Decisão** | Losango com uma entrada e várias saídas com **guardas** entre colchetes: `[aprovado]`, `[else]` | Escolhe-se um caminho conforme uma condição |
| **Junção de fluxos** (*merge*) | Losango com várias entradas e uma saída | Juntam-se caminhos alternativos |
| **Bifurcação** (*fork*) | Barra grossa com uma entrada e várias saídas | Começam tarefas **em paralelo** |
| **União** (*join*) | Barra grossa com várias entradas e uma saída | Espera-se que **todas** as tarefas paralelas terminem |
| **Nó final de atividade** | Círculo preto dentro de outro | Termina todo o processo |
| **Nó final de fluxo** | Círculo com um X | Termina só esse caminho |
| **Raias** (*swimlanes*) | Colunas com o nome de um responsável | Quem realiza cada ação |

## Um exemplo: sacar dinheiro em um caixa eletrônico

```plantuml
start
:Inserir cartão;
repeat
  :Pedir senha;
repeat while () is ([senha incorreta e tentativas < 3]) not ([senha correta ou tentativas = 3])
if () then ([senha correta])
  :Pedir valor;
  if () then ([com saldo])
    fork
      :Entregar cédulas;
    fork again
      :Atualizar saldo;
    end fork
  else ([sem saldo])
    :Mostrar erro;
  endif
  :Devolver cartão;
  stop
else ([senha incorreta e tentativas = 3])
  :Reter cartão;
  stop
endif
```

As guardas de uma decisão devem ser **mutuamente exclusivas** e cobrir todos os casos (daí o `[else]`).

## Raias: quem faz cada coisa

Nos processos de negócio é importante quem realiza cada passo. As **raias** dividem o diagrama em colunas, uma por responsável:

```plantuml
|Aluno|
start
:Preencher solicitação;
|Secretaria|
:Revisar documentação;
if () then ([completa])
  |Sistema de pagamento|
  :Cobrar taxas;
  stop
else ([falta algo])
  |Secretaria|
  :Pedir o que falta;
  |Aluno|
  :Completar documentação;
  end
endif
```

## Em PlantUML

O diagrama do caixa eletrônico acima foi desenhado a partir deste texto. As guardas ficam entre parênteses em `then`, `else` e `is`/`not`; `fork` abre a bifurcação e `stop`, o nó final:

```text
@startuml
start
:Inserir cartão;
repeat
  :Pedir senha;
repeat while () is ([senha incorreta e tentativas < 3]) not ([senha correta ou tentativas = 3])
if () then ([senha correta])
  :Pedir valor;
  if () then ([com saldo])
    fork
      :Entregar cédulas;
    fork again
      :Atualizar saldo;
    end fork
  else ([sem saldo])
    :Mostrar erro;
  endif
  :Devolver cartão;
  stop
else ([senha incorreta e tentativas = 3])
  :Reter cartão;
  stop
endif
@enduml
```

## Do diagrama ao código

Um diagrama de atividades de um algoritmo se traduz diretamente: as ações em comandos, as decisões em `if`, os ciclos em laços. Este código segue o diagrama do caixa eletrônico (sem a parte paralela):

```java-run
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner("1111 2222 1234 80");
        final int SENHA = 1234;
        double saldo = 100;

        System.out.println("Inserir cartão");
        int tentativas = 0;
        boolean correta = false;
        while (!correta && tentativas < 3) {               // ciclo: pedir a senha de novo
            System.out.println("Pedir senha");
            correta = teclado.nextInt() == SENHA;
            tentativas++;
        }

        if (!correta) {                                    // decisão
            System.out.println("Reter cartão");
            return;                                        // nó final
        }

        System.out.println("Pedir valor");
        double valor = teclado.nextDouble();
        if (valor <= saldo) {
            System.out.println("Entregar cédulas e atualizar saldo");
            saldo -= valor;
        } else {
            System.out.println("Mostrar erro");
        }
        System.out.println("Devolver cartão");             // depois da junção
    }
}
```

> **Atenção:** Um losango de **decisão** tem uma entrada e várias saídas; um de **junção**, várias entradas e uma saída. Uma **barra** de bifurcação não é uma decisão: todos os caminhos que saem dela são executados, ao mesmo tempo.

> **Moka:** Antes de programar um processo complicado, desenhe o seu diagrama de atividades. Se você não consegue desenhá-lo, ainda não o entende o suficiente para programá-lo.
