import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'trazas-1',
    type: 'quiz',
    title: 'Teste de mesa de um laço',
    prompt:
      'Faça o teste de mesa à mão. O que este código imprime?\n\n```java\nint x = 1;\nint y = 20;\nwhile (x < y) {\n    x *= 2;\n    y -= 3;\n}\nSystem.out.println(x + " " + y);\n```',
    options: ['`8 11`', '`16 8`', '`16 11`', '`32 5`'],
    answer: 1,
    explanation: 'Voltas: (2, 17), (4, 14), (8, 11) e (16, 8). Com 16 e 8 a condição `x < y` já é falsa.',
  },
  {
    id: 'trazas-2',
    type: 'code',
    title: 'A média que não sai',
    prompt:
      'Este programa lê uma quantidade de notas e depois as notas, e deveria imprimir a média com duas casas decimais. Ele tem **dois erros lógicos**. Encontre-os com um teste de mesa e corrija-os.\n\nPara a entrada:\n\n```text\n4\n5 6 8 7\n```\n\na saída correta é:\n\n```text\nMédia: 6,50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();

        for (int i = 0; i < quantidade; i++) {
            int soma = 0;
            soma += teclado.nextInt();
        }

        double media = soma / quantidade;
        System.out.printf("Média: %.2f%n", media);
    }
}
`,
    hint: 'O acumulador é declarado dentro do laço (é reiniciado a cada volta e não existe fora dele), e a média é calculada com uma divisão inteira.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int quantidade = teclado.nextInt();

        int soma = 0;
        for (int i = 0; i < quantidade; i++) {
            soma += teclado.nextInt();
        }

        double media = (double) soma / quantidade;
        System.out.printf("Média: %.2f%n", media);
    }
}
`,
    tests: [
      { name: 'Quatro notas', stdin: '4\n5 6 8 7\n', expected: 'Média: 6,50\n' },
      { name: 'Média com decimais', stdin: '3\n7 8 10\n', expected: 'Média: 8,33\n' },
      { name: 'Uma nota', stdin: '1\n9\n', expected: 'Média: 9,00\n' },
    ],
  },
  {
    id: 'trazas-3',
    type: 'code',
    title: 'Contar as vogais... digo, os pares',
    prompt:
      'O programa lê números até chegar um `0` e deveria contar quantos são **pares** (sem contar o zero final). Compila, mas o resultado está errado. Depure-o.\n\nPara a entrada `4 7 10 3 8 0`:\n\n```text\nPares: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int pares = 0;

        int numero = teclado.nextInt();
        while (numero != 0) {
            if (numero % 2 == 1) {
                pares++;
            }
            numero = teclado.nextInt();
        }

        System.out.println("Pares: " + pares + 1);
    }
}
`,
    hint: 'Há duas falhas: a condição do `if` conta os ímpares, e no `println` o `+ 1` é concatenado como texto.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int pares = 0;

        int numero = teclado.nextInt();
        while (numero != 0) {
            if (numero % 2 == 0) {
                pares++;
            }
            numero = teclado.nextInt();
        }

        System.out.println("Pares: " + pares);
    }
}
`,
    tests: [
      { name: 'Três pares', stdin: '4 7 10 3 8 0\n', expected: 'Pares: 3\n' },
      { name: 'Nenhum', stdin: '1 3 5 0\n', expected: 'Pares: 0\n' },
      { name: 'Sem dados', stdin: '0\n', expected: 'Pares: 0\n' },
      { name: 'Com negativos', stdin: '-4 -3 6 0\n', expected: 'Pares: 2\n' },
    ],
  },
  {
    id: 'trazas-4',
    type: 'code',
    title: 'O ponto e vírgula traiçoeiro',
    prompt:
      'Este programa deveria imprimir os números de 1 a `n` e depois `Fim`, mas imprime algo muito diferente. Encontre a falha (é **um único caractere**) e corrija-a.\n\nPara a entrada `3`:\n\n```text\n1\n2\n3\nFim\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int i;

        for (i = 1; i <= n; i++); {
            System.out.println(i);
        }

        System.out.println("Fim");
    }
}
`,
    hint: 'Olhe logo depois do parêntese do `for`: esse ponto e vírgula é o corpo (vazio) do laço.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int i;

        for (i = 1; i <= n; i++) {
            System.out.println(i);
        }

        System.out.println("Fim");
    }
}
`,
    require: [{ pattern: '\\bfor\\b', message: 'Mantenha o laço `for`.' }],
    tests: [
      { name: 'Até 3', stdin: '3\n', expected: '1\n2\n3\nFim\n' },
      { name: 'Até 1', stdin: '1\n', expected: '1\nFim\n' },
    ],
  },
  {
    id: 'trazas-5',
    type: 'quiz',
    title: 'Que tipo de erro',
    prompt:
      'Um programa calcula o preço com imposto multiplicando por `0.21` em vez de por `1.21`. Compila e é executado sem exceções, mas os preços saem errados. Que tipo de erro é?',
    options: ['De compilação', 'De execução', 'Lógico', 'Não é um erro: o programa termina bem'],
    answer: 2,
    explanation: 'O compilador e a JVM não sabem o que você queria calcular: um resultado errado sem nenhum aviso é um erro lógico, e só é detectado conferindo os resultados.',
  },
  {
    id: 'trazas-6',
    type: 'quiz',
    title: 'O depurador',
    prompt: 'Para que serve um ponto de parada (*breakpoint*) em um depurador?',
    options: [
      'Para apagar uma linha que dá erro',
      'Para interromper a execução em uma linha e poder inspecionar as variáveis',
      'Para que o programa seja executado mais rápido',
      'Para corrigir automaticamente os erros lógicos',
    ],
    answer: 1,
    explanation: 'O depurador não corrige nada: ele interrompe o programa onde você mandar para que você veja os valores das variáveis e avance passo a passo.',
  },
];
