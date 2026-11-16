import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jdbc-conexion-1',
    type: 'code',
    title: 'Your first connection',
    prompt:
      'Open a connection to the in-memory database `jdbc:h2:mem:classroom` with `DriverManager.getConnection`, inside a **try-with-resources**, and show the name of the database system (`getMetaData().getDatabaseProductName()`) and whether the connection is valid (`isValid(2)`). If an `SQLException` occurs, show `Error: ` and the message.\n\nThe output is:\n\n```text\nSystem: H2\nValid: true\n```',
    starter: java`
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: '`try (Connection con = DriverManager.getConnection("jdbc:h2:mem:classroom")) { ... } catch (SQLException e) { ... }`',
    solution: java`
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:classroom")) {
            System.out.println("System: " + con.getMetaData().getDatabaseProductName());
            System.out.println("Valid: " + con.isValid(2));
        } catch (SQLException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
`,
    require: [
      { pattern: 'DriverManager\\s*\\.\\s*getConnection\\s*\\(', message: 'Open the connection with `DriverManager.getConnection`.' },
      { pattern: 'try\\s*\\(\\s*Connection\\b', message: 'Open the connection in a try-with-resources.' },
    ],
    tests: [{ name: 'Connects to H2', expected: 'System: H2\nValid: true\n' }],
  },
  {
    id: 'jdbc-conexion-2',
    type: 'code',
    title: 'Creating a table',
    prompt:
      'With a `Statement`, create the table `module (code VARCHAR(4) PRIMARY KEY, name VARCHAR(40), hours INT)` and insert the modules read from the input (one line per module: code, hours and name, which may contain spaces). Then the program (already written) counts the rows and adds up the hours.\n\nFor the input:\n\n```text\n0485 256 Programming\n0487 96 Development Environments\n```\n\nThe output is:\n\n```text\n2 modules, 352 hours\n```\n\n(In this exercise you can build the `INSERT` by concatenating text; in lesson 3 you\'ll see why it mustn\'t be done like that with user data.)',
    starter: java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:classroom");
             Statement st = con.createStatement()) {

            // Create the table and insert the modules

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(hours) FROM module")) {
                rs.next();
                System.out.println(rs.getInt(1) + " modules, " + rs.getInt(2) + " hours");
            }
        }
    }
}
`,
    hint: '`st.execute("CREATE TABLE ...")` and, for each line, `String code = keyboard.next(); int hours = keyboard.nextInt(); String name = keyboard.nextLine().trim();` and `st.executeUpdate("INSERT INTO module VALUES (\'" + code + "\', \'" + name + "\', " + hours + ")");`',
    solution: java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:classroom");
             Statement st = con.createStatement()) {

            st.execute("CREATE TABLE module (code VARCHAR(4) PRIMARY KEY, name VARCHAR(40), hours INT)");
            while (keyboard.hasNext()) {
                String code = keyboard.next();
                int hours = keyboard.nextInt();
                String name = keyboard.nextLine().trim();
                st.executeUpdate("INSERT INTO module VALUES ('" + code + "', '" + name + "', " + hours + ")");
            }

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(hours) FROM module")) {
                rs.next();
                System.out.println(rs.getInt(1) + " modules, " + rs.getInt(2) + " hours");
            }
        }
    }
}
`,
    require: [{ pattern: 'CREATE\\s+TABLE\\s+module', message: 'Create the table `module` with `CREATE TABLE`.' }],
    tests: [
      { name: 'Two modules', stdin: '0485 256 Programming\n0487 96 Development Environments\n', expected: '2 modules, 352 hours\n' },
      { name: 'One', stdin: '0373 128 Markup Languages\n', expected: '1 modules, 128 hours\n' },
    ],
  },
  {
    id: 'jdbc-conexion-3',
    type: 'quiz',
    title: 'What a driver is',
    prompt: 'What role does the JDBC driver of a database system (for example, MySQL) play?',
    options: [
      'It is the database itself',
      'It implements the `java.sql` interfaces to communicate with that particular system',
      'It is a program for designing tables',
      'It translates SQL into Java',
    ],
    answer: 1,
    explanation: 'Your code uses the standard interfaces; the driver implements them for each system.',
  },
  {
    id: 'jdbc-conexion-4',
    type: 'quiz',
    title: 'The URL',
    prompt: 'What does the URL `jdbc:mysql://localhost:3306/school` indicate?',
    options: [
      'A web page',
      'The driver (MySQL), the server (localhost), the port (3306) and the database (school)',
      'The user and the password',
      'The name of the table',
    ],
    answer: 1,
    explanation: 'The user and the password are passed separately, as arguments of `getConnection`.',
  },
  {
    id: 'jdbc-conexion-5',
    type: 'quiz',
    title: 'Closing the connection',
    prompt: 'Why is the `Connection` opened in a try-with-resources?',
    options: [
      'Because otherwise it doesn\'t compile',
      'Because it is a resource that takes up memory and a connection on the server, and must always be closed, even if there are errors',
      'So that queries are faster',
      'So that `SQLException` isn\'t thrown',
    ],
    answer: 1,
    explanation: 'Connections that aren\'t closed pile up until the server stops accepting more.',
  },
  {
    id: 'jdbc-conexion-6',
    type: 'quiz',
    title: 'SQLException',
    prompt: 'What kind of exception is `SQLException`?',
    options: ['Unchecked: it inherits from `RuntimeException`', 'Checked: it must be caught or declared', 'A JVM `Error`', 'It isn\'t an exception'],
    answer: 1,
    explanation: 'Database failures are external problems, like those of files (unit 8).',
  },
];
