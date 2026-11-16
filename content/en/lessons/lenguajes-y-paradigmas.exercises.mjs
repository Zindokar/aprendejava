import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'paradigmas-1',
    type: 'code',
    title: 'From imperative to functional',
    prompt:
      'The method `longWords` is written in **imperative** style: it creates an empty list and fills it in a loop. Rewrite it in **functional** style, with a single stream and without modifying variables: the words with more than 4 letters, in uppercase.\n\nFor the input `the sun shines over the mountain`:\n\n```text\n[SHINES, MOUNTAIN]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> words = List.of(keyboard.nextLine().split(" "));
        System.out.println(longWords(words));
    }

    static List<String> longWords(List<String> words) {
        List<String> result = new ArrayList<>();
        for (String w : words) {
            if (w.length() > 4) {
                result.add(w.toUpperCase());
            }
        }
        return result;
    }
}
`,
    hint: '`return words.stream().filter(w -> w.length() > 4).map(String::toUpperCase).toList();`',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> words = List.of(keyboard.nextLine().split(" "));
        System.out.println(longWords(words));
    }

    static List<String> longWords(List<String> words) {
        return words.stream()
                .filter(w -> w.length() > 4)
                .map(String::toUpperCase)
                .toList();
    }
}
`,
    require: [{ pattern: '\\.\\s*stream\\s*\\(\\s*\\)', message: 'Use a stream.' }],
    forbid: [{ pattern: '\\.\\s*add\\s*\\(', message: 'In functional style a list isn\'t modified with `add`.' }],
    tests: [
      { name: 'Example', stdin: 'the sun shines over the mountain\n', expected: '[SHINES, MOUNTAIN]\n' },
      { name: 'None', stdin: 'me and you\n', expected: '[]\n' },
    ],
  },
  {
    id: 'paradigmas-2',
    type: 'quiz',
    title: 'Syntax and semantics',
    prompt: 'A program compiles without errors, but calculates the average wrongly because it divides by the wrong number. What kind of error is it?',
    options: ['Lexical', 'Syntactic', 'Semantic (logic)', 'Compilation'],
    answer: 2,
    explanation: 'The syntax is correct (it compiles), but the meaning isn\'t the intended one. These errors are detected with tests.',
  },
  {
    id: 'paradigmas-3',
    type: 'quiz',
    title: 'Levels',
    prompt: 'Which statement about assembly language is correct?',
    options: [
      'It is a high-level language independent of the processor',
      'It represents machine instructions with mnemonics and depends on the processor',
      'It is the language the JVM runs directly',
      'It is a declarative language',
    ],
    answer: 1,
    explanation: 'Each assembly instruction corresponds to a machine instruction of a particular processor.',
  },
  {
    id: 'paradigmas-4',
    type: 'quiz',
    title: 'Declarative',
    prompt: 'Which of these languages is **declarative**?',
    options: ['C', 'Assembly', 'SQL', 'Java in imperative style'],
    answer: 2,
    explanation: 'In SQL you describe what data you want; the database system decides how to obtain it.',
  },
  {
    id: 'paradigmas-5',
    type: 'quiz',
    title: 'Pillars of OOP',
    prompt: 'Which of these is **not** a pillar of object-oriented programming?',
    options: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Recursion'],
    answer: 3,
    explanation: 'Recursion is a technique used in any paradigm; the pillars of OOP are encapsulation, inheritance, polymorphism and abstraction.',
  },
  {
    id: 'paradigmas-6',
    type: 'quiz',
    title: 'Typing',
    prompt: 'In Java, `int x = "hello";` doesn\'t compile. Which feature of the language explains it?',
    options: ['That it is interpreted', 'That it has static typing: types are checked when compiling', 'That it is functional', 'That it is low level'],
    answer: 1,
    explanation: 'In a dynamically typed language, such as Python, the error would appear when running that line.',
  },
];
