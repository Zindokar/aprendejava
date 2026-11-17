import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'generar-1',
    type: 'code',
    title: 'Um gerador de esqueletos',
    prompt:
      'Escreva um gerador de código como os das ferramentas de modelagem. Leia uma classe em notação UML: a primeira linha é o nome; depois, atributos (`visibilidade nome : tipo`) e operações (`visibilidade nome(param : tipo, ...) : tipoRetorno`, ou sem `: tipoRetorno` se for `void`). Gere o esqueleto Java no formato exato do exemplo: indentação de 4 espaços, uma linha em branco entre atributos e métodos, corpos vazios `{ }` nos métodos `void` e `{ return null; }`… exceto os tipos numéricos (`int`, `double`) com `{ return 0; }` e `boolean` com `{ return false; }`.\n\nPara a entrada:\n\n```text\nConta\n- titular : String\n- saldo : double\n+ depositar(quantia : double)\n+ sacar(quantia : double) : boolean\n+ getTitular() : String\n```\n\nA saída é:\n\n```text\nclass Conta {\n    private String titular;\n    private double saldo;\n\n    public void depositar(double quantia) { }\n    public boolean sacar(double quantia) { return false; }\n    public String getTitular() { return null; }\n}\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String nome = in.readLine().trim();
        List<String> atributos = new ArrayList<>();
        List<String> metodos = new ArrayList<>();
        String linha;
        while ((linha = in.readLine()) != null) {
            if (linha.isBlank()) continue;
            if (linha.contains("(")) metodos.add(linha.trim());
            else atributos.add(linha.trim());
        }

        // Gere o código

    }

    static String visibilidade(char c) {
        return switch (c) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
    }
}
`,
    hint: 'Para um método: o tipo de retorno é o que vem depois do último `)` e dos dois-pontos (ou `void`). Os parâmetros, o que está entre parênteses: separe-os por vírgulas, e cada um por `:` para inverter nome e tipo.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String nome = in.readLine().trim();
        List<String> atributos = new ArrayList<>();
        List<String> metodos = new ArrayList<>();
        String linha;
        while ((linha = in.readLine()) != null) {
            if (linha.isBlank()) continue;
            if (linha.contains("(")) metodos.add(linha.trim());
            else atributos.add(linha.trim());
        }

        System.out.println("class " + nome + " {");
        for (String a : atributos) {
            String[] partes = a.substring(1).split(":");
            System.out.println("    " + visibilidade(a.charAt(0)) + partes[1].trim() + " " + partes[0].trim() + ";");
        }
        if (!atributos.isEmpty() && !metodos.isEmpty()) {
            System.out.println();
        }
        for (String m : metodos) {
            int abre = m.indexOf('(');
            int fecha = m.lastIndexOf(')');
            String nomeMetodo = m.substring(1, abre).trim();
            String resto = m.substring(fecha + 1).trim();
            String retorno = resto.startsWith(":") ? resto.substring(1).trim() : "void";

            List<String> params = new ArrayList<>();
            String dentro = m.substring(abre + 1, fecha).trim();
            if (!dentro.isEmpty()) {
                for (String p : dentro.split(",")) {
                    String[] np = p.split(":");
                    params.add(np[1].trim() + " " + np[0].trim());
                }
            }
            String corpo = switch (retorno) {
                case "void" -> "{ }";
                case "int", "double", "long", "float" -> "{ return 0; }";
                case "boolean" -> "{ return false; }";
                default -> "{ return null; }";
            };
            System.out.println("    " + visibilidade(m.charAt(0)) + retorno + " " + nomeMetodo + "(" + String.join(", ", params) + ") " + corpo);
        }
        System.out.println("}");
    }

    static String visibilidade(char c) {
        return switch (c) {
            case '+' -> "public ";
            case '-' -> "private ";
            case '#' -> "protected ";
            default -> "";
        };
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: 'Conta\n- titular : String\n- saldo : double\n+ depositar(quantia : double)\n+ sacar(quantia : double) : boolean\n+ getTitular() : String\n',
        expected: 'class Conta {\n    private String titular;\n    private double saldo;\n\n    public void depositar(double quantia) { }\n    public boolean sacar(double quantia) { return false; }\n    public String getTitular() { return null; }\n}\n',
      },
      {
        name: 'Vários parâmetros',
        stdin: 'Ponto\n# x : int\n+ distancia(outro : Ponto, escala : double) : double\n~ mover(dx : int, dy : int)\n',
        expected: 'class Ponto {\n    protected int x;\n\n    public double distancia(Ponto outro, double escala) { return 0; }\n    void mover(int dx, int dy) { }\n}\n',
      },
    ],
  },
  {
    id: 'generar-2',
    type: 'quiz',
    title: 'Multiplicidade e código',
    prompt: 'No diagrama, `Curso "1" --> "0..*" Aluno` (navegável para `Aluno`). Que atributo `Curso` tem?',
    options: ['`private Aluno aluno;`', '`private List<Aluno> alunos;`', '`private Curso curso;`', 'Nenhum'],
    answer: 1,
    explanation: 'A multiplicidade `0..*` no extremo navegável é implementada com uma coleção.',
  },
  {
    id: 'generar-3',
    type: 'quiz',
    title: 'Engenharia direta',
    prompt: 'O que é a engenharia direta (*forward engineering*)?',
    options: [
      'Obter o diagrama a partir do código',
      'Gerar o código a partir do diagrama',
      'Executar o código diretamente',
      'Testar o código antes de escrevê-lo',
    ],
    answer: 1,
    explanation: 'O sentido contrário, do código ao diagrama, é a engenharia reversa.',
  },
  {
    id: 'generar-4',
    type: 'quiz',
    title: 'O que não se gera',
    prompt: 'Que parte do código **não** pode ser gerada a partir de um diagrama de classes?',
    options: ['Os atributos', 'Os cabeçalhos dos métodos', 'Os relacionamentos de herança', 'A lógica dentro dos métodos'],
    answer: 3,
    explanation: 'O diagrama de classes descreve a estrutura, não o comportamento detalhado.',
  },
  {
    id: 'generar-5',
    type: 'quiz',
    title: 'Ida e volta',
    prompt: 'Que problema a engenharia de ida e volta (*round-trip*) resolve?',
    options: [
      'O diagrama e o código ficarem dessincronizados quando um dos dois é modificado',
      'O código ser lento',
      'Faltarem testes',
      'Haver conflitos no Git',
    ],
    answer: 0,
    explanation: 'Permite regenerar o código sem perder o que foi escrito e atualizar o diagrama com as mudanças do código.',
  },
  {
    id: 'generar-6',
    type: 'quiz',
    title: 'Composição no código',
    prompt: 'O diagrama indica `Casa *-- Comodo`. Como isso se reflete no código?',
    options: [
      '`Casa` recebe os cômodos já criados por parâmetro',
      '`Casa` cria os seus próprios cômodos (com `new`) e os guarda',
      '`Comodo` herda de `Casa`',
      '`Casa` usa `Comodo` só como parâmetro de um método',
    ],
    answer: 1,
    explanation: 'Na composição, o todo é responsável por criar e destruir as suas partes.',
  },
];
