import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'compilador-1',
    type: 'code',
    title: 'A miniature lexical analyser',
    prompt:
      'The first phase of a compiler splits the text into **tokens**. Write a very simple lexical analyser for arithmetic expressions: go through the line character by character and show each token on a line, with its type:\n\n- A sequence of consecutive digits is a `NUMBER`.\n- A sequence of consecutive letters is an `IDENT` (identifier).\n- `+ - * / ( ) =` are `OPERATOR`.\n- Spaces are ignored.\n\nFor the input `total = 12*(price+3)`:\n\n```text\nIDENT total\nOPERATOR =\nNUMBER 12\nOPERATOR *\nOPERATOR (\nIDENT price\nOPERATOR +\nNUMBER 3\nOPERATOR )\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String line = keyboard.nextLine();

    }
}
`,
    hint: 'Use an index `i`. If `line.charAt(i)` is a digit, move another index `j` forward while there are still digits and show `line.substring(i, j)`; the same with letters (`Character.isLetter`). If it is an operator, show it and move forward one.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String line = keyboard.nextLine();

        int i = 0;
        while (i < line.length()) {
            char c = line.charAt(i);
            if (Character.isDigit(c)) {
                int j = i;
                while (j < line.length() && Character.isDigit(line.charAt(j))) {
                    j++;
                }
                System.out.println("NUMBER " + line.substring(i, j));
                i = j;
            } else if (Character.isLetter(c)) {
                int j = i;
                while (j < line.length() && Character.isLetter(line.charAt(j))) {
                    j++;
                }
                System.out.println("IDENT " + line.substring(i, j));
                i = j;
            } else {
                if ("+-*/()=".indexOf(c) >= 0) {
                    System.out.println("OPERATOR " + c);
                }
                i++;
            }
        }
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'total = 12*(price+3)\n', expected: 'IDENT total\nOPERATOR =\nNUMBER 12\nOPERATOR *\nOPERATOR (\nIDENT price\nOPERATOR +\nNUMBER 3\nOPERATOR )\n' },
      { name: 'Without spaces', stdin: 'a=b/250\n', expected: 'IDENT a\nOPERATOR =\nIDENT b\nOPERATOR /\nNUMBER 250\n' },
      { name: 'Just a number', stdin: '  2025  \n', expected: 'NUMBER 2025\n' },
    ],
  },
  {
    id: 'compilador-2',
    type: 'quiz',
    title: 'Compiler phases',
    prompt: 'In which phase of the compiler is the error in `int age = "twenty";` detected?',
    options: ['Lexical analysis', 'Syntax analysis', 'Semantic analysis', 'Optimisation'],
    answer: 2,
    explanation: 'The tokens and the structure are correct; the problem is that the types aren\'t compatible, and that\'s checked by semantic analysis.',
  },
  {
    id: 'compilador-3',
    type: 'quiz',
    title: 'Compiling or interpreting',
    prompt: 'What is an advantage of an **interpreter** over a compiler?',
    options: [
      'The program runs faster',
      'All errors are detected before running',
      'The same source code runs on any platform with an interpreter, without generating executables',
      'You don\'t need anything installed to run it',
    ],
    answer: 2,
    explanation: 'In exchange, execution is slower and errors appear when the failing line is reached.',
  },
  {
    id: 'compilador-4',
    type: 'quiz',
    title: 'The JIT',
    prompt: 'What does the JVM\'s JIT compiler do?',
    options: [
      'It compiles the `.java` into `.class`',
      'It translates into native machine code, during execution, the most used parts of the bytecode',
      'It removes the objects that are no longer used',
      'It checks that the bytecode hasn\'t been tampered with',
    ],
    answer: 1,
    explanation: 'Going from `.java` to `.class` is done by `javac`; freeing memory, by the garbage collector; verifying, by the verifier.',
  },
  {
    id: 'compilador-5',
    type: 'quiz',
    title: 'JDK, JRE and JVM',
    prompt: 'What does the **JDK** include that the runtime environment (JRE) doesn\'t?',
    options: [
      'The virtual machine',
      'The standard libraries',
      'The development tools, such as the `javac` compiler',
      'The garbage collector',
    ],
    answer: 2,
    explanation: 'The JDK is the JRE plus the tools for creating programs: `javac`, `jar`, `javadoc`, the debugger…',
  },
  {
    id: 'compilador-6',
    type: 'quiz',
    title: 'Memory in Java',
    prompt: 'Who frees the memory of the objects that are no longer used in a Java program?',
    options: ['The programmer, with `delete`', 'The JVM\'s garbage collector', 'The compiler', 'The operating system when the computer is switched off'],
    answer: 1,
    explanation: 'The *garbage collector* automatically frees the objects no reference points to.',
  },
];
