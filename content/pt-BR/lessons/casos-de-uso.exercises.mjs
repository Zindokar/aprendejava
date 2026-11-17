import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'casosuso-1',
    type: 'code',
    title: 'O que é executado no final?',
    prompt:
      'Um modelo de casos de uso é descrito com linhas de três tipos:\n\n- `Ator -- Caso`: o ator participa do caso de uso.\n- `Caso include Outro`: ao executar `Caso`, `Outro` também é executado **sempre**.\n- `Caso extend Base`: `Caso` **pode** ser acrescentado a `Base` (não é executado sempre).\n\nDepois de uma linha `?`, pergunta-se por um ator. Mostre, em **ordem alfabética**, todos os casos de uso que são executados **obrigatoriamente** quando o ator usa qualquer um dos seus: os seus diretos e, recursivamente, todos os incluídos. Os «extend» não contam.\n\nPara a entrada:\n\n```text\nAluno -- Matricular\nAluno -- ConsultarNotas\nMatricular include Autenticar\nConsultarNotas include Autenticar\nAutenticar include ValidarSenha\nPagarComCartao extend Matricular\nProfessor -- LancarNotas\n?\nAluno\n```\n\nA saída é:\n\n```text\nAutenticar\nConsultarNotas\nMatricular\nValidarSenha\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, List<String>> casosDoAtor = new HashMap<>();
        Map<String, List<String>> incluidos = new HashMap<>();

        String linha;
        while (!(linha = in.readLine().trim()).equals("?")) {
            String[] p = linha.split("\\s+");
            // Complete: guarde os relacionamentos "--" e "include"

        }
        String ator = in.readLine().trim();

        TreeSet<String> resultado = new TreeSet<>();
        // Complete

        resultado.forEach(System.out::println);
    }
}
`,
    hint: 'Guarde com `computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2])`. Para percorrer, um método recursivo `visitar(caso)` que, se o caso ainda não estava em `resultado`, o acrescenta e visita os seus incluídos.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

public class Main {
    static Map<String, List<String>> incluidos = new HashMap<>();
    static TreeSet<String> resultado = new TreeSet<>();

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Map<String, List<String>> casosDoAtor = new HashMap<>();

        String linha;
        while (!(linha = in.readLine().trim()).equals("?")) {
            String[] p = linha.split("\\s+");
            if (p[1].equals("--")) {
                casosDoAtor.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2]);
            } else if (p[1].equals("include")) {
                incluidos.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[2]);
            }
        }
        String ator = in.readLine().trim();

        for (String caso : casosDoAtor.getOrDefault(ator, List.of())) {
            visitar(caso);
        }
        resultado.forEach(System.out::println);
    }

    static void visitar(String caso) {
        if (resultado.add(caso)) {
            for (String outro : incluidos.getOrDefault(caso, List.of())) {
                visitar(outro);
            }
        }
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: 'Aluno -- Matricular\nAluno -- ConsultarNotas\nMatricular include Autenticar\nConsultarNotas include Autenticar\nAutenticar include ValidarSenha\nPagarComCartao extend Matricular\nProfessor -- LancarNotas\n?\nAluno\n',
        expected: 'Autenticar\nConsultarNotas\nMatricular\nValidarSenha\n',
      },
      {
        name: 'Outro ator',
        stdin: 'Aluno -- Matricular\nMatricular include Autenticar\nProfessor -- LancarNotas\nLancarNotas include Autenticar\nLancarNotas include GerarAta\n?\nProfessor\n',
        expected: 'Autenticar\nGerarAta\nLancarNotas\n',
      },
    ],
  },
  {
    id: 'casosuso-2',
    type: 'quiz',
    title: 'O que é um ator',
    prompt: 'Qual destes **não** pode ser um ator em um diagrama de casos de uso?',
    options: ['Um tipo de usuário, como «Cliente»', 'Um sistema externo, como «Gateway de pagamento»', 'Uma classe interna do sistema, como `PedidoDAO`', 'O tempo, como «Relógio»'],
    answer: 2,
    explanation: 'Os atores são externos ao sistema; as classes internas não aparecem neste diagrama.',
  },
  {
    id: 'casosuso-3',
    type: 'quiz',
    title: 'Include',
    prompt: '*Sacar dinheiro* e *Consultar saldo* sempre precisam de *Validar cartão*. Que relacionamento você usa?',
    options: ['«extend» a partir de *Validar cartão*', '«include» em direção a *Validar cartão*', 'Generalização', 'Uma associação com o ator'],
    answer: 1,
    explanation: '«include» é usado para o comportamento obrigatório e comum a vários casos de uso.',
  },
  {
    id: 'casosuso-4',
    type: 'quiz',
    title: 'Extend',
    prompt: 'Ao *Fazer um pedido*, o cliente **pode** aplicar um cupom de desconto. Como isso é modelado?',
    options: [
      '*Fazer um pedido* «include» *Aplicar cupom*',
      '*Aplicar cupom* «extend» *Fazer um pedido*',
      '*Fazer um pedido* «extend» *Aplicar cupom*',
      'Com uma generalização',
    ],
    answer: 1,
    explanation: 'É opcional, então é uma extensão, e a seta vai do que estende para o caso base.',
  },
  {
    id: 'casosuso-5',
    type: 'quiz',
    title: 'Um bom caso de uso',
    prompt: 'Qual destes é um caso de uso bem formulado?',
    options: ['Clicar no botão Enviar', 'Banco de dados de alunos', 'Solicitar uma bolsa', 'Tela inicial'],
    answer: 2,
    explanation: 'Um verbo no infinitivo que descreve algo com valor para o ator.',
  },
  {
    id: 'casosuso-6',
    type: 'quiz',
    title: 'Generalização de atores',
    prompt: 'No diagrama, o ator *Administrador* herda do ator *Usuário* (generalização). O que isso implica?',
    options: [
      'Que o administrador só pode fazer os seus casos de uso próprios',
      'Que o administrador pode realizar todos os casos de uso de *Usuário*, além dos seus',
      'Que *Usuário* pode fazer tudo o que o administrador faz',
      'Que eles são o mesmo ator',
    ],
    answer: 1,
    explanation: 'O ator especializado herda as associações do geral.',
  },
];
