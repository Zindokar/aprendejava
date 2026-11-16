import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'git-1',
    type: 'code',
    title: 'A miniature .gitignore',
    prompt:
      'Implement a simplified version of the `.gitignore` rules. The input first has the lines of the `.gitignore`, then a `---` line and then file paths (with `/` as the separator). For each path, show `ignored` or `versioned`.\n\nRules to implement:\n\n- Empty lines and those starting with `#` don\'t count.\n- `*.ext` ignores any file whose name ends in `.ext`, wherever it is.\n- `folder/` ignores everything inside a folder with that name, at any level.\n- Any other pattern ignores the files whose **name** (the last part of the path) is exactly that.\n\nFor the input:\n\n```text\n# generated\n*.class\ntarget/\n.env\n---\nsrc/Main.java\ntarget/classes/Main.class\nsrc/Main.class\n.env\nconfig/.env\nREADME.md\n```\n\nThe output is:\n\n```text\nsrc/Main.java: versioned\ntarget/classes/Main.class: ignored\nsrc/Main.class: ignored\n.env: ignored\nconfig/.env: ignored\nREADME.md: versioned\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> patterns = new ArrayList<>();
        String line;
        while (!(line = in.readLine()).equals("---")) {
            line = line.trim();
            if (!line.isEmpty() && !line.startsWith("#")) {
                patterns.add(line);
            }
        }
        while ((line = in.readLine()) != null) {
            System.out.println(line + ": " + (ignored(line, patterns) ? "ignored" : "versioned"));
        }
    }

    static boolean ignored(String path, List<String> patterns) {
        // Complete
        return false;
    }
}
`,
    hint: 'Split the path: `String[] parts = path.split("/")`; the name is the last part. For `folder/`, check whether any of the parts before the last one equals `folder`. For `*.ext`, `name.endsWith(pattern.substring(1))`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> patterns = new ArrayList<>();
        String line;
        while (!(line = in.readLine()).equals("---")) {
            line = line.trim();
            if (!line.isEmpty() && !line.startsWith("#")) {
                patterns.add(line);
            }
        }
        while ((line = in.readLine()) != null) {
            System.out.println(line + ": " + (ignored(line, patterns) ? "ignored" : "versioned"));
        }
    }

    static boolean ignored(String path, List<String> patterns) {
        String[] parts = path.split("/");
        String name = parts[parts.length - 1];
        for (String p : patterns) {
            if (p.startsWith("*.")) {
                if (name.endsWith(p.substring(1))) return true;
            } else if (p.endsWith("/")) {
                String folder = p.substring(0, p.length() - 1);
                for (int i = 0; i < parts.length - 1; i++) {
                    if (parts[i].equals(folder)) return true;
                }
            } else if (name.equals(p)) {
                return true;
            }
        }
        return false;
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: '# generated\n*.class\ntarget/\n.env\n---\nsrc/Main.java\ntarget/classes/Main.class\nsrc/Main.class\n.env\nconfig/.env\nREADME.md\n',
        expected: 'src/Main.java: versioned\ntarget/classes/Main.class: ignored\nsrc/Main.class: ignored\n.env: ignored\nconfig/.env: ignored\nREADME.md: versioned\n',
      },
      {
        name: 'Folder at any level, not a file with that name',
        stdin: 'build/\n---\nmodule/build/app.jar\nbuild\nsrc/builder/A.java\n',
        expected: 'module/build/app.jar: ignored\nbuild: versioned\nsrc/builder/A.java: versioned\n',
      },
    ],
  },
  {
    id: 'git-2',
    type: 'code',
    title: 'Interpreting git status',
    prompt:
      'The command `git status --short` shows each file with two letters: the first is its state in the **staging area** and the second in the **working directory** (`M` modified, `A` added, `D` deleted, space unchanged); `??` means untracked. Read that output and count how many files are **staged** (first letter other than space and `?`), how many have **unstaged changes** (second letter other than space and `?`) and how many are **untracked**. A file can count in the first two groups.\n\nFor the input:\n\n```text\nM  src/Marks.java\n M src/Student.java\nMM src/Main.java\nA  src/ReportCard.java\n?? notes.txt\n```\n\nThe output is:\n\n```text\nStaged: 3\nUnstaged: 2\nUntracked: 1\n```',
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
    hint: 'For each line, `char x = line.charAt(0)` and `char y = line.charAt(1)`. If `x == \'?\'`, it is untracked; if not, count `x != \' \'` and `y != \' \'` separately.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        int staged = 0, unstaged = 0, untracked = 0;
        String line;
        while ((line = in.readLine()) != null) {
            if (line.length() < 3) continue;
            char x = line.charAt(0);
            char y = line.charAt(1);
            if (x == '?') {
                untracked++;
            } else {
                if (x != ' ') staged++;
                if (y != ' ') unstaged++;
            }
        }
        System.out.println("Staged: " + staged);
        System.out.println("Unstaged: " + unstaged);
        System.out.println("Untracked: " + untracked);
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'M  src/Marks.java\n M src/Student.java\nMM src/Main.java\nA  src/ReportCard.java\n?? notes.txt\n', expected: 'Staged: 3\nUnstaged: 2\nUntracked: 1\n' },
      { name: 'Deleted', stdin: 'D  old.java\n D other.java\n', expected: 'Staged: 1\nUnstaged: 1\nUntracked: 0\n' },
    ],
  },
  {
    id: 'git-3',
    type: 'quiz',
    title: 'The three areas',
    prompt: 'You have modified `Main.java` and run `git add Main.java`. Where is the change now?',
    options: ['Only in the working directory', 'In the staging area, ready for the next commit', 'Already in the repository', 'On GitHub'],
    answer: 1,
    explanation: '`git add` stages the change; until `git commit` it doesn\'t go into the repository, and until `git push` it doesn\'t leave your computer.',
  },
  {
    id: 'git-4',
    type: 'quiz',
    title: 'Distributed',
    prompt: 'What does it mean that Git is a **distributed** version control system?',
    options: [
      'That it only works on a network',
      'That each copy of the repository contains the complete history of the project',
      'That the files are spread across several servers',
      'That it is free',
    ],
    answer: 1,
    explanation: 'You can work offline and any copy serves as a backup.',
  },
  {
    id: 'git-5',
    type: 'quiz',
    title: 'A good message',
    prompt: 'Which is the best commit message?',
    options: ['`changes`', '`various fixes`', '`Fix the average when a student has no marks`', '`commit 27`'],
    answer: 2,
    explanation: 'A good message says what changes and why, so the history can be understood without opening the code.',
  },
  {
    id: 'git-6',
    type: 'quiz',
    title: 'A secret in the history',
    prompt: 'You pushed by mistake a file with a password and deleted it in the next commit. Is the password safe?',
    options: [
      'Yes: it is no longer in the repository',
      'No: it is still in Git\'s history and has to be changed',
      'Yes, if the repository is private',
      'Only if it is also deleted locally',
    ],
    answer: 1,
    explanation: 'Git keeps all versions. The safe thing is to change the password and, from the start, exclude secrets with `.gitignore`.',
  },
];
