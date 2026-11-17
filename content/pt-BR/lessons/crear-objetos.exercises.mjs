import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'crear-1',
    type: 'code',
    title: 'Crie seu objeto',
    prompt:
      'Crie um objeto `StringBuilder` com o texto inicial `Java`, acrescente ` 21` com `append` e imprima o resultado e seu comprimento.\n\n```text\nJava 21\n7\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Crie aqui o StringBuilder

    }
}
`,
    hint: '`StringBuilder sb = new StringBuilder("Java");` e depois `sb.append(" 21");`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Java");
        sb.append(" 21");
        System.out.println(sb);
        System.out.println(sb.length());
    }
}
`,
    require: [
      { pattern: 'new\\s+StringBuilder\\s*\\(\\s*"Java"\\s*\\)', message: 'Crie o objeto com `new StringBuilder("Java")`.' },
      { pattern: '\\.\\s*append\\s*\\(', message: 'Acrescente o resto com `append`.' },
    ],
    tests: [{ name: 'Cria e modifica o objeto', expected: 'Java 21\n7\n' }],
  },
  {
    id: 'crear-2',
    type: 'code',
    title: 'Dois objetos independentes',
    prompt:
      'Crie **dois** objetos `StringBuilder`: `verde`, com o texto `verde`, e `azul`, com o texto `azul`. Inverta **só o primeiro** com `reverse()` e imprima os dois.\n\n```text\nedrev\nazul\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: 'Dois `new StringBuilder(...)`, uma chamada `verde.reverse();` e dois `println`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder verde = new StringBuilder("verde");
        StringBuilder azul = new StringBuilder("azul");
        verde.reverse();
        System.out.println(verde);
        System.out.println(azul);
    }
}
`,
    require: [
      { pattern: 'new\\s+StringBuilder[\\s\\S]*new\\s+StringBuilder', message: 'Crie dois objetos `StringBuilder`.' },
      { pattern: '\\.\\s*reverse\\s*\\(\\s*\\)', message: 'Use o método `reverse()`.' },
    ],
    forbid: [{ pattern: '"edrev"', message: 'Não escreva o texto invertido à mão: use `reverse()`.' }],
    tests: [{ name: 'Só o primeiro muda', expected: 'edrev\nazul\n' }],
  },
  {
    id: 'crear-3',
    type: 'code',
    title: 'Mil lançamentos de dado',
    prompt:
      'Crie um objeto `Random` e simule **1000 lançamentos** de um dado de seis faces com `nextInt(6) + 1`. Verifique que **todos** estão entre 1 e 6 e conte quantos lançamentos você fez. Imprima:\n\n```text\nLançamentos: 1000\nTodos válidos: true\n```',
    starter: java`
import java.util.Random;

public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: '`Random dado = new Random();` Dentro de um `for` de 1000 voltas, se um lançamento for menor que 1 ou maior que 6, ponha uma flag `validos` em `false`.',
    solution: java`
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random dado = new Random();
        int lancamentos = 0;
        boolean validos = true;
        for (int i = 0; i < 1000; i++) {
            int valor = dado.nextInt(6) + 1;
            lancamentos++;
            if (valor < 1 || valor > 6) {
                validos = false;
            }
        }
        System.out.println("Lançamentos: " + lancamentos);
        System.out.println("Todos válidos: " + validos);
    }
}
`,
    require: [
      { pattern: 'new\\s+Random\\s*\\(', message: 'Crie um objeto com `new Random()`.' },
      { pattern: '\\.\\s*nextInt\\s*\\(', message: 'Gere cada lançamento com `nextInt`.' },
      { pattern: '\\b(for|while)\\b', message: 'Repita os lançamentos com um laço.' },
    ],
    tests: [{ name: 'Mil lançamentos corretos', expected: 'Lançamentos: 1000\nTodos válidos: true\n' }],
  },
  {
    id: 'crear-4',
    type: 'quiz',
    title: 'Três coisas em uma linha',
    prompt: 'Em `Scanner teclado = new Scanner(System.in);`, que parte **cria** o objeto?',
    options: ['`Scanner teclado`', '`new Scanner(System.in)`', 'O sinal `=`', '`System.in`'],
    answer: 1,
    explanation: '`new` seguido do construtor cria o objeto. `Scanner teclado` só declara a variável e `=` guarda nela a referência.',
  },
  {
    id: 'crear-5',
    type: 'quiz',
    title: 'O que é um construtor',
    prompt: 'O que é um construtor?',
    options: [
      'Um método especial, com o mesmo nome da classe, que inicializa o objeto ao criá-lo',
      'A variável que guarda a referência ao objeto',
      'Um método estático que devolve o número de objetos criados',
      'Outro nome para a classe',
    ],
    answer: 0,
    explanation: 'O construtor é executado com `new` e deixa o objeto em um estado inicial válido. Uma classe pode ter vários, com parâmetros diferentes.',
  },
];
