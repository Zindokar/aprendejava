import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'fases-1',
    type: 'code',
    title: 'Implementing a requirement',
    prompt:
      'Implement exactly this requirement for the Spanish identity number (DNI), including its edge cases:\n\n> **FR-07.** The system will calculate the check letter of a DNI from its number (between 0 and 99,999,999, both included): the letter is the one at position *number mod 23* in the string `TRWAGMYFPDXBNJZSQVHLCKE`. If the number is out of range, it will indicate that it isn\'t valid.\n\n`main` reads several numbers and shows, for each one, the complete DNI with 8 digits (with leading zeros) or `not valid`.\n\nFor the input `3 12345678 7 100000000`:\n\n```text\n12345678Z\n00000007F\nnot valid\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            long number = keyboard.nextLong();
            // Complete

        }
    }
}
`,
    hint: '`"TRWAGMYFPDXBNJZSQVHLCKE".charAt((int) (number % 23))` and, for the 8 digits, `String.format("%08d", number)`.',
    solution: java`
import java.util.Scanner;

public class Main {
    static final String LETTERS = "TRWAGMYFPDXBNJZSQVHLCKE";

    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        for (int i = 0; i < n; i++) {
            long number = keyboard.nextLong();
            if (number < 0 || number > 99_999_999) {
                System.out.println("not valid");
            } else {
                System.out.println(String.format("%08d", number) + LETTERS.charAt((int) (number % 23)));
            }
        }
    }
}
`,
    tests: [
      { name: 'Example', stdin: '3 12345678 7 100000000\n', expected: '12345678Z\n00000007F\nnot valid\n' },
      { name: 'Limits', stdin: '3 0 99999999 -1\n', expected: '00000000T\n99999999R\nnot valid\n' },
    ],
  },
  {
    id: 'fases-2',
    type: 'quiz',
    title: 'Functional or not',
    prompt: 'Which of these is a **non-functional** requirement?',
    options: [
      'The system will let the student check their marks',
      'The teacher will be able to export the marks to a spreadsheet',
      'Any query must respond in less than 2 seconds',
      'The system will calculate the average of each term',
    ],
    answer: 2,
    explanation: 'Non-functional requirements are quality constraints: performance, security, usability… The others describe what the system does.',
  },
  {
    id: 'fases-3',
    type: 'quiz',
    title: 'Order of the phases',
    prompt: 'In which phase are the system\'s architecture, its classes and the structure of the database decided?',
    options: ['Analysis', 'Design', 'Coding', 'Operation'],
    answer: 1,
    explanation: 'Analysis defines what the system must do; design, how it will be built.',
  },
  {
    id: 'fases-4',
    type: 'quiz',
    title: 'Types of maintenance',
    prompt: 'An application is modified because the tax regulations have changed. What type of maintenance is it?',
    options: ['Corrective', 'Adaptive', 'Perfective', 'Preventive'],
    answer: 1,
    explanation: 'The software didn\'t have an error: it adapts to a change in its environment.',
  },
  {
    id: 'fases-5',
    type: 'quiz',
    title: 'Verifying and validating',
    prompt: 'The application does exactly what the specification says, but the client discovers it\'s no use to them because the specification was badly conceived. What has failed?',
    options: ['Verification', 'Validation', 'Compilation', 'Coding'],
    answer: 1,
    explanation: 'The product has been built right (verified), but it isn\'t the right product (not validated).',
  },
  {
    id: 'fases-6',
    type: 'quiz',
    title: 'The longest phase',
    prompt: 'Over the life of an application, which phase usually consumes the most time and money?',
    options: ['Analysis', 'Coding', 'Testing', 'Maintenance'],
    answer: 3,
    explanation: 'An application is used and modified for years; maintenance usually far exceeds the initial development.',
  },
];
