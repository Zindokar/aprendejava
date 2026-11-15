import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'conversiones-1',
    type: 'code',
    title: 'A média que perde os decimais',
    prompt:
      'O programa deveria imprimir a média de quatro notas inteiras **com decimais**, mas imprime `6.0`. Corrija com um casting (sem mudar o tipo das variáveis) para que ele imprima:\n\n```text\nMédia: 6.5\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int soma = 5 + 6 + 8 + 7;
        int quantidade = 4;

        double media = soma / quantidade;

        System.out.println("Média: " + media);
    }
}
`,
    hint: 'Converta um dos operandos **antes** de dividir: `(double) soma / quantidade`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int soma = 5 + 6 + 8 + 7;
        int quantidade = 4;

        double media = (double) soma / quantidade;

        System.out.println("Média: " + media);
    }
}
`,
    require: [
      { pattern: '\\(\\s*double\\s*\\)', message: 'Use um casting `(double)`.' },
      { pattern: 'int\\s+soma\\b', message: 'Não mude o tipo de `soma`.' },
      { pattern: 'int\\s+quantidade\\b', message: 'Não mude o tipo de `quantidade`.' },
    ],
    tests: [{ name: 'A média conserva os decimais', expected: 'Média: 6.5\n' }],
  },
  {
    id: 'conversiones-2',
    type: 'code',
    title: 'Reais e centavos',
    prompt:
      'Um preço está guardado em centavos: `centavos = 1999`. Calcule e imprima:\n\n- os **reais inteiros** (um `int`), \n- o preço em reais **com decimais** (um `double`).\n\n```text\nReais inteiros: 19\nPreço: 19.99\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int centavos = 1999;

    }
}
`,
    hint: '`centavos / 100` é divisão inteira (19). Para os decimais, divida por `100.0` ou faça um casting para `double`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int centavos = 1999;
        int reais = centavos / 100;
        double preco = centavos / 100.0;
        System.out.println("Reais inteiros: " + reais);
        System.out.println("Preço: " + preco);
    }
}
`,
    require: [{ pattern: 'centavos\\s*/|/\\s*centavos|\\)\\s*centavos', message: 'Calcule os valores a partir da variável `centavos`.' }],
    tests: [{ name: 'Calcula reais e preço', expected: 'Reais inteiros: 19\nPreço: 19.99\n' }],
  },
  {
    id: 'conversiones-3',
    type: 'code',
    title: 'A letra seguinte',
    prompt:
      'A partir de `char letra = \'M\'`, imprima o código numérico dela e as duas letras seguintes do alfabeto, calculando-as com aritmética e casting:\n\n```text\n77\nN\nO\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        char letra = 'M';

    }
}
`,
    hint: 'Um `char` se converte sozinho para `int`. Para voltar a `char`: `(char) (letra + 1)`. Atenção aos parênteses.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        char letra = 'M';
        int codigo = letra;
        System.out.println(codigo);
        System.out.println((char) (letra + 1));
        System.out.println((char) (letra + 2));
    }
}
`,
    require: [{ pattern: '\\(\\s*char\\s*\\)', message: 'Use um casting `(char)` para obter as letras seguintes.' }],
    forbid: [{ pattern: "'N'|'O'|\"N\"|\"O\"", message: 'Não escreva as letras à mão: calcule-as a partir de `letra`.' }],
    tests: [{ name: 'Código e letras seguintes', expected: '77\nN\nO\n' }],
  },
  {
    id: 'conversiones-4',
    type: 'code',
    title: 'O ano que vem',
    prompt:
      'O ano atual chegou como texto: `String texto = "2025"`. Converta-o em número e mostre o ano seguinte:\n\n```text\nO ano que vem será 2026\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        String texto = "2025";

    }
}
`,
    hint: 'Converta com `Integer.parseInt(texto)`. Ao imprimir, coloque a soma entre parênteses para que não seja concatenada.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        String texto = "2025";
        int ano = Integer.parseInt(texto);
        System.out.println("O ano que vem será " + (ano + 1));
    }
}
`,
    require: [{ pattern: 'Integer\\s*\\.\\s*(parseInt|valueOf)', message: 'Converta o texto em número com `Integer.parseInt`.' }],
    forbid: [{ pattern: '2026', message: 'Não escreva 2026 à mão: calcule.' }],
    tests: [{ name: 'Calcula o ano seguinte', expected: 'O ano que vem será 2026\n' }],
  },
  {
    id: 'conversiones-5',
    type: 'quiz',
    title: 'Concatenar ou somar',
    prompt: 'O que `System.out.println(1 + 2 + "3" + 4 + 5);` imprime?',
    options: ['`15`', '`12345`', '`3345`', '`339`'],
    answer: 2,
    explanation: 'Da esquerda para a direita: `1 + 2` é uma soma (3); `3 + "3"` já concatena ("33"); a partir daí tudo é juntado: "334" e "3345".',
  },
  {
    id: 'conversiones-6',
    type: 'quiz',
    title: 'Compila?',
    prompt: 'Qual destas instruções **não compila**?',
    options: ['`double d = 5;`', '`int i = 5.0;`', '`long l = 5;`', '`int i = (int) 5.9;`'],
    answer: 1,
    explanation: 'De `double` para `int` pode haver perda de informação, então o Java exige um casting explícito.',
  },
];
