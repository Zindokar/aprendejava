import { java } from '../../_helpers.mjs';
import { CREATE_SHOP } from '../../_shop.mjs';

const end = '\n' + CREATE_SHOP + '}\n';

const LOGIN_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:login")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE app_user (login VARCHAR(20), password VARCHAR(30))");
                st.execute("INSERT INTO app_user VALUES ('ada', 'secret-password'), ('alan', 'enigma')");
            }
            while (keyboard.hasNextLine()) {
                String[] data = keyboard.nextLine().split(" ", 2);
                System.out.println(data[0] + ": " + (login(con, data[0], data[1]) ? "access granted" : "access denied"));
            }
        }
    }
`;

export default [
  {
    id: 'prepared-1',
    type: 'code',
    title: 'Closing the door to injection',
    prompt:
      'The method `login` builds the SQL by concatenating the user and the password, and anyone can get in with the password `\' OR \'1\'=\'1`. Rewrite it with a **`PreparedStatement`** and `?` placeholders.\n\nEach line of the input has a user and, after the first space, the password (which may contain spaces).\n\nFor the input:\n\n```text\nada secret-password\nada 1234\nada \' OR \'1\'=\'1\n```\n\nThe output is:\n\n```text\nada: access granted\nada: access denied\nada: access denied\n```',
    starter:
      LOGIN_MAIN +
      java`
    static boolean login(Connection con, String login, String password) throws SQLException {
        String sql = "SELECT COUNT(*) FROM app_user WHERE login = '" + login + "' AND password = '" + password + "'";
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            rs.next();
            return rs.getInt(1) > 0;
        }
    }
}
`,
    hint: '`String sql = "SELECT COUNT(*) FROM app_user WHERE login = ? AND password = ?";`, `con.prepareStatement(sql)`, `ps.setString(1, login)`, `ps.setString(2, password)` and `ps.executeQuery()`.',
    solution:
      LOGIN_MAIN +
      java`
    static boolean login(Connection con, String login, String password) throws SQLException {
        String sql = "SELECT COUNT(*) FROM app_user WHERE login = ? AND password = ?";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, login);
            ps.setString(2, password);
            try (ResultSet rs = ps.executeQuery()) {
                rs.next();
                return rs.getInt(1) > 0;
            }
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Use `con.prepareStatement(...)`.' }],
    forbid: [{ pattern: '"\\s*\\+\\s*(login|password)\\b|\\b(login|password)\\s*\\+\\s*"', message: 'Don\'t concatenate the data into the SQL: use `?` placeholders.' }],
    tests: [
      { name: 'Right password, wrong one and injection', stdin: "ada secret-password\nada 1234\nada ' OR '1'='1\n", expected: 'ada: access granted\nada: access denied\nada: access denied\n' },
      { name: 'Injection in the user', stdin: "alan enigma\nx' OR 1=1 -- nothing\n", expected: "alan: access granted\nx': access denied\n" },
    ],
  },
  {
    id: 'prepared-2',
    type: 'code',
    title: 'Searching by category and price',
    prompt:
      'Read a category and a maximum price, and show the products of that category that cost **at most** that price, from cheapest to most expensive, with their price. Use a `PreparedStatement` with two placeholders. If there are none, show `No products`.\n\nFor the input `peripherals 40`:\n\n```text\nMouse 15.50 €\nKeyboard 30.00 €\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        String category = keyboard.next();
        double max = keyboard.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

        }
    }
