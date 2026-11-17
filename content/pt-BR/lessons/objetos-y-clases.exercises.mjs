import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();

    }
}
`;

export default [
  {
    id: 'objetos-1',
    type: 'code',
    title: 'Pergunte ao texto',
    prompt:
      'O programa lê uma linha na variável `texto`. Usando métodos de `String`, imprima seu **comprimento**, o texto em **maiúsculas** e seu **primeiro caractere**.\n\nPara a entrada `java é legal`:\n\n```text\n12\nJAVA É LEGAL\nj\n```',
    starter,
    hint: 'Os três métodos são `length()`, `toUpperCase()` e `charAt(0)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        System.out.println(texto.length());
        System.out.println(texto.toUpperCase());
        System.out.println(texto.charAt(0));
    }
}
`,
    require: [
      { pattern: '\\.\\s*length\\s*\\(\\s*\\)', message: 'Use o método `length()`.' },
      { pattern: '\\.\\s*toUpperCase\\s*\\(\\s*\\)', message: 'Use o método `toUpperCase()`.' },
      { pattern: '\\.\\s*charAt\\s*\\(', message: 'Use o método `charAt()`.' },
    ],
    tests: [
      { name: 'java é legal', stdin: 'java é legal\n', expected: '12\nJAVA É LEGAL\nj\n' },
      { name: 'Uma palavra', stdin: 'Objeto\n', expected: '6\nOBJETO\nO\n' },
    ],
  },
  {
    id: 'objetos-2',
    type: 'code',
    title: 'Um objeto com memória',
    prompt:
      'Crie um `StringBuilder` vazio e acrescente a ele com `append`, **em três chamadas**, os textos `um`, `-dois` e `-tres`. Depois imprima o conteúdo e seu comprimento.\n\n```text\num-dois-tres\n12\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();

    }
}
`,
    hint: 'Três linhas `sb.append("...");` e depois `System.out.println(sb);` e `System.out.println(sb.length());`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        sb.append("um");
        sb.append("-dois");
        sb.append("-tres");
        System.out.println(sb);
        System.out.println(sb.length());
    }
}
`,
    require: [{ pattern: 'append[\\s\\S]*append[\\s\\S]*append', message: 'Use `append` três vezes.' }],
    forbid: [{ pattern: '"um-dois-tres"', message: 'Não escreva o texto completo à mão: construa-o com `append`.' }],
    tests: [{ name: 'Constrói o texto', expected: 'um-dois-tres\n12\n' }],
  },
  {
    id: 'objetos-3',
    type: 'code',
    title: 'Em cadeia',
    prompt:
      'O programa lê uma linha com espaços sobrando no começo e no final. **Em uma única instrução**, encadeando métodos, tire esses espaços (`trim()`), passe-a para minúsculas (`toLowerCase()`) e imprima-a entre colchetes.\n\nPara a entrada `   OLÁ Mundo   `:\n\n```text\n[olá mundo]\n```',
    starter,
    hint: '`"[" + texto.trim().toLowerCase() + "]"`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        System.out.println("[" + texto.trim().toLowerCase() + "]");
    }
}
`,
    require: [
      { pattern: '\\.\\s*trim\\s*\\(\\s*\\)', message: 'Use `trim()`.' },
      { pattern: '\\.\\s*toLowerCase\\s*\\(\\s*\\)', message: 'Use `toLowerCase()`.' },
    ],
    tests: [
      { name: 'Com espaços', stdin: '   OLÁ Mundo   \n', expected: '[olá mundo]\n' },
      { name: 'Sem espaços', stdin: 'Java\n', expected: '[java]\n' },
    ],
  },
  {
    id: 'objetos-4',
    type: 'quiz',
    title: 'Classe ou objeto',
    prompt: 'Em `String cidade = "Recife";`, o que é `String` e o que é `"Recife"`?',
    options: [
      '`String` é um objeto e `"Recife"` é sua classe',
      '`String` é a classe e `"Recife"` é um objeto (uma instância) dessa classe',
      'Os dois são tipos primitivos',
      '`String` é um método e `"Recife"` seu argumento',
    ],
    answer: 1,
    explanation: 'A classe é o molde e o tipo da variável; o objeto é um exemplar concreto criado a partir dela.',
  },
  {
    id: 'objetos-5',
    type: 'quiz',
    title: 'Estático ou de instância',
    prompt: 'Qual destas chamadas é a um método **estático**?',
    options: ['`nome.length()`', '`teclado.nextInt()`', '`Math.max(4, 9)`', '`texto.toUpperCase()`'],
    answer: 2,
    explanation: 'Um método estático é chamado sobre a classe (`Math`), não sobre um objeto. As outras três são chamadas sobre variáveis que guardam objetos.',
  },
];
