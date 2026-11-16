import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'plugins-1',
    type: 'code',
    title: 'Reading an .editorconfig',
    prompt:
      'The `.editorconfig` file has sections in square brackets (`[*.java]`) and, below them, `key = value` lines. Empty lines and those starting with `#` are ignored. Read the file from the input and show the value of `indent_size` for the `[*.java]` section. If it doesn\'t appear, show `not defined`.\n\nFor the input:\n\n```text\nroot = true\n\n[*]\ncharset = utf-8\nindent_size = 2\n\n[*.java]\n# Java with 4 spaces\nindent_size = 4\n```\n\nThe output is:\n\n```text\n4\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Keep the current section in a variable (when the line starts with `[`). If the section is `[*.java]` and the line is `indent_size = …`, keep what comes after the `=`, with `trim()`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String section = "";
        String value = "not defined";
        String line;
        while ((line = in.readLine()) != null) {
            line = line.trim();
            if (line.isEmpty() || line.startsWith("#")) {
                continue;
            }
            if (line.startsWith("[")) {
                section = line;
            } else if (section.equals("[*.java]")) {
                String[] parts = line.split("=", 2);
                if (parts.length == 2 && parts[0].trim().equals("indent_size")) {
                    value = parts[1].trim();
                }
            }
        }
        System.out.println(value);
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'root = true\n\n[*]\ncharset = utf-8\nindent_size = 2\n\n[*.java]\n# Java with 4 spaces\nindent_size = 4\n', expected: '4\n' },
      { name: 'Only in the general section', stdin: '[*]\nindent_size = 2\n[*.md]\nindent_size = 3\n', expected: 'not defined\n' },
      { name: 'Without spaces', stdin: '[*.java]\nindent_size=8\n', expected: '8\n' },
    ],
  },
  {
    id: 'plugins-2',
    type: 'quiz',
    title: 'What a plugin is for',
    prompt: 'You want the IDE to warn you, while you type, of possible errors and of code that doesn\'t follow good practice. What kind of plugin do you install?',
    options: ['A visual theme', 'A code analyser such as SonarLint or Checkstyle', 'A Markdown plugin', 'A database client'],
    answer: 1,
    explanation: 'Static analysers review the code without running it; you\'ll see them in unit 4.',
  },
  {
    id: 'plugins-3',
    type: 'quiz',
    title: 'Fonts for programming',
    prompt: 'Why are monospaced fonts used in the code editor?',
    options: [
      'Because they use less memory',
      'Because all letters take up the same width, the code stays aligned and similar characters are easier to tell apart',
      'Because they are the only ones that support accented letters',
      'Because the compiler requires it',
    ],
    answer: 1,
    explanation: 'Fonts such as JetBrains Mono or Consolas make code easier to read.',
  },
  {
    id: 'plugins-4',
    type: 'quiz',
    title: 'Shared configuration',
    prompt: 'Which of these options should be **the same for the whole team** and stored in the repository?',
    options: ['The colour theme', 'The font size', 'The indentation and the file encoding', 'The keyboard shortcuts'],
    answer: 2,
    explanation: 'What affects the code is shared (for example, with `.editorconfig`); the rest is personal preference.',
  },
  {
    id: 'plugins-5',
    type: 'quiz',
    title: 'Encoding',
    prompt: 'Which character encoding is it recommended to configure for the project\'s files?',
    options: ['ASCII', 'ISO-8859-1', 'UTF-8', 'Whatever each computer has'],
    answer: 2,
    explanation: 'UTF-8 represents all characters and is today\'s standard; using each computer\'s corrupts accented letters when sharing.',
  },
  {
    id: 'plugins-6',
    type: 'quiz',
    title: 'Security',
    prompt: 'What precaution should you take with IDE plugins?',
    options: [
      'None: they can\'t do anything outside the IDE',
      'Only install them from trusted sources, because they have access to the code and the system',
      'Install as many as possible to have more features',
      'Update them only once a year',
    ],
    answer: 1,
    explanation: 'A plugin runs with your permissions. Also, the fewer plugins, the faster the IDE.',
  },
];
