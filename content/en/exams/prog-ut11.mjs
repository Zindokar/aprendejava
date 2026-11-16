import { java } from '../../_helpers.mjs';
import { CREATE_SHOP } from '../../_shop.mjs';

const end = '\n' + CREATE_SHOP + '}\n';

const REPORT_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        double minimum = keyboard.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            report(con, minimum);
        }
    }
`;

const SALES_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            int n = 1;
            while (keyboard.hasNextLine()) {
                String line = keyboard.nextLine().trim();
                if (line.isEmpty()) continue;
                String[] p = line.split(" ");
                int customer = Integer.parseInt(p[0]);
                int[][] lines = new int[(p.length - 1) / 2][2];
                for (int i = 0; i < lines.length; i++) {
                    lines[i][0] = Integer.parseInt(p[1 + 2 * i]);
                    lines[i][1] = Integer.parseInt(p[2 + 2 * i]);
                }
                boolean ok = sell(con, customer, lines);
                System.out.println("Sale " + n++ + ": " + (ok ? "accepted (" + lines.length + " lines)" : "rejected"));
            }
            try (Statement st = con.createStatement()) {
                try (ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM orders")) {
                    rs.next();
                    System.out.println("Orders: " + rs.getInt(1));
                }
                try (ResultSet rs = st.executeQuery("SELECT id, stock FROM product WHERE id <= 4 ORDER BY id")) {
                    StringBuilder sb = new StringBuilder("Stock:");
                    while (rs.next()) sb.append(' ').append(rs.getInt(1)).append('=').append(rs.getInt(2));
                    System.out.println(sb);
                }
            }
        }
    }
`;

