import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'proyecto-1',
    type: 'code',
    title: 'Da classe ao caminho',
    prompt:
      'Dado o **nome completo** de uma classe (com o seu pacote), mostre o caminho do seu arquivo-fonte dentro de um projeto Maven (`src/main/java/...`), o do seu arquivo compilado (`target/classes/...`) e a linha `package` que ela deve ter. As pastas são separadas com `/`. Se a classe não tiver pacote, não há linha `package`: mostre `(sem pacote)`.\n\nPara a entrada `es.aleprofe.agenda.Contato`:\n\n```text\nsrc/main/java/es/aleprofe/agenda/Contato.java\ntarget/classes/es/aleprofe/agenda/Contato.class\npackage es.aleprofe.agenda;\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nomeCompleto = teclado.next();

    }
}
`,
    hint: 'Troque os pontos por barras com `replace(\'.\', \'/\')`. O pacote é o que vem antes do último ponto: `lastIndexOf(\'.\')`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nomeCompleto = teclado.next();

        String caminho = nomeCompleto.replace('.', '/');
        System.out.println("src/main/java/" + caminho + ".java");
        System.out.println("target/classes/" + caminho + ".class");

        int ponto = nomeCompleto.lastIndexOf('.');
        if (ponto == -1) {
            System.out.println("(sem pacote)");
        } else {
            System.out.println("package " + nomeCompleto.substring(0, ponto) + ";");
        }
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'es.aleprofe.agenda.Contato\n', expected: 'src/main/java/es/aleprofe/agenda/Contato.java\ntarget/classes/es/aleprofe/agenda/Contato.class\npackage es.aleprofe.agenda;\n' },
      { name: 'Sem pacote', stdin: 'Main\n', expected: 'src/main/java/Main.java\ntarget/classes/Main.class\n(sem pacote)\n' },
      { name: 'Um nível', stdin: 'loja.Produto\n', expected: 'src/main/java/loja/Produto.java\ntarget/classes/loja/Produto.class\npackage loja;\n' },
    ],
  },
  {
    id: 'proyecto-2',
    type: 'quiz',
    title: 'Onde ficam os testes',
    prompt: 'Em um projeto Maven, onde são guardadas as classes de teste?',
    options: ['`src/main/java`', '`src/test/java`', '`target/test`', 'No mesmo arquivo da classe testada'],
    answer: 1,
    explanation: 'O código de testes fica separado do código do aplicativo para não ser incluído no programa entregue.',
  },
  {
    id: 'proyecto-3',
    type: 'quiz',
    title: 'O classpath',
    prompt: 'O que é o *classpath*?',
    options: [
      'A pasta onde o JDK é instalado',
      'A lista de pastas e JARs onde a JVM procura as classes de que precisa',
      'O nome do pacote principal',
      'Uma variável com a versão do Java',
    ],
    answer: 1,
    explanation: 'É indicado com `-cp`. A IDE o monta sozinha com as suas classes e as bibliotecas do projeto.',
  },
  {
    id: 'proyecto-4',
    type: 'quiz',
    title: 'Executar com pacotes',
    prompt: 'A classe `Main` está no pacote `es.aleprofe.agenda` e compilada em `out`. Que comando a executa?',
    options: ['`java out/Main`', '`java -cp out Main`', '`java -cp out es.aleprofe.agenda.Main`', '`java es/aleprofe/agenda/Main.java`'],
    answer: 2,
    explanation: 'Indica-se onde estão as classes (`-cp out`) e o nome completo da classe, com o seu pacote.',
  },
  {
    id: 'proyecto-5',
    type: 'quiz',
    title: 'Avisos',
    prompt: 'A IDE marca em amarelo uma variável local que nunca é usada. O que isso significa?',
    options: ['Que o programa não compila', 'Que compila, mas há algo suspeito que convém revisar', 'Que a variável é `null`', 'Que é preciso reiniciar a IDE'],
    answer: 1,
    explanation: 'Os avisos não impedem a compilação, mas muitas vezes revelam erros ou código sobrando.',
  },
  {
    id: 'proyecto-6',
    type: 'quiz',
    title: 'O que não se versiona',
    prompt: 'Qual destas pastas **não** deve ser enviada ao repositório Git?',
    options: ['`src/main/java`', '`src/test/java`', '`target`', '`src/main/resources`'],
    answer: 2,
    explanation: '`target` contém o que é gerado ao compilar; ela é reconstruída a partir do código-fonte.',
  },
];
