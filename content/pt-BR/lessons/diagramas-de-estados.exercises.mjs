import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'estados-1',
    type: 'code',
    title: 'Uma máquina de estados',
    prompt:
      'Implemente a máquina de estados de um **player de música** segundo este diagrama:\n\n```plantuml\n@startuml\n[*] --> Parado\nParado --> Tocando : play\nTocando --> Pausado : pause\nPausado --> Tocando : play\nTocando --> Parado : stop\nPausado --> Parado : stop\n@enduml\n```\n\nComplete o `enum Estado` e o método `processar(String evento)`: se a transição existir, muda de estado e devolve `true`; se não, não muda nada e devolve `false`. O `main` processa os eventos da entrada e mostra o resultado de cada um.\n\nPara a entrada `play pause stop pause play`:\n\n```text\nplay: PARADO -> TOCANDO\npause: TOCANDO -> PAUSADO\nstop: PAUSADO -> PARADO\npause: não permitido em PARADO\nplay: PARADO -> TOCANDO\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Player p = new Player();
        while (teclado.hasNext()) {
            String evento = teclado.next();
            Estado antes = p.getEstado();
            if (p.processar(evento)) {
                System.out.println(evento + ": " + antes + " -> " + p.getEstado());
            } else {
                System.out.println(evento + ": não permitido em " + antes);
            }
        }
    }
}

enum Estado {
    PARADO
    // Complete
}

class Player {
    private Estado estado = Estado.PARADO;

    Estado getEstado() {
        return estado;
    }

