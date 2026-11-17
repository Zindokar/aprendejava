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
    id: 'switch-1',
    type: 'code',
    title: 'O cardápio da lanchonete',
    prompt:
      'Leia um número de opção e mostre o produto com um `switch`:\n\n- `1` → `Café`\n- `2` → `Chá`\n- `3` → `Suco`\n- qualquer outro → `Opção inválida`\n\nPara a entrada `2`:\n\n```text\nChá\n```',
    starter,
    hint: 'Um `case` por opção e um `default` para o resto: `case 1 -> System.out.println("Café");`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int opcao = teclado.nextInt();
        switch (opcao) {
            case 1 -> System.out.println("Café");
            case 2 -> System.out.println("Chá");
            case 3 -> System.out.println("Suco");
            default -> System.out.println("Opção inválida");
        }
    }
}
`,
    require: [{ pattern: '\\bswitch\\b', message: 'Resolva com `switch`.' }],
    tests: [
      { name: 'Opção 2', stdin: '2\n', expected: 'Chá\n' },
      { name: 'Opção 1', stdin: '1\n', expected: 'Café\n' },
      { name: 'Opção 3', stdin: '3\n', expected: 'Suco\n' },
      { name: 'Opção inexistente', stdin: '9\n', expected: 'Opção inválida\n' },
    ],
  },
  {
    id: 'switch-2',
    type: 'code',
    title: 'Dias do mês',
    prompt:
      'Leia o número de um mês (1 a 12) e imprima quantos dias ele tem, usando uma **expressão `switch`** que devolva o valor. Fevereiro tem 28. Se o mês não existir, imprima `Mês inválido`.\n\nPara a entrada `9`:\n\n```text\n30 dias\n```',
    starter,
    hint: 'Agrupe valores: `case 4, 6, 9, 11 -> 30;`. Para o mês inválido você pode devolver 0 no `default` e verificar depois com um `if`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int mes = teclado.nextInt();
        int dias = switch (mes) {
            case 1, 3, 5, 7, 8, 10, 12 -> 31;
            case 4, 6, 9, 11 -> 30;
            case 2 -> 28;
            default -> 0;
        };
        if (dias == 0) {
            System.out.println("Mês inválido");
        } else {
            System.out.println(dias + " dias");
        }
    }
}
`,
    require: [{ pattern: '\\bswitch\\b', message: 'Resolva com `switch`.' }],
    tests: [
      { name: 'Setembro', stdin: '9\n', expected: '30 dias\n' },
      { name: 'Fevereiro', stdin: '2\n', expected: '28 dias\n' },
      { name: 'Dezembro', stdin: '12\n', expected: '31 dias\n' },
      { name: 'Mês 13', stdin: '13\n', expected: 'Mês inválido\n' },
    ],
  },
  {
    id: 'switch-3',
    type: 'code',
    title: 'O break que falta',
    prompt:
      'Este `switch` clássico tem uma falha de *fall-through*: para a entrada `1` ele imprime várias linhas. Corrija-o **sem mudar para a forma com setas** para que imprima apenas a medalha correspondente:\n\n```text\nOuro\n```\n\n(`2` → `Prata`, `3` → `Bronze`, outro → `Sem medalha`).',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int posicao = teclado.nextInt();

        switch (posicao) {
            case 1:
                System.out.println("Ouro");
            case 2:
                System.out.println("Prata");
            case 3:
                System.out.println("Bronze");
            default:
                System.out.println("Sem medalha");
        }
    }
}
`,
    hint: 'Cada caso precisa terminar em `break;` para que a execução não continue pelos seguintes.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int posicao = teclado.nextInt();

        switch (posicao) {
            case 1:
                System.out.println("Ouro");
                break;
            case 2:
                System.out.println("Prata");
                break;
            case 3:
                System.out.println("Bronze");
                break;
            default:
                System.out.println("Sem medalha");
        }
    }
}
`,
    require: [{ pattern: '\\bbreak\\b', message: 'Use `break` para cortar a queda entre casos.' }],
    forbid: [{ pattern: '->', message: 'Neste exercício mantenha o `switch` clássico, com dois-pontos.' }],
    tests: [
      { name: 'Primeiro lugar', stdin: '1\n', expected: 'Ouro\n' },
      { name: 'Segundo lugar', stdin: '2\n', expected: 'Prata\n' },
      { name: 'Terceiro lugar', stdin: '3\n', expected: 'Bronze\n' },
      { name: 'Quarto lugar', stdin: '4\n', expected: 'Sem medalha\n' },
    ],
  },
  {
    id: 'switch-4',
    type: 'quiz',
    title: 'Queda livre',
    prompt:
      'O que este código imprime?\n\n```java\nint n = 2;\nswitch (n) {\n    case 1: System.out.print("A");\n    case 2: System.out.print("B");\n    case 3: System.out.print("C");\n        break;\n    default: System.out.print("D");\n}\n```',
    options: ['`B`', '`BC`', '`BCD`', '`ABC`'],
    answer: 1,
    explanation: 'Entra pelo `case 2`, imprime B e, como não há `break`, cai no `case 3` e imprime C. Ali, sim, há `break`.',
  },
  {
    id: 'switch-5',
    type: 'quiz',
    title: 'Quando não serve?',
    prompt: 'Em qual destes casos **não** é possível usar um `switch` sobre a variável?',
    options: [
      'Escolher uma mensagem conforme um `int opcao` que vale 1, 2 ou 3',
      'Escolher uma tarifa conforme um `double preco` comparado com intervalos',
      'Escolher uma ação conforme um `String comando`',
      'Escolher um texto conforme um `char letra`',
    ],
    answer: 1,
    explanation: '`switch` compara com valores concretos e não aceita `double`. Para intervalos e decimais se usa `if` / `else if`.',
  },
];
