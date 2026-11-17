import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sw-hw-1',
    type: 'code',
    title: 'Ver os bits',
    prompt:
      'Leia um número inteiro não negativo e mostre a sua representação em **binário**, em **hexadecimal** e quantos bits em `1` ele tem. Use `Integer.toBinaryString`, `Integer.toHexString` e `Integer.bitCount`.\n\nPara a entrada `42`:\n\n```text\nBinário: 101010\nHexadecimal: 2a\nBits em 1: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

    }
}
`,
    hint: '`System.out.println("Binário: " + Integer.toBinaryString(n));` e o mesmo com os outros dois métodos.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        System.out.println("Binário: " + Integer.toBinaryString(n));
        System.out.println("Hexadecimal: " + Integer.toHexString(n));
        System.out.println("Bits em 1: " + Integer.bitCount(n));
    }
}
`,
    tests: [
      { name: '42', stdin: '42\n', expected: 'Binário: 101010\nHexadecimal: 2a\nBits em 1: 3\n' },
      { name: '255', stdin: '255\n', expected: 'Binário: 11111111\nHexadecimal: ff\nBits em 1: 8\n' },
      { name: '0', stdin: '0\n', expected: 'Binário: 0\nHexadecimal: 0\nBits em 1: 0\n' },
    ],
  },
  {
    id: 'sw-hw-2',
    type: 'quiz',
    title: 'A ideia de Von Neumann',
    prompt: 'Qual é a característica principal da arquitetura de Von Neumann?',
    options: [
      'Que o processador tem vários núcleos',
      'Que o programa e os dados são guardados juntos na mesma memória',
      'Que não precisa de memória RAM',
      'Que cada programa tem o seu próprio processador',
    ],
    answer: 1,
    explanation: 'O programa também é um dado armazenado na memória, que a CPU vai lendo instrução por instrução.',
  },
  {
    id: 'sw-hw-3',
    type: 'quiz',
    title: 'Partes da CPU',
    prompt: 'Qual parte da CPU realiza as operações aritméticas e lógicas?',
    options: ['A unidade de controle', 'A ULA', 'O barramento de dados', 'A memória RAM'],
    answer: 1,
    explanation: 'A ULA (unidade lógica e aritmética) calcula; a unidade de controle dirige a busca e a execução das instruções.',
  },
  {
    id: 'sw-hw-4',
    type: 'quiz',
    title: 'Tipos de software',
    prompt: 'Um compilador, um depurador e uma IDE são exemplos de software…',
    options: ['De sistema', 'De aplicação', 'De programação', 'Firmware'],
    answer: 2,
    explanation: 'São ferramentas para criar outros programas.',
  },
  {
    id: 'sw-hw-5',
    type: 'quiz',
    title: 'Livre e grátis',
    prompt: 'Qual destas afirmações está correta?',
    options: [
      'Todo software gratuito é software livre',
      'O software livre permite estudar, modificar e redistribuir o programa, e pode ser vendido',
      'O software livre não pode ser usado em empresas',
      'O *freeware* dá acesso ao código-fonte',
    ],
    answer: 1,
    explanation: 'Livre se refere às liberdades do usuário, não ao preço. O *freeware* é gratuito, mas fechado.',
  },
  {
    id: 'sw-hw-6',
    type: 'quiz',
    title: 'Mais que código',
    prompt: 'Além do programa, o que faz parte do software?',
    options: ['Só o código executável', 'Os dados, a configuração e a documentação', 'O processador', 'Os cabos de rede'],
    answer: 1,
    explanation: 'Um programa sem dados de configuração nem documentação é software incompleto.',
  },
];
