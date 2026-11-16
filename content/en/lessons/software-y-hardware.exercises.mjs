import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sw-hw-1',
    type: 'code',
    title: 'Seeing the bits',
    prompt:
      'Read a non-negative integer and show its representation in **binary**, in **hexadecimal** and how many bits set to `1` it has. Use `Integer.toBinaryString`, `Integer.toHexString` and `Integer.bitCount`.\n\nFor the input `42`:\n\n```text\nBinary: 101010\nHexadecimal: 2a\nBits set to 1: 3\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

    }
}
`,
    hint: '`System.out.println("Binary: " + Integer.toBinaryString(n));` and the same with the other two methods.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();

        System.out.println("Binary: " + Integer.toBinaryString(n));
        System.out.println("Hexadecimal: " + Integer.toHexString(n));
        System.out.println("Bits set to 1: " + Integer.bitCount(n));
    }
}
`,
    tests: [
      { name: '42', stdin: '42\n', expected: 'Binary: 101010\nHexadecimal: 2a\nBits set to 1: 3\n' },
      { name: '255', stdin: '255\n', expected: 'Binary: 11111111\nHexadecimal: ff\nBits set to 1: 8\n' },
      { name: '0', stdin: '0\n', expected: 'Binary: 0\nHexadecimal: 0\nBits set to 1: 0\n' },
    ],
  },
  {
    id: 'sw-hw-2',
    type: 'quiz',
    title: 'Von Neumann\'s idea',
    prompt: 'What is the main feature of the Von Neumann architecture?',
    options: [
      'That the processor has several cores',
      'That the program and the data are stored together in the same memory',
      'That it doesn\'t need RAM',
      'That each program has its own processor',
    ],
    answer: 1,
    explanation: 'The program is also data stored in memory, which the CPU reads instruction by instruction.',
  },
  {
    id: 'sw-hw-3',
    type: 'quiz',
    title: 'Parts of the CPU',
    prompt: 'Which part of the CPU performs the arithmetic and logic operations?',
    options: ['The control unit', 'The ALU', 'The data bus', 'The RAM'],
    answer: 1,
    explanation: 'The ALU (arithmetic logic unit) calculates; the control unit directs the fetching and execution of instructions.',
  },
  {
    id: 'sw-hw-4',
    type: 'quiz',
    title: 'Types of software',
    prompt: 'A compiler, a debugger and an IDE are examples of…',
    options: ['System software', 'Application software', 'Programming software', 'Firmware'],
    answer: 2,
    explanation: 'They are tools for creating other programs.',
  },
  {
    id: 'sw-hw-5',
    type: 'quiz',
    title: 'Free and free of charge',
    prompt: 'Which of these statements is correct?',
    options: [
      'All free-of-charge software is free software',
      'Free software lets you study, modify and redistribute the program, and it can be sold',
      'Free software can\'t be used in companies',
      '*Freeware* gives access to the source code',
    ],
    answer: 1,
    explanation: 'Free refers to the user\'s freedoms, not to the price. *Freeware* costs nothing but is closed.',
  },
  {
    id: 'sw-hw-6',
    type: 'quiz',
    title: 'More than code',
    prompt: 'Besides the program, what is part of the software?',
    options: ['Only the executable code', 'The data, the configuration and the documentation', 'The processor', 'The network cables'],
    answer: 1,
    explanation: 'A program without configuration data or documentation is incomplete software.',
  },
];
