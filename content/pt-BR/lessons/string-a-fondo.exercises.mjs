import { java } from '../../_helpers.mjs';

const starter = java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

    }
}
`;

export default [
  {
    id: 'string-1',
    type: 'code',
    title: 'A senha',
    prompt:
      'O programa lê uma palavra e deveria imprimir `Acesso permitido` se ela for `java` (em minúsculas) e `Acesso negado` caso contrário. Mas ele compara com `==` e sempre nega. Corrija-o.\n\nPara a entrada `java`:\n\n```text\nAcesso permitido\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String senha = teclado.next();

        if (senha == "java") {
            System.out.println("Acesso permitido");
        } else {
            System.out.println("Acesso negado");
        }
    }
}
`,
    hint: 'Textos se comparam com `equals`: `senha.equals("java")`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String senha = teclado.next();

        if (senha.equals("java")) {
            System.out.println("Acesso permitido");
        } else {
            System.out.println("Acesso negado");
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*equals\\s*\\(', message: 'Compare os textos com `equals`.' }],
    forbid: [{ pattern: '==\\s*"', message: 'Não compare textos com `==`.' }],
    tests: [
      { name: 'Senha correta', stdin: 'java\n', expected: 'Acesso permitido\n' },
      { name: 'Senha incorreta', stdin: 'python\n', expected: 'Acesso negado\n' },
      { name: 'Distingue maiúsculas', stdin: 'Java\n', expected: 'Acesso negado\n' },
    ],
  },
  {
    id: 'string-2',
    type: 'code',
    title: 'Contar vogais',
    prompt:
      'Leia uma linha de texto e conte quantas **vogais** (a, e, i, o, u, maiúsculas ou minúsculas, sem acentos) ela contém.\n\nPara a entrada `Programar em Java`:\n\n```text\nVogais: 6\n```',
    starter,
    hint: 'Passe o texto para minúsculas, percorra-o com um `for` e `charAt(i)`, e verifique se cada caractere é uma das cinco vogais. Os `char`, sim, se comparam com `==`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine().toLowerCase();
        int vogais = 0;
        for (int i = 0; i < texto.length(); i++) {
            char c = texto.charAt(i);
            if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
                vogais++;
            }
        }
        System.out.println("Vogais: " + vogais);
    }
}
`,
    tests: [
      { name: 'Programar em Java', stdin: 'Programar em Java\n', expected: 'Vogais: 6\n' },
      { name: 'Em maiúsculas', stdin: 'AEIOU\n', expected: 'Vogais: 5\n' },
      { name: 'Sem vogais', stdin: 'xyz 123\n', expected: 'Vogais: 0\n' },
    ],
  },
  {
    id: 'string-3',
    type: 'code',
    title: 'Usuário e domínio',
    prompt:
      'Leia um endereço de e-mail. Se ele não contiver uma arroba, imprima `E-mail inválido`. Se contiver, imprima separadamente o usuário e o domínio.\n\nPara a entrada `ada@exemplo.com`:\n\n```text\nUsuário: ada\nDomínio: exemplo.com\n```',
    starter,
    hint: '`indexOf("@")` devolve a posição da arroba, ou `-1` se não estiver. Use `substring(0, pos)` e `substring(pos + 1)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String email = teclado.nextLine();
        int pos = email.indexOf("@");
        if (pos == -1) {
            System.out.println("E-mail inválido");
        } else {
            System.out.println("Usuário: " + email.substring(0, pos));
            System.out.println("Domínio: " + email.substring(pos + 1));
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*substring\\s*\\(|\\.\\s*split\\s*\\(', message: 'Extraia as partes com `substring` (ou `split`).' }],
    tests: [
      { name: 'E-mail válido', stdin: 'ada@exemplo.com\n', expected: 'Usuário: ada\nDomínio: exemplo.com\n' },
      { name: 'Sem arroba', stdin: 'ada.exemplo.com\n', expected: 'E-mail inválido\n' },
      { name: 'Outro e-mail', stdin: 'alan.turing@uni.edu\n', expected: 'Usuário: alan.turing\nDomínio: uni.edu\n' },
    ],
  },
  {
    id: 'string-4',
    type: 'code',
    title: 'É um palíndromo?',
    prompt:
      'Um **palíndromo** se lê igual de frente para trás e de trás para frente. Leia uma palavra e indique se ela é um, sem distinguir maiúsculas de minúsculas.\n\nPara a entrada `Arara`:\n\n```text\nÉ um palíndromo\n```\n\nCaso contrário, imprima `Não é um palíndromo`.',
    starter,
    hint: 'Passe a palavra para minúsculas, inverta-a com `new StringBuilder(palavra).reverse().toString()` e compare com `equals`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String palavra = teclado.next().toLowerCase();
        String invertida = new StringBuilder(palavra).reverse().toString();
        if (palavra.equals(invertida)) {
            System.out.println("É um palíndromo");
        } else {
            System.out.println("Não é um palíndromo");
        }
    }
}
`,
    tests: [
      { name: 'Arara', stdin: 'Arara\n', expected: 'É um palíndromo\n' },
      { name: 'Java', stdin: 'Java\n', expected: 'Não é um palíndromo\n' },
      { name: 'Uma letra', stdin: 'a\n', expected: 'É um palíndromo\n' },
      { name: 'Radar', stdin: 'radar\n', expected: 'É um palíndromo\n' },
    ],
  },
  {
    id: 'string-5',
    type: 'code',
    title: 'O texto que não muda',
    prompt:
      'O programa deveria limpar o nome (tirar os espaços das pontas e passá-lo para maiúsculas), mas o imprime do jeito que chega. Corrija-o.\n\nPara a entrada `  ada lovelace  `:\n\n```text\n[ADA LOVELACE]\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nome = teclado.nextLine();

        nome.trim();
        nome.toUpperCase();

        System.out.println("[" + nome + "]");
    }
}
`,
    hint: 'As `String` são imutáveis: guarde o resultado, `nome = nome.trim();`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nome = teclado.nextLine();

        nome = nome.trim();
        nome = nome.toUpperCase();

        System.out.println("[" + nome + "]");
    }
}
`,
    tests: [
      { name: 'Com espaços', stdin: '  ada lovelace  \n', expected: '[ADA LOVELACE]\n' },
      { name: 'Já limpo', stdin: 'ALAN\n', expected: '[ALAN]\n' },
    ],
  },
  {
    id: 'string-6',
    type: 'quiz',
    title: 'substring',
    prompt: 'O que `"Programação".substring(3, 7)` devolve?',
    options: ['`"gram"`', '`"grama"`', '`"ogra"`', '`"gra"`'],
    answer: 0,
    explanation: 'Começa na posição 3 (o `g`) e termina **antes** da 7: quatro caracteres, `gram`.',
  },
];
