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
    id: 'regex-1',
    type: 'code',
    title: 'CEP',
    prompt:
      'O programa lê uma linha em `texto`. Usando `matches` e uma expressão regular, indique se é um CEP: **cinco dígitos, um hífen e três dígitos**.\n\nPara a entrada `01001-000`:\n\n```text\nVálido\n```\n\nCaso contrário, imprima `Inválido`.',
    starter,
    hint: 'O padrão é `\\\\d{5}-\\\\d{3}` (no código, com a barra dupla: `"\\\\d{5}-\\\\d{3}"`).',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        System.out.println(texto.matches("\\d{5}-\\d{3}") ? "Válido" : "Inválido");
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Use o método `matches` com uma expressão regular.' }],
    tests: [
      { name: 'CEP correto', stdin: '01001-000\n', expected: 'Válido\n' },
      { name: 'Sem hífen', stdin: '01001000\n', expected: 'Inválido\n' },
      { name: 'Com uma letra', stdin: '01001-00A\n', expected: 'Inválido\n' },
      { name: 'Falta um dígito', stdin: '0100-000\n', expected: 'Inválido\n' },
    ],
  },
  {
    id: 'regex-2',
    type: 'code',
    title: 'Placas Mercosul',
    prompt:
      'Uma placa no padrão Mercosul tem **três letras maiúsculas, um dígito, uma letra maiúscula e dois dígitos**, sem espaços. Leia uma linha e indique se ela é uma.\n\nPara a entrada `BRA2E19`:\n\n```text\nPlaca correta\n```\n\nCaso contrário, imprima `Placa incorreta`.',
    starter,
    hint: 'Três letras `[A-Z]{3}`, um dígito `\\\\d`, uma letra `[A-Z]` e dois dígitos `\\\\d{2}`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        if (texto.matches("[A-Z]{3}\\d[A-Z]\\d{2}")) {
            System.out.println("Placa correta");
        } else {
            System.out.println("Placa incorreta");
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Use o método `matches` com uma expressão regular.' }],
    tests: [
      { name: 'Correta', stdin: 'BRA2E19\n', expected: 'Placa correta\n' },
      { name: 'Letras minúsculas', stdin: 'bra2e19\n', expected: 'Placa incorreta\n' },
      { name: 'Faltam letras', stdin: 'BR2E19\n', expected: 'Placa incorreta\n' },
      { name: 'Com espaço', stdin: 'BRA 2E19\n', expected: 'Placa incorreta\n' },
      { name: 'Sobram dígitos', stdin: 'BRA2E195\n', expected: 'Placa incorreta\n' },
    ],
  },
  {
    id: 'regex-3',
    type: 'code',
    title: 'Só os números',
    prompt:
      'O programa lê um telefone escrito de qualquer jeito (com espaços, hífens, parênteses...). Com `replaceAll`, fique **só com os dígitos** e imprima-os junto com quantos são.\n\nPara a entrada `(+55) 11 91234-5678`:\n\n```text\n5511912345678\n13 dígitos\n```',
    starter,
    hint: '`texto.replaceAll("[^0-9]", "")` elimina tudo o que não for um dígito.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        String digitos = texto.replaceAll("[^0-9]", "");
        System.out.println(digitos);
        System.out.println(digitos.length() + " dígitos");
    }
}
`,
    require: [{ pattern: '\\.\\s*replaceAll\\s*\\(', message: 'Use `replaceAll` com uma expressão regular.' }],
    tests: [
      { name: 'Com prefixo e símbolos', stdin: '(+55) 11 91234-5678\n', expected: '5511912345678\n13 dígitos\n' },
      { name: 'Já limpo', stdin: '1133334444\n', expected: '1133334444\n10 dígitos\n' },
    ],
  },
  {
    id: 'regex-4',
    type: 'code',
    title: 'Contar palavras de verdade',
    prompt:
      'O programa lê uma frase em que pode haver **vários espaços seguidos** e espaços no começo e no final. Imprima quantas palavras ela tem, separando-as com `split` e uma expressão regular.\n\nPara a entrada `   o   rápido morcego    voa  `:\n\n```text\nPalavras: 4\n```',
    starter,
    hint: '`texto.trim().split("\\\\s+")`: tira os espaços das pontas e separa por um ou mais espaços.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.nextLine();
        String[] palavras = texto.trim().split("\\s+");
        System.out.println("Palavras: " + palavras.length);
    }
}
`,
    require: [{ pattern: '\\.\\s*split\\s*\\(', message: 'Use `split` com uma expressão regular.' }],
    tests: [
      { name: 'Espaços repetidos', stdin: '   o   rápido morcego    voa  \n', expected: 'Palavras: 4\n' },
      { name: 'Uma palavra', stdin: 'Java\n', expected: 'Palavras: 1\n' },
      { name: 'Frase normal', stdin: 'um dois tres\n', expected: 'Palavras: 3\n' },
    ],
  },
  {
    id: 'regex-5',
    type: 'quiz',
    title: 'Ler um padrão',
    prompt: 'Qual destes textos coincide com o padrão `[A-Z]{2}\\d{3}`?',
    options: ['`ab123`', '`AB12`', '`XY987`', '`XYZ98`'],
    answer: 2,
    explanation: 'O padrão pede exatamente duas letras maiúsculas seguidas de exatamente três dígitos.',
  },
  {
    id: 'regex-6',
    type: 'quiz',
    title: 'Quantificadores',
    prompt: 'O que o padrão `\\d+` significa?',
    options: ['Exatamente um dígito', 'Zero ou mais dígitos', 'Um ou mais dígitos', 'Um dígito seguido de um sinal de mais'],
    answer: 2,
    explanation: '`+` significa «uma ou mais vezes» o que está antes dele. «Zero ou mais» seria `*`, e um sinal de mais literal se escreveria `\\+`.',
  },
];
