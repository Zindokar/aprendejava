import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'operadores-1',
    type: 'code',
    title: 'De segundos a minutos',
    prompt:
      'Uma música dura `duracao = 215` segundos. Declare uma **constante** `SEGUNDOS_POR_MINUTO` e calcule com `/` e `%` os minutos e os segundos. Imprima:\n\n```text\n3 min 35 s\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int duracao = 215;

        // Declare a constante e calcule minutos e segundos

    }
}
`,
    hint: 'A divisão inteira dá os minutos completos e o resto (`%`) dá os segundos que sobram.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int duracao = 215;

        final int SEGUNDOS_POR_MINUTO = 60;
        int minutos = duracao / SEGUNDOS_POR_MINUTO;
        int segundos = duracao % SEGUNDOS_POR_MINUTO;
        System.out.println(minutos + " min " + segundos + " s");
    }
}
`,
    require: [
      { pattern: 'final\\s+int\\s+SEGUNDOS_POR_MINUTO\\b', message: 'Declare a constante `final int SEGUNDOS_POR_MINUTO`.' },
      { pattern: '%', message: 'Use o operador `%` para obter os segundos que sobram.' },
    ],
    tests: [{ name: 'Converte 215 segundos', expected: '3 min 35 s\n' }],
  },
  {
    id: 'operadores-2',
    type: 'code',
    title: 'Os algarismos de um número',
    prompt:
      'Dado `numero = 472`, obtenha os três algarismos usando apenas `/` e `%`, e imprima:\n\n```text\nCentenas: 4\nDezenas: 7\nUnidades: 2\n```\n\nO seu programa deve continuar funcionando se o valor de `numero` for trocado por qualquer outro de três algarismos.',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int numero = 472;

    }
}
`,
    hint: '`numero % 10` dá as unidades. `numero / 10` «tira» o último algarismo. `numero / 100` dá as centenas.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int numero = 472;
        int centenas = numero / 100;
        int dezenas = numero / 10 % 10;
        int unidades = numero % 10;
        System.out.println("Centenas: " + centenas);
        System.out.println("Dezenas: " + dezenas);
        System.out.println("Unidades: " + unidades);
    }
}
`,
    require: [
      { pattern: 'numero\\s*%', message: 'Use `%` sobre `numero` para separar os algarismos.' },
      { pattern: 'numero\\s*/', message: 'Use `/` sobre `numero` para separar os algarismos.' },
    ],
    tests: [{ name: 'Separa os algarismos de 472', expected: 'Centenas: 4\nDezenas: 7\nUnidades: 2\n' }],
  },
  {
    id: 'operadores-3',
    type: 'code',
    title: 'Atalhos de atribuição',
    prompt:
      'Partindo de `energia = 50`, aplique **nesta ordem**, usando os operadores abreviados:\n\n1. Some 30 (`+=`)\n2. Divida por 4 (`/=`)\n3. Subtraia 1 (`--`)\n4. Multiplique por 3 (`*=`)\n\nImprima o resultado final:\n\n```text\n57\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int energia = 50;

        System.out.println(energia);
    }
}
`,
    hint: '50 + 30 = 80 → 80 / 4 = 20 → 20 - 1 = 19 → 19 * 3 = 57.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int energia = 50;
        energia += 30;
        energia /= 4;
        energia--;
        energia *= 3;
        System.out.println(energia);
    }
}
`,
    require: [
      { pattern: '\\+=', message: 'Use `+=`.' },
      { pattern: '/=', message: 'Use `/=`.' },
      { pattern: '--', message: 'Use `--`.' },
      { pattern: '\\*=', message: 'Use `*=`.' },
    ],
    tests: [{ name: 'Resultado final', expected: '57\n' }],
  },
  {
    id: 'operadores-4',
    type: 'code',
    title: 'Ano bissexto',
    prompt:
      'Um ano é **bissexto** se é divisível por 4 e não por 100, ou então se é divisível por 400. Guarde na variável `boolean ehBissexto` o resultado dessa condição para `ano`, usando `&&`, `||` e `%`.\n\nPara `ano = 2024` deve imprimir:\n\n```text\n2024 bissexto: true\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        int ano = 2024;

        boolean ehBissexto = false; // troque false pela condição

        System.out.println(ano + " bissexto: " + ehBissexto);
    }
}
`,
    hint: '«Divisível por 4» se escreve `ano % 4 == 0`. Use parênteses para agrupar a parte do `&&`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        int ano = 2024;

        boolean ehBissexto = (ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0;

        System.out.println(ano + " bissexto: " + ehBissexto);
    }
}
`,
    require: [
      { pattern: '&&', message: 'Use o operador `&&`.' },
      { pattern: '\\|\\|', message: 'Use o operador `||`.' },
      { pattern: 'ano\\s*%\\s*400', message: 'Falta verificar se é divisível por 400.' },
    ],
    forbid: [{ pattern: 'ehBissexto\\s*=\\s*true\\s*;', message: 'Não atribua `true` diretamente: escreva a condição.' }],
    tests: [{ name: '2024 é bissexto', expected: '2024 bissexto: true\n' }],
  },
  {
    id: 'operadores-5',
    type: 'quiz',
    title: 'Divisão inteira',
    prompt: 'Que valor fica guardado em `media`?\n\n```java\nint soma = 15;\ndouble media = soma / 2;\n```',
    options: ['`7.5`', '`7.0`', '`8.0`', 'Não compila'],
    answer: 1,
    explanation: '`soma / 2` é uma divisão entre inteiros: dá 7. Depois esse 7 é guardado em um `double` como 7.0. O tipo da variável de destino não muda como a operação é feita.',
  },
  {
    id: 'operadores-6',
    type: 'quiz',
    title: 'Precedência',
    prompt: 'Qual é o resultado de `10 - 2 * 3 + 8 / 4`?',
    options: ['`26`', '`8`', '`6`', '`4`'],
    answer: 2,
    explanation: 'Primeiro `2 * 3 = 6` e `8 / 4 = 2`; depois, da esquerda para a direita: `10 - 6 + 2 = 6`.',
  },
];