    boolean processar(String evento) {
        // Complete
        return false;
    }
}
`,
    hint: 'Calcule o próximo estado com um `switch` sobre o estado atual e, dentro de cada caso, olhe o evento; se não houver transição, devolva `null`. Se o próximo não for `null`, mude e devolva `true`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Player p = new Player();
        while (teclado.hasNext()) {
            String evento = teclado.next();
            Estado antes = p.getEstado();
            if (p.processar(evento)) {
                System.out.println(evento + ": " + antes + " -> " + p.getEstado());
            } else {
                System.out.println(evento + ": não permitido em " + antes);
            }
        }
    }
}

enum Estado {
    PARADO, TOCANDO, PAUSADO
}

class Player {
    private Estado estado = Estado.PARADO;

    Estado getEstado() {
        return estado;
    }

    boolean processar(String evento) {
        Estado proximo = switch (estado) {
            case PARADO -> evento.equals("play") ? Estado.TOCANDO : null;
            case TOCANDO -> evento.equals("pause") ? Estado.PAUSADO
                    : evento.equals("stop") ? Estado.PARADO : null;
            case PAUSADO -> evento.equals("play") ? Estado.TOCANDO
                    : evento.equals("stop") ? Estado.PARADO : null;
        };
        if (proximo == null) {
            return false;
        }
        estado = proximo;
        return true;
    }
}
`,
    require: [{ pattern: 'enum\\s+Estado\\s*\\{[^}]*TOCANDO[^}]*PAUSADO|enum\\s+Estado\\s*\\{[^}]*PAUSADO[^}]*TOCANDO', message: 'Acrescente os estados `TOCANDO` e `PAUSADO` ao `enum`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'play pause stop pause play\n', expected: 'play: PARADO -> TOCANDO\npause: TOCANDO -> PAUSADO\nstop: PAUSADO -> PARADO\npause: não permitido em PARADO\nplay: PARADO -> TOCANDO\n' },
      { name: 'Eventos não permitidos', stdin: 'stop play play pause pause stop\n', expected: 'stop: não permitido em PARADO\nplay: PARADO -> TOCANDO\nplay: não permitido em TOCANDO\npause: TOCANDO -> PAUSADO\npause: não permitido em PAUSADO\nstop: PAUSADO -> PARADO\n' },
    ],
  },
  {
    id: 'estados-2',
    type: 'code',
    title: 'Uma máquina definida por tabela',
    prompt:
      'Em vez de programar as transições à mão, é possível lê-las de uma **tabela**. A entrada tem primeiro as transições, uma por linha, no formato `Origem evento Destino`; depois uma linha `---`; depois, o **estado inicial**; e por último, os eventos a processar (um por linha). Mostre o estado depois de cada evento; se um evento não tiver transição a partir do estado atual, mostre `ignorado: evento` e o estado não muda. No final, `Estado final: X`.\n\nPara a entrada:\n\n```text\nRascunho enviar Revisao\nRevisao aprovar Publicado\nRevisao rejeitar Rascunho\nPublicado retirar Rascunho\n---\nRascunho\nenviar\naprovar\naprovar\nretirar\n```\n\nA saída é:\n\n```text\nRevisao\nPublicado\nignorado: aprovar\nRascunho\nEstado final: Rascunho\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        // Chave: "Origem evento" → Destino
        Map<String, String> transicoes = new HashMap<>();

    }
}
`,
    hint: 'Guarde cada transição com a chave `origem + " " + evento`. Para processar um evento, procure `transicoes.get(estado + " " + evento)`: se for `null`, ele é ignorado.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, String> transicoes = new HashMap<>();

        String linha;
        while (!(linha = in.readLine().trim()).equals("---")) {
            String[] p = linha.split("\\s+");
            transicoes.put(p[0] + " " + p[1], p[2]);
        }
        String estado = in.readLine().trim();
        while ((linha = in.readLine()) != null) {
            String evento = linha.trim();
            if (evento.isEmpty()) continue;
            String proximo = transicoes.get(estado + " " + evento);
            if (proximo == null) {
                System.out.println("ignorado: " + evento);
            } else {
                estado = proximo;
                System.out.println(estado);
            }
        }
        System.out.println("Estado final: " + estado);
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: 'Rascunho enviar Revisao\nRevisao aprovar Publicado\nRevisao rejeitar Rascunho\nPublicado retirar Rascunho\n---\nRascunho\nenviar\naprovar\naprovar\nretirar\n',
        expected: 'Revisao\nPublicado\nignorado: aprovar\nRascunho\nEstado final: Rascunho\n',
      },
      {
        name: 'Semáforo',
        stdin: 'Vermelho tic Verde\nVerde tic Amarelo\nAmarelo tic Vermelho\n---\nVermelho\ntic\ntic\ntic\ntic\n',
        expected: 'Verde\nAmarelo\nVermelho\nVerde\nEstado final: Verde\n',
      },
    ],
  },
  {
    id: 'estados-3',
    type: 'quiz',
    title: 'O rótulo de uma transição',
    prompt: 'Na transição `pagar [valor > 0] / emitirNota()`, o que é cada parte?',
    options: [
      'Estado, evento e ação',
      'Evento, guarda (condição) e ação',
      'Ação, evento e estado',
      'Método, parâmetro e retorno',
    ],
    answer: 1,
    explanation: 'O evento provoca a transição, a guarda deve ser cumprida e a ação é executada ao mudar de estado.',
  },
  {
    id: 'estados-4',
    type: 'quiz',
    title: 'Transições que não existem',
    prompt: 'No diagrama de estados de um pedido não há nenhuma seta de *Entregue* para *Cancelado*. O que isso significa?',
    options: [
      'Que esqueceram de desenhá-la',
      'Que um pedido entregue não pode ser cancelado',
      'Que o cancelamento é automático',
      'Que cancelar não é um evento',
    ],
    answer: 1,
    explanation: 'Os eventos sem transição a partir do estado atual não são permitidos: o diagrama também define o que não se pode fazer.',
  },
  {
    id: 'estados-5',
    type: 'quiz',
    title: 'Estados ou atividades',
    prompt: 'Que diferença há entre uma caixa de um diagrama de estados e uma de um diagrama de atividades?',
    options: [
      'Nenhuma',
      'No de estados, a caixa é uma situação em que o objeto permanece; no de atividades, uma ação que se realiza',
      'No de estados, a caixa é uma classe',
      'No de atividades, a caixa é um ator',
    ],
    answer: 1,
    explanation: 'Um estado espera eventos; uma ação é executada e termina.',
  },
  {
    id: 'estados-6',
    type: 'quiz',
    title: 'Implementação',
    prompt: 'Qual é a forma mais direta de implementar em Java um diagrama de estados simples?',
    options: [
      'Uma classe para cada transição',
      'Um `enum` com os estados, um atributo com o estado atual e um método por evento que verifica as transições válidas',
      'Um array de booleanos',
      'Uma exceção por estado',
    ],
    answer: 1,
    explanation: 'Com muitos estados e comportamentos diferentes, usa-se o padrão State, com uma classe por estado.',
  },
];
