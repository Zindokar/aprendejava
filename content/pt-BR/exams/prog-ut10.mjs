import { java } from '../../_helpers.mjs';

export default {
  title: 'Prova UT10 · Entrada/saída, arquivos e interfaces gráficas',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas. Cada execução tem uma pasta de trabalho vazia onde você pode criar arquivos.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Qual família de classes é a adequada para ler um arquivo `.csv`?',
      options: ['`InputStream` (bytes)', '`Reader` (caracteres)', '`ObjectInputStream`', '`RandomAccessFile`'],
      answer: 1,
      explanation: 'Um CSV é texto: é lido com fluxos de caracteres, que cuidam da codificação.',
    },
    {
      id: 'q2',
      prompt: 'O que `readLine()` de um `BufferedReader` devolve ao chegar ao final do arquivo?',
      options: ['`""`', '`null`', '`-1`', 'Lança `EOFException`'],
      answer: 1,
      explanation: 'Por isso o laço de leitura é `while ((linha = in.readLine()) != null)`.',
    },
    {
      id: 'q3',
      prompt: 'O que `new FileWriter("dados.txt", true)` faz?',
      options: [
        'Abre o arquivo só se ele existir',
        'Abre o arquivo para acrescentar no final, sem apagar o seu conteúdo',
        'Cria uma cópia de segurança antes de escrever',
        'Abre o arquivo em modo binário',
      ],
      answer: 1,
      explanation: 'O segundo argumento ativa o modo *append*. Sem ele, o arquivo é esvaziado ao ser aberto.',
    },
    {
      id: 'q4',
      prompt: 'Que vantagem `Files.lines(caminho)` tem sobre `Files.readAllLines(caminho)` com arquivos muito grandes?',
      options: [
        'Nenhuma: fazem o mesmo',
        'Lê as linhas conforme a necessidade em vez de carregar o arquivo inteiro na memória',
        'Ordena as linhas',
        'Não precisa tratar exceções',
      ],
      answer: 1,
      explanation: '`readAllLines` devolve uma lista com o arquivo inteiro; `lines` é um stream preguiçoso que precisa ser fechado.',
    },
    {
      id: 'q5',
      prompt: 'Com `DataOutputStream` escrevem-se, nesta ordem, um `int`, um `double` e um `boolean`. Como eles devem ser lidos?',
      options: [
        'Em qualquer ordem',
        '`readInt`, `readDouble`, `readBoolean`, nessa ordem',
        'Com `readLine` e convertendo cada linha',
        'Com `readObject`',
      ],
      answer: 1,
      explanation: 'Um arquivo binário não guarda os tipos: é preciso ler na mesma ordem e com os mesmos tipos.',
    },
    {
      id: 'q6',
      prompt: 'Em um `RandomAccessFile` com registros de 52 bytes, em que byte começa o registro número 10 (contando a partir de 0)?',
      options: ['10', '52', '520', '572'],
      answer: 2,
      explanation: 'O registro `n` começa em `n × tamanho`: 10 × 52 = 520. Com `seek(520)` salta-se diretamente para ele.',
    },
    {
      id: 'q7',
      prompt: 'O que acontece com um atributo marcado como `transient` ao serializar um objeto?',
      options: [
        'É guardado criptografado',
        'Não é guardado; ao recuperar o objeto ele tem o seu valor padrão',
        'Só é guardado se não for `null`',
        'Provoca `NotSerializableException`',
      ],
      answer: 1,
      explanation: '`transient` exclui o atributo da serialização.',
    },
    {
      id: 'q8',
      prompt: 'O que `System.out.printf("[%-6s|%6.1f]", "ab", 2.25);` imprime com a configuração regional brasileira?',
      options: ['`[ab    |   2,3]`', '`[    ab|2,3   ]`', '`[ab|2,25]`', '`[ab    |   2.3]`'],
      answer: 0,
      explanation: '`%-6s` alinha à esquerda em 6 caracteres e `%6.1f` à direita com uma casa decimal, usando vírgula em português.',
    },
    {
      id: 'q9',
      prompt: 'Em um programa com Swing, o que se registra em um `JButton` para reagir quando ele é clicado?',
      options: ['Um `Runnable`', 'Um `ActionListener`', 'Um `Comparator`', 'Uma `Thread`'],
      answer: 1,
      explanation: 'Com `addActionListener`. O Swing chama `actionPerformed` a cada clique.',
    },
    {
      id: 'q10',
      prompt: 'Por que um arquivo de dados (CSV, configuração) deveria escrever os decimais com ponto, e não com o formato local?',
      options: [
        'Porque o ponto ocupa menos',
        'Porque outro programa, ou o mesmo com outra configuração regional, poderia não entender a vírgula',
        'Porque Java não sabe escrever vírgulas',
        'Não importa: todos os programas entendem os dois formatos',
      ],
      answer: 1,
      explanation: 'Os dados devem ter um formato fixo; o formato local é para o que é mostrado ao usuário.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut10-p1',
      type: 'code',
      title: 'Relatório de notas a partir de um CSV',
      prompt:
        'O programa copia a entrada para o arquivo `notas.csv` (já está feito). Cada linha tem o formato `aluno;nota` (nota com ponto decimal) e **não há cabeçalho**. Pode haver linhas vazias, que são ignoradas, e linhas com uma nota que não é um número, que são contadas como erradas.\n\nLeia o arquivo e escreva um **novo arquivo** `relatorio.txt` com uma linha por aluno válido, no formato `aluno: APROVADO` ou `aluno: REPROVADO` (aprovado se a nota for 5 ou mais). Depois, o programa (já escrito) mostra o relatório. No final, mostre na tela quantas linhas erradas havia.\n\nPara a entrada:\n\n```text\nAda;9.5\nAlan;4.25\n\nGrace;dez\nLinus;5\n```\n\nA saída é:\n\n```text\nAda: APROVADO\nAlan: REPROVADO\nLinus: APROVADO\nErradas: 1\n```',
      starter: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        copiarEntrada("notas.csv");

        int erradas = 0;
        // Leia notas.csv e escreva relatorio.txt

        System.out.print(Files.readString(Path.of("relatorio.txt")));
        System.out.println("Erradas: " + erradas);
    }

    static void copiarEntrada(String arquivo) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        try (PrintWriter out = new PrintWriter(new FileWriter(arquivo))) {
            String linha;
            while ((linha = teclado.readLine()) != null) {
                out.println(linha);
            }
        }
    }
}
`,
      hint: 'Abra os dois arquivos no mesmo try-with-resources (um para ler, outro para escrever). Pule as linhas com `linha.isBlank()`. Para a nota, `Double.parseDouble` dentro de um `try` que capture `NumberFormatException` e some uma errada.',
      solution: java`
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        copiarEntrada("notas.csv");

        int erradas = 0;
        try (BufferedReader in = new BufferedReader(new FileReader("notas.csv"));
             PrintWriter out = new PrintWriter(new FileWriter("relatorio.txt"))) {
            String linha;
            while ((linha = in.readLine()) != null) {
                if (linha.isBlank()) {
                    continue;
                }
                String[] campos = linha.split(";");
                try {
                    double nota = Double.parseDouble(campos[1].trim());
                    out.println(campos[0] + ": " + (nota >= 5 ? "APROVADO" : "REPROVADO"));
                } catch (NumberFormatException | ArrayIndexOutOfBoundsException e) {
                    erradas++;
                }
            }
        }

        System.out.print(Files.readString(Path.of("relatorio.txt")));
        System.out.println("Erradas: " + erradas);
    }

    static void copiarEntrada(String arquivo) throws IOException {
        BufferedReader teclado = new BufferedReader(new InputStreamReader(System.in));
        try (PrintWriter out = new PrintWriter(new FileWriter(arquivo))) {
            String linha;
            while ((linha = teclado.readLine()) != null) {
                out.println(linha);
            }
        }
    }
}
`,
      require: [{ pattern: 'relatorio\\.txt"\\s*\\)', message: 'Escreva o resultado no arquivo `relatorio.txt`.' }],
      tests: [
        { name: 'Exemplo', stdin: 'Ada;9.5\nAlan;4.25\n\nGrace;dez\nLinus;5\n', expected: 'Ada: APROVADO\nAlan: REPROVADO\nLinus: APROVADO\nErradas: 1\n' },
        { name: 'Sem erros', stdin: 'A;5\nB;4.99\n', expected: 'A: APROVADO\nB: REPROVADO\nErradas: 0\n' },
        { name: 'Tudo errado', stdin: 'X;?\nY;\n', expected: 'Erradas: 2\n' },
      ],
    },
    {
      id: 'exam-prog-ut10-p2',
      type: 'code',
      title: 'Salvar e carregar a partida',
      prompt:
        'Faça a classe `Partida` poder ser **serializada**, sem guardar o atributo `ultimaMensagem` (é temporário). Depois complete `salvar(Partida p, String arquivo)` e `carregar(String arquivo)` com `ObjectOutputStream` e `ObjectInputStream`.\n\nO `main` joga uma partida com as jogadas da entrada, a salva, a recupera e continua com a recuperada.\n\nPara a entrada `Ada 10 25 -5`:\n\n```text\nAda: 30 pontos, 3 jogadas, mensagem: null\nAda: 31 pontos, 4 jogadas, mensagem: +1\n```',
      starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Partida p = new Partida(teclado.next());
        while (teclado.hasNextInt()) {
            p.jogar(teclado.nextInt());
        }

        salvar(p, "partida.dat");
        Partida recuperada = carregar("partida.dat");
        System.out.println(recuperada);

        recuperada.jogar(1);
        System.out.println(recuperada);
    }

    static void salvar(Partida p, String arquivo) throws IOException {
        // Complete
    }

    static Partida carregar(String arquivo) throws IOException, ClassNotFoundException {
        // Complete
        return null;
    }
}

class Partida {
    private String jogador;
    private int pontos;
    private int jogadas;
    private String ultimaMensagem;

    Partida(String jogador) {
        this.jogador = jogador;
    }

    void jogar(int valor) {
        pontos += valor;
        jogadas++;
        ultimaMensagem = (valor >= 0 ? "+" : "") + valor;
    }

    @Override
    public String toString() {
        return jogador + ": " + pontos + " pontos, " + jogadas + " jogadas, mensagem: " + ultimaMensagem;
    }
}
`,
      hint: '`class Partida implements Serializable` com `private transient String ultimaMensagem;`. Em `carregar`: `return (Partida) in.readObject();`.',
      solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Partida p = new Partida(teclado.next());
        while (teclado.hasNextInt()) {
            p.jogar(teclado.nextInt());
        }

        salvar(p, "partida.dat");
        Partida recuperada = carregar("partida.dat");
        System.out.println(recuperada);

        recuperada.jogar(1);
        System.out.println(recuperada);
    }

    static void salvar(Partida p, String arquivo) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(arquivo))) {
            out.writeObject(p);
        }
    }

    static Partida carregar(String arquivo) throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(arquivo))) {
            return (Partida) in.readObject();
        }
    }
}

