import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ramas-1',
    type: 'code',
    title: 'Fast-forward or merge?',
    prompt:
      'Each branch is described by the list of its commits, from the oldest to the most recent. When merging the branch `topic` into `main`:\n\n- If the last commit of `main` is in `topic`\'s history, a **fast-forward** is enough: show `fast-forward`.\n- If not, a **three-way merge** is needed: show `merge` and the **common ancestor** (the last commit that appears in both histories).\n- If the last commit of `topic` is already in `main`, there is nothing to merge: `already merged`.\n\nThe first line of the input is `main`\'s history and the second, `topic`\'s.\n\nFor the input:\n\n```text\nC1 C2 C3 C6\nC1 C2 C3 C4 C5\n```\n\nThe output is:\n\n```text\nmerge (common ancestor: C3)\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> main = List.of(keyboard.nextLine().trim().split(" "));
        List<String> topic = List.of(keyboard.nextLine().trim().split(" "));

    }
}
`,
    hint: 'First check `main.contains(last of topic)` (already merged) and then `topic.contains(last of main)` (fast-forward). For the ancestor, go through `topic` from the end looking for the first commit that is in `main`.',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> main = List.of(keyboard.nextLine().trim().split(" "));
        List<String> topic = List.of(keyboard.nextLine().trim().split(" "));

        String lastMain = main.get(main.size() - 1);
        String lastTopic = topic.get(topic.size() - 1);

        if (main.contains(lastTopic)) {
            System.out.println("already merged");
        } else if (topic.contains(lastMain)) {
            System.out.println("fast-forward");
        } else {
            String ancestor = null;
            for (int i = topic.size() - 1; i >= 0 && ancestor == null; i--) {
                if (main.contains(topic.get(i))) {
                    ancestor = topic.get(i);
                }
            }
            System.out.println("merge (common ancestor: " + ancestor + ")");
        }
    }
}
`,
    tests: [
      { name: 'Three-way merge', stdin: 'C1 C2 C3 C6\nC1 C2 C3 C4 C5\n', expected: 'merge (common ancestor: C3)\n' },
      { name: 'Fast-forward', stdin: 'a1 a2\na1 a2 b1 b2\n', expected: 'fast-forward\n' },
      { name: 'Already merged', stdin: 'x1 x2 x3 x4\nx1 x2\n', expected: 'already merged\n' },
      { name: 'Distant ancestor', stdin: 'r m1 m2 m3\nr t1\n', expected: 'merge (common ancestor: r)\n' },
    ],
  },
  {
    id: 'ramas-2',
    type: 'code',
    title: 'Resolving a conflict',
    prompt:
      'Read a file with Git **conflict markers** and resolve it according to the strategy given on the first line: `ours` (keep the part between `<<<<<<<` and `=======`), `theirs` (the part between `=======` and `>>>>>>>`) or `both` (first ours and then theirs). Lines outside the conflicts are copied as they are and the markers disappear. There may be several conflicts.\n\nFor the input:\n\n```text\ntheirs\nclass Invoice {\n<<<<<<< HEAD\n    double vat = 0.21;\n=======\n    double vat = STANDARD_VAT;\n>>>>>>> new-search\n}\n```\n\nThe output is:\n\n```text\nclass Invoice {\n    double vat = STANDARD_VAT;\n}\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String strategy = in.readLine().trim();

    }
}
`,
    hint: 'Use a state variable: `0` outside a conflict, `1` in our part, `2` in theirs. The markers change the state; in the parts of the conflict, keep the lines in two lists and write them out on reaching `>>>>>>>`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String strategy = in.readLine().trim();

        int state = 0;
        List<String> ours = new ArrayList<>();
        List<String> theirs = new ArrayList<>();
        String line;
        while ((line = in.readLine()) != null) {
            if (line.startsWith("<<<<<<<")) {
                state = 1;
            } else if (line.startsWith("=======") && state == 1) {
                state = 2;
            } else if (line.startsWith(">>>>>>>") && state == 2) {
                if (!strategy.equals("theirs")) ours.forEach(System.out::println);
                if (!strategy.equals("ours")) theirs.forEach(System.out::println);
                ours.clear();
                theirs.clear();
                state = 0;
            } else if (state == 1) {
                ours.add(line);
            } else if (state == 2) {
                theirs.add(line);
            } else {
                System.out.println(line);
            }
        }
    }
}
`,
    tests: [
      {
        name: 'Example',
        stdin: 'theirs\nclass Invoice {\n<<<<<<< HEAD\n    double vat = 0.21;\n=======\n    double vat = STANDARD_VAT;\n>>>>>>> new-search\n}\n',
        expected: 'class Invoice {\n    double vat = STANDARD_VAT;\n}\n',
      },
      {
        name: 'Two conflicts, both',
        stdin: 'both\nA\n<<<<<<< HEAD\nB1\n=======\nB2\n>>>>>>> other\nC\n<<<<<<< HEAD\n=======\nD2\n>>>>>>> other\n',
        expected: 'A\nB1\nB2\nC\nD2\n',
      },
      {
        name: 'Ours',
        stdin: 'ours\n<<<<<<< HEAD\nmine\n=======\nyours\n>>>>>>> x\n',
        expected: 'mine\n',
      },
    ],
  },
  {
    id: 'ramas-3',
    type: 'quiz',
    title: 'Fast-forward',
    prompt: 'When does Git do a *fast-forward* merge?',
    options: [
      'When both branches have changed the same files',
      'When the target branch hasn\'t moved forward since the other branch was created',
      'Whenever `git merge` is used',
      'When there are conflicts',
    ],
    answer: 1,
    explanation: 'It\'s enough to move the branch\'s pointer; no merge commit is needed.',
  },
  {
    id: 'ramas-4',
    type: 'quiz',
    title: 'Rejected push',
    prompt: '`git push` is rejected because a colleague has pushed commits before you. What do you do?',
    options: [
      '`git push --force`',
      '`git pull`, resolve any conflicts, and do `git push` again',
      'Delete the repository and clone it again',
      'Wait for your colleague to undo their changes',
    ],
    answer: 1,
    explanation: 'Forcing the push would delete your colleague\'s work from the remote.',
  },
  {
    id: 'ramas-5',
    type: 'quiz',
    title: 'Pull request',
    prompt: 'What is a *pull request* on GitHub?',
    options: [
      'A command to download a repository',
      'A request to merge a branch, which the team can review and comment on before accepting',
      'A bug report',
      'A backup',
    ],
    answer: 1,
    explanation: 'It is the centre of code review and continuous integration on GitHub.',
  },
  {
    id: 'ramas-6',
    type: 'quiz',
    title: 'Conflicts',
    prompt: 'When does a conflict occur when merging two branches?',
    options: [
      'Whenever both branches have new commits',
      'When both branches have modified the same lines of a file differently',
      'When one branch has more commits than the other',
      'When the commit messages are the same',
    ],
    answer: 1,
    explanation: 'If the changes are in different areas, Git combines them by itself.',
  },
];
