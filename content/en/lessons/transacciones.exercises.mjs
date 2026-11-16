import { java } from '../../_helpers.mjs';
import { CREATE_SHOP } from '../../_shop.mjs';

const end = '\n' + CREATE_SHOP + '}\n';

const BANK = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:bank")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE account (id INT PRIMARY KEY, holder VARCHAR(20), balance DECIMAL(10,2) CHECK (balance >= 0))");
                st.execute("INSERT INTO account VALUES (1, 'Ada', 100), (2, 'Alan', 50), (3, 'Grace', 0)");
            }
            while (keyboard.hasNextInt()) {
                int source = keyboard.nextInt(), target = keyboard.nextInt();
                double amount = keyboard.nextDouble();
                System.out.println(transfer(con, source, target, amount) ? "done" : "cancelled");
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT holder, balance FROM account ORDER BY id")) {
                while (rs.next()) System.out.printf("%s: %.2f%n", rs.getString(1), rs.getDouble(2));
            }
        }
    }
`;

export default [
  {
    id: 'transaccion-1',
    type: 'code',
    title: 'An atomic transfer',
    prompt:
      'Complete `transfer` so that it moves money between two accounts in a **transaction**: first it adds to the target and then it subtracts from the source. The table has a `CHECK (balance >= 0)`, so if the source doesn\'t have enough balance the subtraction throws `SQLException`: in that case, undo **everything** (the addition too) with `rollback()` and return `false`. If everything goes well, `commit()` and return `true`. At the end, leave autocommit turned on.\n\nEach line of the input is a transfer: source, target and amount.\n\nFor the input:\n\n```text\n1 2 30\n2 3 500\n```\n\nThe output is:\n\n```text\ndone\ncancelled\nAda: 70.00\nAlan: 80.00\nGrace: 0.00\n```',
    starter:
      BANK +
      java`
    static boolean transfer(Connection con, int source, int target, double amount) throws SQLException {
        try (PreparedStatement add = con.prepareStatement("UPDATE account SET balance = balance + ? WHERE id = ?");
             PreparedStatement subtract = con.prepareStatement("UPDATE account SET balance = balance - ? WHERE id = ?")) {
            add.setDouble(1, amount);
            add.setInt(2, target);
            add.executeUpdate();
            subtract.setDouble(1, amount);
            subtract.setInt(2, source);
            subtract.executeUpdate();
            return true;
        } catch (SQLException e) {
            return false;
        }
    }
}
`,
    hint: 'Put `con.setAutoCommit(false);` before the `try`, `con.commit();` before the `return true`, `con.rollback();` in the `catch` and `con.setAutoCommit(true);` in a `finally`.',
    solution:
      BANK +
      java`
    static boolean transfer(Connection con, int source, int target, double amount) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement add = con.prepareStatement("UPDATE account SET balance = balance + ? WHERE id = ?");
             PreparedStatement subtract = con.prepareStatement("UPDATE account SET balance = balance - ? WHERE id = ?")) {
            add.setDouble(1, amount);
            add.setInt(2, target);
            add.executeUpdate();
            subtract.setDouble(1, amount);
            subtract.setInt(2, source);
            subtract.executeUpdate();
            con.commit();
            return true;
        } catch (SQLException e) {
            con.rollback();
            return false;
        } finally {
            con.setAutoCommit(true);
        }
    }
}
`,
    require: [
      { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Turn off autocommit to start the transaction.' },
      { pattern: '\\.\\s*commit\\s*\\(', message: 'Commit with `commit()` if everything goes well.' },
      { pattern: '\\.\\s*rollback\\s*\\(', message: 'Undo with `rollback()` if something fails.' },
    ],
    tests: [
      { name: 'One fine and one without balance', stdin: '1 2 30\n2 3 500\n', expected: 'done\ncancelled\nAda: 70.00\nAlan: 80.00\nGrace: 0.00\n' },
      { name: 'Emptying an account and then failing', stdin: '2 3 50\n2 1 0.01\n3 1 50\n', expected: 'done\ncancelled\ndone\nAda: 150.00\nAlan: 0.00\nGrace: 0.00\n' },
    ],
  },
  {
    id: 'transaccion-2',
    type: 'code',
    title: 'Fulfilling a whole order',
    prompt:
      'An order of several products is only fulfilled if there is stock of **all** of them. Complete `fulfil`: in a transaction, for each line (product and units) subtract the stock with `UPDATE product SET stock = stock - ? WHERE id = ? AND stock >= ?`. If any update doesn\'t modify any row (`executeUpdate()` returns 0, because there isn\'t enough stock), undo everything and return `false`. If they all go well, commit and return `true`.\n\nEach line of the input is an order: pairs of product and units.\n\nFor the input:\n\n```text\n1 2 2 10\n3 1 4 5\n```\n\nThe output is:\n\n```text\nOrder 1: fulfilled\nOrder 2: out of stock\nStock: 1=10 2=30 3=5 4=3\n```\n\n(The second order asks for 5 laptops and there are only 3, so the monitor isn\'t subtracted either.)',
    starter:
      java`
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
                int[][] lines = new int[p.length / 2][2];
                for (int i = 0; i < lines.length; i++) {
                    lines[i][0] = Integer.parseInt(p[2 * i]);
                    lines[i][1] = Integer.parseInt(p[2 * i + 1]);
                }
                System.out.println("Order " + n++ + ": " + (fulfil(con, lines) ? "fulfilled" : "out of stock"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT id, stock FROM product WHERE id <= 4 ORDER BY id")) {
                StringBuilder sb = new StringBuilder("Stock:");
                while (rs.next()) sb.append(' ').append(rs.getInt(1)).append('=').append(rs.getInt(2));
                System.out.println(sb);
            }
        }
    }

    // Each element of lines is { productId, units }
    static boolean fulfil(Connection con, int[][] lines) throws SQLException {
        // Complete
        return false;
    }
