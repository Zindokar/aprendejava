import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ciclos-1',
    type: 'code',
    title: 'Planning with velocity',
    prompt:
      'In its last sprints, a Scrum team has completed the story points given on the first line of the input. Its **velocity** is the average of those points, **rounded down**. The second line is the backlog: the points of each story, in order of priority.\n\nSimulate the planning: in each sprint, stories are taken **in order of priority** while they fit in the velocity. As soon as one doesn\'t fit, the sprint is closed and that story moves to the next one (less important stories aren\'t brought forward). Show the velocity and the stories of each sprint. No story exceeds the velocity.\n\nFor the input:\n\n```text\n18 22 20\n8 5 8 3 13 2\n```\n\nThe output is:\n\n```text\nVelocity: 20\nSprint 1: 8 5\nSprint 2: 8 3\nSprint 3: 13 2\n```\n\n(In sprint 1, the second 8 no longer fits: 8 + 5 + 8 = 21.)',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] history = keyboard.nextLine().split(" ");
        String[] backlog = keyboard.nextLine().split(" ");

    }
}
`,
    hint: 'Calculate the velocity with an integer division. Then go through the backlog accumulating points in the current sprint; if the next story doesn\'t fit, print the sprint, start a new one and put the story in it.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        String[] history = keyboard.nextLine().split(" ");
        String[] backlog = keyboard.nextLine().split(" ");

        int sum = 0;
        for (String h : history) {
            sum += Integer.parseInt(h);
        }
        int velocity = sum / history.length;
        System.out.println("Velocity: " + velocity);

        int sprint = 1;
        int used = 0;
        StringBuilder current = new StringBuilder();
        for (String b : backlog) {
            int points = Integer.parseInt(b);
            if (used + points > velocity) {
                System.out.println("Sprint " + sprint + ":" + current);
                sprint++;
                used = 0;
                current = new StringBuilder();
            }
            used += points;
            current.append(' ').append(points);
        }
        System.out.println("Sprint " + sprint + ":" + current);
    }
}
`,
    tests: [
      { name: 'Example', stdin: '18 22 20\n8 5 8 3 13 2\n', expected: 'Velocity: 20\nSprint 1: 8 5\nSprint 2: 8 3\nSprint 3: 13 2\n' },
      { name: 'Everything in one sprint', stdin: '30\n10 10 10\n', expected: 'Velocity: 30\nSprint 1: 10 10 10\n' },
      { name: 'Rounding down', stdin: '10 11\n5 5 5\n', expected: 'Velocity: 10\nSprint 1: 5 5\nSprint 2: 5\n' },
    ],
  },
  {
    id: 'ciclos-2',
    type: 'quiz',
    title: 'Waterfall',
    prompt: 'What is the main drawback of the waterfall model?',
    options: [
      'That it has no testing phase',
      'That the client doesn\'t see the product until the end and changes to requirements are very costly',
      'That it doesn\'t produce documentation',
      'That it is only suitable for small projects',
    ],
    answer: 1,
    explanation: 'Each phase depends on the previous one being closed; a requirements error is discovered very late.',
  },
  {
    id: 'ciclos-3',
    type: 'quiz',
    title: 'Spiral',
    prompt: 'What characterises the spiral model?',
    options: [
      'It has no iterations',
      'It is iterative and focuses on risk analysis in each turn',
      'It forbids documentation',
      'It is only used with Kanban',
    ],
    answer: 1,
    explanation: 'Each turn includes objectives, risk analysis, development and planning of the next one.',
  },
  {
    id: 'ciclos-4',
    type: 'quiz',
    title: 'Scrum meetings',
    prompt: 'In which Scrum meeting is what was built during the sprint shown to the client?',
    options: ['Daily scrum', 'Sprint planning', 'Sprint review', 'Sprint retrospective'],
    answer: 2,
    explanation: 'In the *review* the increment is shown; in the *retrospective* the team reflects on how it has worked.',
  },
  {
    id: 'ciclos-5',
    type: 'quiz',
    title: 'User stories',
    prompt: 'Which of these is a well-formulated user story?',
    options: [
      'Create the STUDENTS table in the database',
      'As a student, I want to check my marks from my phone so that I know how I\'m doing without waiting for the report card',
      'Fix bug 342',
      'Use Java 21',
    ],
    answer: 1,
    explanation: 'It follows the pattern "As a [role], I want [feature] so that [benefit]" and describes value for the user, not technical tasks.',
  },
  {
    id: 'ciclos-6',
    type: 'quiz',
    title: 'Kanban',
    prompt: 'What is the fundamental rule of Kanban?',
    options: [
      'Working in two-week sprints',
      'Limiting work in progress',
      'Always programming in pairs',
      'Writing the tests first',
    ],
    answer: 1,
    explanation: 'Limiting WIP (*work in progress*) avoids starting many things and finishing none. Pairs and TDD are XP practices.',
  },
];
