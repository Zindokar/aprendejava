import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'codigo-1',
    type: 'code',
    title: 'Onde estou sendo executado?',
    prompt:
      'Escreva um programa que mostre, a partir das propriedades do sistema, o **nome do sistema operacional** (`os.name`) e se a **versão principal do Java** é 17 ou posterior. A versão principal é o que vem antes do primeiro ponto em `java.version` (por exemplo, `21` em `21.0.13`).\n\nNeste playground, a saída é:\n\n```text\nSistema: Linux\nJava 17 ou posterior? true\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: '`System.getProperty("os.name")`. Para a versão: `String v = System.getProperty("java.version"); v.split("\\\\.")[0]`, ou `Runtime.version().feature()`, e compare com 17.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        String versao = System.getProperty("java.version");
        System.out.println("Sistema: " + System.getProperty("os.name"));
        System.out.println("Java 17 ou posterior? " + (Integer.parseInt(versao.split("\\.")[0]) >= 17));
    }
}
`,
    require: [{ pattern: 'getProperty\\s*\\(\\s*"os\\.name"\\s*\\)', message: 'Leia a propriedade `os.name`.' }],
    tests: [{ name: 'No playground', expected: 'Sistema: Linux\nJava 17 ou posterior? true\n' }],
  },
  {
    id: 'codigo-2',
    type: 'quiz',
    title: 'As três formas',
    prompt: 'Qual ferramenta transforma o código objeto, junto com as bibliotecas, em código executável?',
    options: ['O editor', 'O compilador', 'O ligador (*linker*)', 'O depurador'],
    answer: 2,
    explanation: 'O compilador produz código objeto; o ligador une esse código às bibliotecas e resolve as referências.',
  },
  {
    id: 'codigo-3',
    type: 'quiz',
    title: 'O que há em um .class',
    prompt: 'O que contém o arquivo `Main.class` que o `javac` gera?',
    options: [
      'Código-fonte Java',
      'Código de máquina do processador do computador onde foi compilado',
      'Bytecode para a máquina virtual Java',
      'Um executável `.exe`',
    ],
    answer: 2,
    explanation: 'O bytecode não é de nenhum processador real: a JVM o interpreta e traduz, por isso ele é portável.',
  },
  {
    id: 'codigo-4',
    type: 'quiz',
    title: 'Ligação estática e dinâmica',
    prompt: 'Que vantagem a ligação **dinâmica** tem em relação à estática?',
    options: [
      'O executável não depende de nenhum arquivo externo',
      'Os executáveis ocupam menos espaço e vários aplicativos podem compartilhar a mesma biblioteca',
      'O programa sempre é executado mais rápido',
      'Não precisa de compilador',
    ],
    answer: 1,
    explanation: 'Com ligação dinâmica as bibliotecas (`.dll`, `.so`) são carregadas ao executar; em troca, precisam estar instaladas.',
  },
  {
    id: 'codigo-5',
    type: 'quiz',
    title: 'O que se versiona',
    prompt: 'Quais arquivos de um projeto Java devem ser guardados no repositório Git?',
    options: ['Os `.class`', 'Os `.java`', 'Os `.jar` gerados', 'Todos os anteriores'],
    answer: 1,
    explanation: 'Versiona-se o código-fonte; o que é gerado a partir dele é excluído com `.gitignore`.',
  },
  {
    id: 'codigo-6',
    type: 'quiz',
    title: 'Portabilidade',
    prompt: 'Você compila `Main.java` no Windows com um processador Intel. Você pode executar o `Main.class` em um Mac com processador ARM?',
    options: [
      'Não: é preciso recompilar para cada processador',
      'Sim, se ele tiver instalada uma JVM de uma versão compatível',
      'Só se ele for convertido antes em `.exe`',
      'Só se os dois tiverem o mesmo sistema operacional',
    ],
    answer: 1,
    explanation: 'O bytecode é independente da plataforma; o que muda em cada sistema é a JVM.',
  },
];