class Partida implements Serializable {
    private String jogador;
    private int pontos;
    private int jogadas;
    private transient String ultimaMensagem;

    Partida(String jogador) {
        this.jogador = jogador;
    }

    void jogar(int valor) {
        pontos += valor;
        jogadas++;
        ultimaMensagem = (valor >= 0 ? "+" : "") + valor;
    }

    @Override
    public String toString() {
        return jogador + ": " + pontos + " pontos, " + jogadas + " jogadas, mensagem: " + ultimaMensagem;
    }
}
`,
      require: [
        { pattern: 'class\\s+Partida\\s+implements\\s+Serializable', message: '`Partida` deve implementar `Serializable`.' },
        { pattern: 'transient\\s+String\\s+ultimaMensagem', message: '`ultimaMensagem` não deve ser serializada: marque-a como `transient`.' },
      ],
      tests: [
        { name: 'Exemplo', stdin: 'Ada 10 25 -5\n', expected: 'Ada: 30 pontos, 3 jogadas, mensagem: null\nAda: 31 pontos, 4 jogadas, mensagem: +1\n' },
        { name: 'Sem jogadas', stdin: 'Alan\n', expected: 'Alan: 0 pontos, 0 jogadas, mensagem: null\nAlan: 1 pontos, 1 jogadas, mensagem: +1\n' },
      ],
    },
  ],
};
