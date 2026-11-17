import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'valor-1',
    type: 'code',
    title: 'O desconto que não é aplicado',
    prompt:
      'O método `aplicarDesconto` tenta baixar o preço em 10 reais, mas como recebe uma cópia, `main` continua vendo o preço original. Corrija-o fazendo com que o método **devolva** o preço novo e que `main` o guarde.\n\nPara a entrada `50`:\n\n```text\nPreço final: 40\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int preco = teclado.nextInt();

        aplicarDesconto(preco);

        System.out.println("Preço final: " + preco);
    }

    static void aplicarDesconto(int preco) {
        preco = preco - 10;
    }
}
`,
    hint: 'Troque `void` por `int`, devolva `preco - 10` e em `main` escreva `preco = aplicarDesconto(preco);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int preco = teclado.nextInt();

        preco = aplicarDesconto(preco);

        System.out.println("Preço final: " + preco);
    }

    static int aplicarDesconto(int preco) {
        return preco - 10;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+aplicarDesconto\\s*\\(', message: 'O método `aplicarDesconto` deve devolver um `int`.' },
      { pattern: '=\\s*aplicarDesconto\\s*\\(', message: 'Guarde em `main` o valor que o método devolve.' },
    ],
    tests: [
      { name: 'De 50 para 40', stdin: '50\n', expected: 'Preço final: 40\n' },
      { name: 'De 10 para 0', stdin: '10\n', expected: 'Preço final: 0\n' },
    ],
  },
  {
    id: 'valor-2',
    type: 'code',
    title: 'Subir de nível',
    prompt:
      'Defina o método `static int subirNivel(int nivel)`, que devolve o nível seguinte, **com um máximo de 10** (se já estiver em 10, fica em 10). O `main` o chama três vezes seguidas.\n\nPara a entrada `8`:\n\n```text\n9\n10\n10\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nivel = teclado.nextInt();

        for (int i = 0; i < 3; i++) {
            nivel = subirNivel(nivel);
            System.out.println(nivel);
        }
    }

    // Defina aqui o método subirNivel

}
`,
    hint: 'Se `nivel` for menor que 10, devolva `nivel + 1`; senão, devolva 10.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int nivel = teclado.nextInt();

        for (int i = 0; i < 3; i++) {
            nivel = subirNivel(nivel);
            System.out.println(nivel);
        }
    }

    static int subirNivel(int nivel) {
        if (nivel < 10) {
            return nivel + 1;
        }
        return 10;
    }
}
`,
    require: [{ pattern: 'static\\s+int\\s+subirNivel\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Defina `static int subirNivel(int nivel)`.' }],
    tests: [
      { name: 'A partir de 8', stdin: '8\n', expected: '9\n10\n10\n' },
      { name: 'A partir de 1', stdin: '1\n', expected: '2\n3\n4\n' },
      { name: 'A partir de 10', stdin: '10\n', expected: '10\n10\n10\n' },
    ],
  },
  {
    id: 'valor-3',
    type: 'quiz',
    title: 'Primitivo por valor',
    prompt:
      'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int n = 5;\n        triplicar(n);\n        System.out.println(n);\n    }\n\n    static void triplicar(int n) {\n        n = n * 3;\n    }\n}\n```',
    options: ['`15`', '`5`', '`8`', 'Não compila'],
    answer: 1,
    explanation: 'O parâmetro `n` é uma cópia: a cópia é triplicada e desaparece ao terminar o método. A variável de `main` não muda.',
  },
  {
    id: 'valor-4',
    type: 'quiz',
    title: 'Dentro do objeto',
    prompt:
      'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int[] dados = {1, 2, 3};\n        mudar(dados);\n        System.out.println(dados[0]);\n    }\n\n    static void mudar(int[] lista) {\n        lista[0] = 10;\n    }\n}\n```',
    options: ['`1`', '`10`', '`3`', 'Não compila'],
    answer: 1,
    explanation: 'A referência é copiada, mas as duas apontam para o mesmo array. O método modifica o conteúdo, e isso quem chama vê.',
  },
  {
    id: 'valor-5',
    type: 'quiz',
    title: 'Reatribuir a referência',
    prompt:
      'O que este programa imprime?\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        int[] dados = {1, 2, 3};\n        mudar(dados);\n        System.out.println(dados[0]);\n    }\n\n    static void mudar(int[] lista) {\n        lista = new int[] {7, 8, 9};\n    }\n}\n```',
    options: ['`1`', '`7`', '`9`', 'Não compila'],
    answer: 0,
    explanation: 'O método faz **a sua cópia** da referência apontar para um array novo. A variável `dados` de `main` continua apontando para o array original.',
  },
  {
    id: 'valor-6',
    type: 'quiz',
    title: 'A frase correta',
    prompt: 'Qual destas afirmações sobre Java é verdadeira?',
    options: [
      'Os primitivos são passados por valor e os objetos por referência',
      'Tudo é passado por valor; com os objetos, o valor copiado é a referência',
      'Tudo é passado por referência',
      'Depende de o método ser `static` ou não',
    ],
    answer: 1,
    explanation: 'Java só tem passagem por valor. Com os tipos referência, a referência é copiada, e por isso o método pode modificar o conteúdo do objeto, mas não mudar para onde a variável original aponta.',
  },
];