export default {
  title: 'Unit 11 exam · Relational databases with JDBC',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs. Both use the shop database (`product`, `customer`, `orders`), created by the `createShop` method.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Which package are the JDBC interfaces such as `Connection`, `Statement` and `ResultSet` in?',
      options: ['`java.io`', '`java.sql`', '`java.db`', '`javax.jdbc`'],
      answer: 1,
      explanation: 'The drivers of each database system implement those interfaces.',
    },
    {
      id: 'q2',
      prompt: 'Which class is normally used to open a connection from a JDBC URL?',
      options: ['`Connection`', '`DriverManager`', '`ResultSet`', '`SQLConnector`'],
      answer: 1,
      explanation: '`DriverManager.getConnection(url, user, password)` looks for the driver that understands the URL.',
    },
    {
      id: 'q3',
      prompt: 'What does `rs.next()` do on a `ResultSet`?',
      options: [
        'It returns the number of rows',
        'It moves to the next row and returns `true`, or `false` if there are no more',
        'It runs the next query',
        'It closes the `ResultSet`',
      ],
      answer: 1,
      explanation: 'The cursor starts before the first row, which is why it has to be called before reading.',
    },
    {
      id: 'q4',
      prompt: 'Which method of `Statement` or `PreparedStatement` is used with a `DELETE`?',
      options: ['`executeQuery`', '`executeUpdate`', '`executeDelete`', '`next`'],
      answer: 1,
      explanation: 'It returns the number of deleted rows.',
    },
    {
      id: 'q5',
      prompt: 'A program builds the SQL like this: `"SELECT * FROM app_user WHERE login = \'" + login + "\'"`. What problem does it have?',
      options: [
        'None',
        'It is vulnerable to SQL injection: the user\'s text can alter the query',
        'It is slower, but safe',
        'It doesn\'t compile',
      ],
      answer: 1,
      explanation: 'The solution is a `PreparedStatement` with `?` placeholders.',
    },
    {
      id: 'q6',
      prompt: 'In `con.prepareStatement("SELECT * FROM product WHERE category = ? AND price < ?")`, how is the price assigned?',
      options: ['`ps.setDouble(0, price)`', '`ps.setDouble(1, price)`', '`ps.setDouble(2, price)`', '`ps.setDouble("price", price)`'],
      answer: 2,
      explanation: 'Placeholders are numbered from 1: the category is number 1 and the price, number 2.',
    },
    {
      id: 'q7',
      prompt: 'How do you get the identifier the database has assigned to a just-inserted row with an `AUTO_INCREMENT` key?',
      options: [
        'With `SELECT MAX(id)`',
        'By preparing the statement with `Statement.RETURN_GENERATED_KEYS` and reading `getGeneratedKeys()`',
        'With the value returned by `executeUpdate()`',
        'It can\'t be known',
      ],
      answer: 1,
      explanation: '`SELECT MAX(id)` may return the id of another simultaneous insertion.',
    },
    {
      id: 'q8',
      prompt: 'What happens to the changes of a transaction if `rollback()` is called?',
      options: ['They are committed', 'All the ones made since the start of the transaction are undone', 'Only the last one is undone', 'They are saved in a file'],
      answer: 1,
      explanation: 'It is what atomicity guarantees: all or nothing.',
    },
    {
      id: 'q9',
      prompt: 'What do you have to do for several statements to form a single transaction?',
      options: [
        'Nothing: they always do',
        'Turn off autocommit with `setAutoCommit(false)` and finish with `commit()` or `rollback()`',
        'Run them with `executeBatch()`',
        'Open one connection per statement',
      ],
      answer: 1,
      explanation: 'With autocommit on, each statement is committed separately.',
    },
    {
      id: 'q10',
      prompt: 'In the DAO pattern, where should the SQL code for products be?',
      options: [
        'Spread across the classes that need it',
        'In the user interface',
        'Only in the implementation of the product DAO',
        'In the `Product` class',
      ],
      answer: 2,
      explanation: 'The rest of the program works with objects and with the DAO interface.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut11-p1',
      type: 'code',
      title: 'Report by category',
      prompt:
        'Complete the method `report`: it takes the minimum price it receives and shows, for each **category**, how many products it has with a price **greater than or equal to** that minimum and the **value of their stock** (sum of price × stock), sorted alphabetically. Categories with no product meeting the condition don\'t appear. If none appears, show `No results`.\n\nUse **a single query** with `GROUP BY` and a **`PreparedStatement`** for the minimum.\n\nFor the input `20`:\n\n```text\ncomputers: 1 products, 2697.00 €\nperipherals: 2 products, 720.00 €\nscreens: 1 products, 949.95 €\n```',
      starter:
        REPORT_MAIN +
        java`
    static void report(Connection con, double minimum) throws SQLException {
        // Complete
    }
` + end,
      hint: '`SELECT category, COUNT(*), SUM(price * stock) FROM product WHERE price >= ? GROUP BY category ORDER BY category`',
      solution:
        REPORT_MAIN +
        java`
    static void report(Connection con, double minimum) throws SQLException {
        String sql = "SELECT category, COUNT(*), SUM(price * stock) FROM product WHERE price >= ? GROUP BY category ORDER BY category";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setDouble(1, minimum);
            int rows = 0;
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    System.out.printf("%s: %d products, %.2f €%n", rs.getString(1), rs.getInt(2), rs.getDouble(3));
                    rows++;
                }
            }
            if (rows == 0) {
                System.out.println("No results");
            }
        }
    }
` + end,
      require: [
        { pattern: 'GROUP\\s+BY', message: 'Group in SQL with `GROUP BY`.' },
        { pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Use a `PreparedStatement` for the minimum price.' },
      ],
      forbid: [{ pattern: '"\\s*\\+\\s*minimum\\b', message: 'Don\'t concatenate the minimum into the SQL.' }],
      tests: [
        { name: 'Minimum 20', stdin: '20\n', expected: 'computers: 1 products, 2697.00 €\nperipherals: 2 products, 720.00 €\nscreens: 1 products, 949.95 €\n' },
        { name: 'All', stdin: '0\n', expected: 'accessories: 1 products, 0.00 €\ncomputers: 1 products, 2697.00 €\nperipherals: 3 products, 1340.00 €\nscreens: 1 products, 949.95 €\n' },
        { name: 'None', stdin: '1000\n', expected: 'No results\n' },
      ],
    },
    {
      id: 'exam-prog-ut11-p2',
      type: 'code',
      title: 'All-or-nothing sales',
      prompt:
        'Complete the method `sell`, which records a sale of several products for a customer in a **transaction**. For each line (product and units):\n\n1. Subtract the stock with `UPDATE product SET stock = stock - ? WHERE id = ? AND stock >= ?`. If it doesn\'t modify any row (there isn\'t enough stock), the whole sale is **rejected**.\n2. Insert an order into the `orders` table (`customer_id`, `product_id`, `units`). If the customer doesn\'t exist, the foreign key will throw an `SQLException`, and the sale is rejected too.\n\nIf it is rejected, **nothing** from the sale must remain in the database: return `false`. If everything goes well, commit and return `true`. Leave autocommit turned on when finishing.\n\nEach line of the input is a sale: the customer and then pairs of product and units. The shop starts with 5 orders.\n\nFor the input:\n\n```text\n1 1 2 2 5\n2 3 1 4 9\n9 1 1\n```\n\nThe output is:\n\n```text\nSale 1: accepted (2 lines)\nSale 2: rejected\nSale 3: rejected\nOrders: 7\nStock: 1=10 2=35 3=5 4=3\n```',
      starter:
        SALES_MAIN +
        java`
    // Each element of lines is { productId, units }
    static boolean sell(Connection con, int customer, int[][] lines) throws SQLException {
        // Complete
        return false;
    }
` + end,
      hint: 'Prepare both statements inside the `try`. In the loop, if the `UPDATE` returns 0, `rollback` and `return false`. Catch the `SQLException` to `rollback` and return `false`. Turn autocommit back on in the `finally`.',
      solution:
        SALES_MAIN +
        java`
    static boolean sell(Connection con, int customer, int[][] lines) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement stock = con.prepareStatement("UPDATE product SET stock = stock - ? WHERE id = ? AND stock >= ?");
             PreparedStatement order = con.prepareStatement("INSERT INTO orders (customer_id, product_id, units) VALUES (?, ?, ?)")) {
            for (int[] l : lines) {
                stock.setInt(1, l[1]);
                stock.setInt(2, l[0]);
                stock.setInt(3, l[1]);
                if (stock.executeUpdate() == 0) {
                    con.rollback();
                    return false;
                }
                order.setInt(1, customer);
                order.setInt(2, l[0]);
                order.setInt(3, l[1]);
                order.executeUpdate();
            }
            con.commit();
            return true;
        } catch (SQLException e) {
            con.rollback();
            return false;
        } finally {
            con.setAutoCommit(true);
        }
    }
` + end,
      require: [
        { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Group the sale in a transaction.' },
        { pattern: '\\.\\s*rollback\\s*\\(', message: 'Undo the sale with `rollback()` if something fails.' },
      ],
      tests: [
        { name: 'Accepted, out of stock and non-existent customer', stdin: '1 1 2 2 5\n2 3 1 4 9\n9 1 1\n', expected: 'Sale 1: accepted (2 lines)\nSale 2: rejected\nSale 3: rejected\nOrders: 7\nStock: 1=10 2=35 3=5 4=3\n' },
        { name: 'Two accepted', stdin: '4 4 3\n3 3 5 1 12\n', expected: 'Sale 1: accepted (1 lines)\nSale 2: accepted (2 lines)\nOrders: 8\nStock: 1=0 2=40 3=0 4=0\n' },
      ],
    },
  ],
};
