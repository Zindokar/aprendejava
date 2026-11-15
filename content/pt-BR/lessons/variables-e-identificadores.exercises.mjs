import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'variables-1',
    type: 'code',
    title: 'Apresente o seu personagem',
    prompt:
      'Declare uma variável `String nome` com o valor `"Link"` e uma variável `int nivel` com o valor `7`. Depois, usando as variáveis, imprima:\n\n```text\nLink está no nível 7\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Declare aqui as variáveis

        // Imprima a frase usando as variáveis

    }
}
`,
    hint: 'Concatene com `+`: `nome + " está no nível " + nivel`. Não esqueça os espaços dentro das aspas.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        String nome = "Link";
        int nivel = 7;
        System.out.println(nome + " está no nível " + nivel);
    }
}
`,
    require: [
      { pattern: 'String\\s+nome\\b', message: 'Declare uma variável `String nome`.' },
      { pattern: 'int\\s+nivel\\b', message: 'Declare uma variável `int nivel`.' },
      { pattern: 'nome\\s*\\+|\\+\\s*nome', message: 'Use a variável `nome` ao imprimir, não escreva o texto à mão.' },
    ],
    tests: [{ name: 'Imprime a apresentação', expected: 'Link está no nível 7\n' }],
  },
  {
    id: 'variables-2',
    type: 'code',
    title: 'O placar',
    prompt:
      'O placar começa em `0`. Modifique a variável `pontos` (sem criar outras) para que o programa imprima:\n\n```text\n0\n10\n25\n```\n\nPrimeiro some 10 e depois some 15 **ao valor que ela já tiver**.',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int pontos = 0;
        System.out.println(pontos);

        // Some 10 pontos

        System.out.println(pontos);

        // Some mais 15 pontos

        System.out.println(pontos);
    }
}
`,
    hint: 'Para somar ao valor atual: `pontos = pontos + 10;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int pontos = 0;
        System.out.println(pontos);

        pontos = pontos + 10;

        System.out.println(pontos);

        pontos = pontos + 15;

        System.out.println(pontos);
    }
}
`,
    require: [{ pattern: 'pontos\\s*(=\\s*pontos\\s*\\+|\\+=)', message: 'Some sobre o valor que `pontos` já tem (por exemplo `pontos = pontos + 10`).' }],
    tests: [{ name: 'O placar evolui 0 → 10 → 25', expected: '0\n10\n25\n' }],
  },
  {
    id: 'variables-3',
    type: 'code',
    title: 'Troca',
    prompt:
      'Troque os valores de `a` e `b` **sem escrever os números de novo**. Você vai precisar de uma terceira variável auxiliar. A saída deve ser:\n\n```text\na = 9\nb = 5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 9;

        // Troque aqui os valores

        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
`,
    hint: 'Se você fizer `a = b;`, perde o valor de `a`. Guarde-o antes em outra variável: `int aux = a;`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int a = 5;
        int b = 9;

        int aux = a;
        a = b;
        b = aux;

        System.out.println("a = " + a);
        System.out.println("b = " + b);
    }
}
`,
    forbid: [
      { pattern: '\\ba\\s*=\\s*9\\b', message: 'Não vale atribuir o 9 à mão: use as variáveis.' },
      { pattern: '\\bb\\s*=\\s*5\\b', message: 'Não vale atribuir o 5 à mão: use as variáveis.' },
    ],
    require: [{ pattern: '\\ba\\s*=\\s*b\\b', message: 'Em algum momento você terá que fazer `a = b;`.' }],
    tests: [{ name: 'Os valores ficam trocados', expected: 'a = 9\nb = 5\n' }],
  },
  {
    id: 'variables-4',
    type: 'code',
    title: 'Nomes ilegais',
    prompt:
      'Os identificadores deste programa descumprem as regras do Java. Renomeie-os (seguindo a convenção *lowerCamelCase*) para que ele compile e imprima:\n\n```text\n3 noites por 180 euros\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int 3noites = 3;
        int preco-total = 180;
        String class = " noites por ";

        System.out.println(3noites + class + preco-total + " euros");
    }
}
`,
    hint: 'Um identificador não pode começar por dígito, nem ter hifens, nem ser uma palavra reservada como `class`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int noites = 3;
        int precoTotal = 180;
        String texto = " noites por ";

        System.out.println(noites + texto + precoTotal + " euros");
    }
}
`,
    tests: [{ name: 'Compila e imprime a frase', expected: '3 noites por 180 euros\n' }],
  },
  {
    id: 'variables-5',
    type: 'quiz',
    title: 'O melhor nome',
    prompt: 'Qual destes identificadores é **válido** e ainda segue a **convenção** do Java para uma variável?',
    options: ['`Numero_De_Alunos`', '`numeroDeAlunos`', '`2alunos`', '`numero-alunos`'],
    answer: 1,
    explanation: 'As variáveis são escritas em lowerCamelCase. As outras opções ou não compilam ou não seguem a convenção.',
  },
];
