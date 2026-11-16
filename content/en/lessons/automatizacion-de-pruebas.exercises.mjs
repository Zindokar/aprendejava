import { java } from '../../_helpers.mjs';

const REPORT = `<testsuites>
  <testsuite name="CalculatorTest">
    <testcase name="addsTwoPositives"/>
    <testcase name="addsWithNegative">
      <failure message="expected -1 but was 5"/>
    </testcase>
    <testcase name="divideByZero"/>
  </testsuite>
  <testsuite name="ContactsTest">
    <testcase name="findContact"/>
    <testcase name="deleteMissing">
      <error message="NullPointerException"/>
    </testcase>
    <testcase name="export">
      <skipped/>
    </testcase>
  </testsuite>
</testsuites>
`;

export default [
  {
    id: 'automatizar-1',
    type: 'code',
    title: 'Summarising a test report',
    prompt:
      'A continuous integration server generates a test report in XML. Read it with DOM (unit 9 of Programming) and show, for each `<testcase>` that has **not** passed, its suite, its name, the type (`FAILURE` if it contains `<failure>`, `ERROR` if it contains `<error>`) and the message. Those that contain `<skipped>` haven\'t passed, but haven\'t failed either: they aren\'t listed. At the end, the summary in the format of the example and `GREEN` or `RED` depending on whether there are failures and errors or not.\n\nFor the input:\n\n```xml\n' + REPORT + '```\n\nThe output is:\n\n```text\nFAILURE CalculatorTest.addsWithNegative: expected -1 but was 5\nERROR ContactsTest.deleteMissing: NullPointerException\nTotal: 6, passed: 3, failures: 1, errors: 1, skipped: 1\nRED\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList cases = doc.getElementsByTagName("testcase");

    }
}
`,
    hint: 'For each `testcase`, check `c.getElementsByTagName("failure").getLength() > 0` (and the same with `error` and `skipped`). The suite is the parent: `((Element) c.getParentNode()).getAttribute("name")`.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList cases = doc.getElementsByTagName("testcase");

        int failures = 0, errors = 0, skipped = 0;
        for (int i = 0; i < cases.getLength(); i++) {
            Element c = (Element) cases.item(i);
            String name = ((Element) c.getParentNode()).getAttribute("name") + "." + c.getAttribute("name");
            NodeList f = c.getElementsByTagName("failure");
            NodeList e = c.getElementsByTagName("error");
            if (f.getLength() > 0) {
                failures++;
                System.out.println("FAILURE " + name + ": " + ((Element) f.item(0)).getAttribute("message"));
            } else if (e.getLength() > 0) {
                errors++;
                System.out.println("ERROR " + name + ": " + ((Element) e.item(0)).getAttribute("message"));
            } else if (c.getElementsByTagName("skipped").getLength() > 0) {
                skipped++;
            }
        }
        int total = cases.getLength();
        int passed = total - failures - errors - skipped;
        System.out.println("Total: " + total + ", passed: " + passed + ", failures: " + failures
                + ", errors: " + errors + ", skipped: " + skipped);
        System.out.println(failures + errors == 0 ? "GREEN" : "RED");
    }
}
`,
    tests: [
      { name: 'Example', stdin: REPORT, expected: 'FAILURE CalculatorTest.addsWithNegative: expected -1 but was 5\nERROR ContactsTest.deleteMissing: NullPointerException\nTotal: 6, passed: 3, failures: 1, errors: 1, skipped: 1\nRED\n' },
      {
        name: 'All green',
        stdin: '<testsuites><testsuite name="A"><testcase name="x"/><testcase name="y"/></testsuite></testsuites>\n',
        expected: 'Total: 2, passed: 2, failures: 0, errors: 0, skipped: 0\nGREEN\n',
      },
    ],
  },
  {
    id: 'automatizar-2',
    type: 'quiz',
    title: 'Continuous integration',
    prompt: 'What does a continuous integration system do?',
    options: [
      'It writes the tests automatically',
      'Every time code is pushed to the repository, it compiles it and runs the tests, and warns if something fails',
      'It replaces unit tests',
      'It merges Git branches without conflicts',
    ],
    answer: 1,
    explanation: 'Detecting the failure minutes after the change that caused it makes it much easier to fix.',
  },
  {
    id: 'automatizar-3',
    type: 'quiz',
    title: 'Failure or error',
    prompt: 'In a JUnit report, what is the difference between a *failure* and an *error*?',
    options: [
      'None',
      '*Failure*: an assertion isn\'t met; *error*: an unexpected exception is thrown during the test',
      '*Failure*: the test doesn\'t compile; *error*: it takes too long',
      'The programmer produces a *failure* and the client an *error*',
    ],
    answer: 1,
    explanation: 'Both turn the test red, but they indicate different problems.',
  },
  {
    id: 'automatizar-4',
    type: 'quiz',
    title: 'Test plan',
    prompt: 'Which document describes what will be tested, with what strategy, resources and schedule, and when testing will be considered finished?',
    options: ['The incident report', 'The test plan', 'The execution log', 'The user manual'],
    answer: 1,
    explanation: 'The test plan is written at the beginning and guides the whole process.',
  },
  {
    id: 'automatizar-5',
    type: 'quiz',
    title: 'Incident report',
    prompt: 'What is the most important thing about an incident report?',
    options: [
      'That it is short',
      'That it lets you reproduce the failure: steps, data, expected and actual result',
      'That it proposes the solution',
      'That it says who is to blame',
    ],
    answer: 1,
    explanation: 'If nobody can reproduce the failure, nobody can fix it or check that it is fixed.',
  },
  {
    id: 'automatizar-6',
    type: 'quiz',
    title: 'Flaky tests',
    prompt: 'A test fails now and then without the code having changed. What is the best thing to do?',
    options: [
      'Ignore it when it fails',
      'Delete it',
      'Investigate what it depends on (time, order, network…) and make it deterministic',
      'Run it several times until it passes',
    ],
    answer: 2,
    explanation: 'Flaky tests teach the team to ignore red, and then they stop being useful.',
  },
];