` + end,
    hint: '`con.setAutoCommit(false)`; in a `try` with the `PreparedStatement`, go through the lines and, if `ps.executeUpdate() == 0`, `con.rollback(); return false;`. After the loop, `con.commit(); return true;`. In the `catch`, `rollback`; in the `finally`, turn autocommit back on.',
    solution:
      java`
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
                int[][] lines = new int[p.length / 2][2];
                for (int i = 0; i < lines.length; i++) {
                    lines[i][0] = Integer.parseInt(p[2 * i]);
                    lines[i][1] = Integer.parseInt(p[2 * i + 1]);
                }
                System.out.println("Order " + n++ + ": " + (fulfil(con, lines) ? "fulfilled" : "out of stock"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT id, stock FROM product WHERE id <= 4 ORDER BY id")) {
                StringBuilder sb = new StringBuilder("Stock:");
                while (rs.next()) sb.append(' ').append(rs.getInt(1)).append('=').append(rs.getInt(2));
                System.out.println(sb);
            }
        }
    }

    static boolean fulfil(Connection con, int[][] lines) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement ps = con.prepareStatement("UPDATE product SET stock = stock - ? WHERE id = ? AND stock >= ?")) {
            for (int[] l : lines) {
                ps.setInt(1, l[1]);
                ps.setInt(2, l[0]);
                ps.setInt(3, l[1]);
                if (ps.executeUpdate() == 0) {
                    con.rollback();
                    return false;
                }
            }
            con.commit();
            return true;
        } catch (SQLException e) {
            con.rollback();
            throw e;
        } finally {
            con.setAutoCommit(true);
        }
    }
` + end,
    require: [
      { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Group the updates in a transaction.' },
      { pattern: '\\.\\s*rollback\\s*\\(', message: 'Undo with `rollback()` if any product is short of stock.' },
    ],
    tests: [
      { name: 'One fulfilled and one not', stdin: '1 2 2 10\n3 1 4 5\n', expected: 'Order 1: fulfilled\nOrder 2: out of stock\nStock: 1=10 2=30 3=5 4=3\n' },
      { name: 'Using up exactly', stdin: '4 3\n4 1\n', expected: 'Order 1: fulfilled\nOrder 2: out of stock\nStock: 1=12 2=40 3=5 4=0\n' },
    ],
  },
  {
    id: 'transaccion-3',
    type: 'quiz',
    title: 'Atomicity',
    prompt: 'What does the **atomicity** of a transaction guarantee?',
    options: [
      'That it is very fast',
      'That all its operations are done or none',
      'That nobody else can use the database',
      'That the data is encrypted',
    ],
    answer: 1,
    explanation: 'If one operation fails, the `rollback` undoes the previous ones of the same transaction.',
  },
  {
    id: 'transaccion-4',
    type: 'quiz',
    title: 'Autocommit',
    prompt: 'With autocommit on (the default), what happens after each `executeUpdate`?',
    options: [
      'Nothing until `commit()` is called',
      'The change is committed immediately',
      'The change is undone when the connection is closed',
      'A new transaction is opened that has to be committed',
    ],
    answer: 1,
    explanation: 'Each statement is its own transaction. To group several, it is turned off with `setAutoCommit(false)`.',
  },
  {
    id: 'transaccion-5',
    type: 'quiz',
    title: 'Forgetting the commit',
    prompt: 'A program does `setAutoCommit(false)`, runs three `INSERT`s and closes the connection without calling `commit()`. What happens to the data?',
    options: [
      'All three are saved',
      'They aren\'t saved: the transaction hasn\'t been committed',
      'Only the last one is saved',
      'They are saved in a temporary file',
    ],
    answer: 1,
    explanation: 'Without `commit()` the changes aren\'t final; on closing, the pending transaction is undone.',
  },
  {
    id: 'transaccion-6',
    type: 'quiz',
    title: 'Isolation',
    prompt: 'Which isolation level makes simultaneous transactions behave as if they ran one at a time?',
    options: ['`READ_UNCOMMITTED`', '`READ_COMMITTED`', '`REPEATABLE_READ`', '`SERIALIZABLE`'],
    answer: 3,
    explanation: 'It is the safest and also the slowest, because it forces waiting more often.',
  },
];
