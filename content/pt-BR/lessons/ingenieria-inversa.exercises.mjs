import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'inversa-1',
    type: 'code',
    title: 'Do código à UML',
    prompt:
      'Escreva uma ferramenta de engenharia reversa simples: leia o código de **uma** classe Java (uma declaração por linha) e gere a sua notação UML:\n\n- A linha `class Nome` (com ou sem `public`, e com `extends`/`implements` opcionais) dá o nome da classe, que é mostrado na primeira linha. Os relacionamentos são mostrados **no final**: se ela herda, `Pai <|-- Nome`; se implementa uma interface, `Interface <|.. Nome`.\n- Cada atributo (linha terminada em `;` sem parênteses) é mostrado como `visibilidade nome : tipo`.\n- Cada método (linha com `(` que termina em `{`) é mostrado como `visibilidade nome() : tipo` (sem parâmetros, para simplificar).\n\nVisibilidades: `public` `+`, `private` `-`, `protected` `#`, nada `~`. Ignore `static`, `final` e os valores iniciais. O resto das linhas (chaves, corpos dos métodos) é ignorado.\n\nPara a entrada:\n\n```text\npublic class Carro extends Veiculo implements Comparable {\n    private int lugares;\n    protected final String marca = "Fiat";\n    public double imposto() {\n        return 100;\n    }\n    boolean ehGrande() {\n        return lugares > 5;\n    }\n}\n```\n\nA saída é:\n\n```text\nCarro\n- lugares : int\n# marca : String\n+ imposto() : double\n~ ehGrande() : boolean\nVeiculo <|-- Carro\nComparable <|.. Carro\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Para cada linha, tire os modificadores (`public`, `private`, `protected`, `static`, `final`) depois de anotar a visibilidade. Em um atributo, corte em `=` ou em `;`: sobram o tipo e o nome. Em um método, o que vem antes de `(` são o tipo e o nome. Ignore as linhas que começam com `return`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> relacionamentos = new ArrayList<>();
        String nomeClasse = null;

        String linha;
        while ((linha = in.readLine()) != null) {
            String l = linha.trim();
            if (l.isEmpty() || l.equals("{") || l.equals("}") || l.startsWith("return")) continue;

            String vis = "~";
            List<String> palavras = new ArrayList<>(List.of(l.split("\\s+")));
            if (palavras.remove("public")) vis = "+";
            if (palavras.remove("private")) vis = "-";
            if (palavras.remove("protected")) vis = "#";
            palavras.remove("static");
            palavras.remove("final");
            palavras.remove("abstract");

            if (palavras.get(0).equals("class")) {
                nomeClasse = palavras.get(1);
                System.out.println(nomeClasse);
                for (int i = 2; i < palavras.size() - 1; i++) {
                    if (palavras.get(i).equals("extends")) relacionamentos.add(palavras.get(i + 1) + " <|-- " + nomeClasse);
                    if (palavras.get(i).equals("implements")) relacionamentos.add(palavras.get(i + 1) + " <|.. " + nomeClasse);
                }
            } else if (l.contains("(") && l.endsWith("{")) {
                String cabecalho = String.join(" ", palavras);
                String[] tipoNome = cabecalho.substring(0, cabecalho.indexOf('(')).trim().split("\\s+");
                System.out.println(vis + " " + tipoNome[1] + "() : " + tipoNome[0]);
            } else if (l.endsWith(";") && !l.contains("(")) {
                String decl = String.join(" ", palavras);
                int corte = decl.contains("=") ? decl.indexOf('=') : decl.indexOf(';');
                String[] tipoNome = decl.substring(0, corte).trim().split("\\s+");
                System.out.println(vis + " " + tipoNome[1] + " : " + tipoNome[0]);
            }
        }
        relacionamentos.forEach(System.out::println);
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: 'public class Carro extends Veiculo implements Comparable {\n    private int lugares;\n    protected final String marca = "Fiat";\n    public double imposto() {\n        return 100;\n    }\n    boolean ehGrande() {\n        return lugares > 5;\n    }\n}\n',
        expected: 'Carro\n- lugares : int\n# marca : String\n+ imposto() : double\n~ ehGrande() : boolean\nVeiculo <|-- Carro\nComparable <|.. Carro\n',
      },
      {
        name: 'Sem herança, com estáticos',
        stdin: 'class Contador {\n    private static int total = 0;\n    public static int getTotal() {\n        return total;\n    }\n}\n',
        expected: 'Contador\n- total : int\n+ getTotal() : int\n',
      },
    ],
  },
  {
    id: 'inversa-2',
    type: 'quiz',
    title: 'Engenharia reversa',
    prompt: 'O que é a engenharia reversa aplicada aos diagramas de classes?',
    options: [
      'Gerar o código a partir do diagrama',
      'Obter o diagrama a partir do código existente',
      'Executar o código de trás para frente',
      'Testar o código com testes de caixa-preta',
    ],
    answer: 1,
    explanation: 'Serve para entender e documentar sistemas que já existem.',
  },
  {
    id: 'inversa-3',
    type: 'quiz',
    title: 'Do atributo ao relacionamento',
    prompt: 'Uma classe `Biblioteca` tem o atributo `private List<Livro> livros;`. O que se desenha no diagrama?',
    options: [
      'Uma herança de `Biblioteca` para `Livro`',
      'Uma associação (ou agregação) de `Biblioteca` para `Livro` com multiplicidade `*`',
      'Uma dependência',
      'Nada: as listas não são representadas',
    ],
    answer: 1,
    explanation: 'Um atributo do tipo coleção de outra classe do sistema é um relacionamento com multiplicidade múltipla.',
  },
  {
    id: 'inversa-4',
    type: 'quiz',
    title: 'O que o código não diz',
    prompt: 'Que informação costuma ser difícil de deduzir só a partir do código?',
    options: [
      'O nome das classes',
      'Se um relacionamento todo-parte é agregação ou composição',
      'Os tipos dos atributos',
      'Que classe herda de qual',
    ],
    answer: 1,
    explanation: 'Depende de a parte poder viver sem o todo, algo que o código muitas vezes não reflete claramente.',
  },
  {
    id: 'inversa-5',
    type: 'quiz',
    title: 'Reflexão',
    prompt: 'O que a reflexão do Java (`java.lang.reflect`) permite?',
    options: [
      'Que um programa examine as suas próprias classes, atributos e métodos em tempo de execução',
      'Que o programa seja executado mais rápido',
      'Compilar código em tempo de execução',
      'Desenhar diagramas UML',
    ],
    answer: 0,
    explanation: 'Ela é usada por ferramentas de engenharia reversa, por frameworks e pelo próprio JUnit para encontrar os métodos `@Test`.',
  },
  {
    id: 'inversa-6',
    type: 'quiz',
    title: 'Diagramas gerados',
    prompt: 'Uma ferramenta gera automaticamente o diagrama de um projeto de 300 classes. O que convém fazer?',
    options: [
      'Imprimi-lo como está',
      'Filtrar: ficar com as classes importantes, ocultar getters e setters e agrupar por pacotes',
      'Apagar classes do projeto para que caiba',
      'Nada: um diagrama completo é sempre melhor',
    ],
    answer: 1,
    explanation: 'Um diagrama serve para comunicar; com 300 classes e todos os seus métodos, ninguém o lê.',
  },
];