` + end,
    hint: '`WHERE category = ? AND price <= ? ORDER BY price`, with `ps.setString(1, category)` and `ps.setDouble(2, max)`. Keep a counter to know whether any came out.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        String category = keyboard.next();
        double max = keyboard.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

            String sql = "SELECT name, price FROM product WHERE category = ? AND price <= ? ORDER BY price";
            try (PreparedStatement ps = con.prepareStatement(sql)) {
                ps.setString(1, category);
                ps.setDouble(2, max);
                int found = 0;
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        System.out.printf("%s %.2f €%n", rs.getString("name"), rs.getDouble("price"));
                        found++;
                    }
                }
                if (found == 0) {
                    System.out.println("No products");
                }
            }
        }
    }
` + end,
    require: [{ pattern: '\\.\\s*setDouble\\s*\\(', message: 'Assign the maximum price with `setDouble`.' }],
    forbid: [{ pattern: '"\\s*\\+\\s*(category|max)\\b', message: 'Don\'t concatenate the data into the SQL: use `?` placeholders.' }],
    tests: [
      { name: 'Cheap peripherals', stdin: 'peripherals 40\n', expected: 'Mouse 15.50 €\nKeyboard 30.00 €\n' },
      { name: 'All the peripherals', stdin: 'peripherals 1000\n', expected: 'Mouse 15.50 €\nKeyboard 30.00 €\nWebcam 45.00 €\n' },
      { name: 'None', stdin: 'screens 100\n', expected: 'No products\n' },
    ],
  },
  {
    id: 'prepared-3',
    type: 'code',
    title: 'Searching text with LIKE',
    prompt:
      'Read a text and show the names of the customers that **contain** it (ignoring case), sorted, with their city. Use `LIKE` with a placeholder: the `%` wildcard goes in the value, not in the SQL. To ignore case, compare `LOWER(name)` with the text in lowercase.\n\nFor the input `a`:\n\n```text\nAda (Seville)\nAlan (Cádiz)\nGrace (Seville)\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.next();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

        }
    }
` + end,
    hint: '`SELECT name, city FROM customer WHERE LOWER(name) LIKE ? ORDER BY name` and `ps.setString(1, "%" + text.toLowerCase() + "%")`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        String text = keyboard.next();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

            try (PreparedStatement ps = con.prepareStatement("SELECT name, city FROM customer WHERE LOWER(name) LIKE ? ORDER BY name")) {
                ps.setString(1, "%" + text.toLowerCase() + "%");
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        System.out.println(rs.getString("name") + " (" + rs.getString("city") + ")");
                    }
                }
            }
        }
    }
` + end,
    require: [{ pattern: 'LIKE\\s*\\?', message: 'Use `LIKE ?` with a placeholder.' }],
    tests: [
      { name: 'With a', stdin: 'a\n', expected: 'Ada (Seville)\nAlan (Cádiz)\nGrace (Seville)\n' },
      { name: 'Uppercase', stdin: 'LIN\n', expected: 'Linus (Huelva)\n' },
      { name: 'None', stdin: 'zz\n', expected: '' },
    ],
  },
  {
    id: 'prepared-4',
    type: 'quiz',
    title: 'SQL injection',
    prompt: 'Why does a `PreparedStatement` protect against SQL injection?',
    options: [
      'Because it encrypts the data',
      'Because the SQL and the data are sent separately: whatever goes in a `?` is always a value, never code',
      'Because it removes the quotes from the text',
      'Because it only allows `SELECT` queries',
    ],
    answer: 1,
    explanation: 'Removing quotes by hand is not a reliable defence; separating code and data is.',
  },
  {
    id: 'prepared-5',
    type: 'quiz',
    title: 'The placeholders',
    prompt: 'In `"UPDATE product SET price = ? WHERE id = ?"`, how is the identifier assigned?',
    options: ['`ps.setInt(0, id)`', '`ps.setInt(1, id)`', '`ps.setInt(2, id)`', '`ps.setInt("id", id)`'],
    answer: 2,
    explanation: 'Placeholders are numbered from 1, in the order they appear: the price is number 1 and the id, number 2.',
  },
  {
    id: 'prepared-6',
    type: 'quiz',
    title: 'What can\'t go in a ?',
    prompt: 'Which of these statements does **not** work as expected with a `PreparedStatement`?',
    options: [
      '`SELECT * FROM customer WHERE city = ?`',
      '`SELECT * FROM product ORDER BY ?`',
      '`DELETE FROM orders WHERE id = ?`',
      '`INSERT INTO customer VALUES (?, ?, ?)`',
    ],
    answer: 1,
    explanation: 'A `?` can only be a value, not the name of a column or table. To choose the column, compare with a closed list of allowed options.',
  },
];
