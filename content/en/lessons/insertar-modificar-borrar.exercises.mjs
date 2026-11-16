import { java } from '../../_helpers.mjs';
import { CREATE_SHOP } from '../../_shop.mjs';

const end = '\n' + CREATE_SHOP + '}\n';

const LIST = java`
    static void list(Connection con) throws SQLException {
        try (Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT id, name, price, stock FROM product ORDER BY id")) {
            while (rs.next()) {
                System.out.printf("%d %s %.2f %d%n", rs.getInt(1), rs.getString(2), rs.getDouble(3), rs.getInt(4));
            }
        }
    }
`;

export default [
  {
    id: 'modificar-1',
    type: 'code',
    title: 'Adding a product',
    prompt:
      'Complete the method `insert`, which adds a product with an `INSERT` and a `PreparedStatement`, and returns the number of rows inserted. `main` reads the product (id, price, stock and name, which may contain spaces), inserts it and lists the table.\n\nFor the input `7 12.5 20 XL Mouse Mat`:\n\n```text\nInserted: 1\n...\n7 XL Mouse Mat 12.50 20\n```\n\n(Before the new one, the six products of the shop appear.)',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        int id = keyboard.nextInt();
        double price = keyboard.nextDouble();
        int stock = keyboard.nextInt();
        String name = keyboard.nextLine().trim();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            System.out.println("Inserted: " + insert(con, id, name, price, stock));
            list(con);
        }
    }

    static int insert(Connection con, int id, String name, double price, int stock) throws SQLException {
        // Complete: the category of the new product is "accessories"
        return 0;
    }
` + LIST + end,
    hint: '`INSERT INTO product (id, name, category, price, stock) VALUES (?, ?, \'accessories\', ?, ?)` and return `ps.executeUpdate()`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        int id = keyboard.nextInt();
        double price = keyboard.nextDouble();
        int stock = keyboard.nextInt();
        String name = keyboard.nextLine().trim();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            System.out.println("Inserted: " + insert(con, id, name, price, stock));
            list(con);
        }
    }

    static int insert(Connection con, int id, String name, double price, int stock) throws SQLException {
        String sql = "INSERT INTO product (id, name, category, price, stock) VALUES (?, ?, 'accessories', ?, ?)";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.setString(2, name);
            ps.setDouble(3, price);
            ps.setInt(4, stock);
            return ps.executeUpdate();
        }
    }
` + LIST + end,
    require: [{ pattern: 'INSERT\\s+INTO\\s+product', message: 'Insert with `INSERT INTO product ...`.' }],
    tests: [
      {
        name: 'Mouse mat',
        stdin: '7 12.5 20 XL Mouse Mat\n',
        expected: 'Inserted: 1\n1 Keyboard 30.00 12\n2 Mouse 15.50 40\n3 Monitor 189.99 5\n4 Laptop 899.00 3\n5 HDMI Cable 7.25 0\n6 Webcam 45.00 8\n7 XL Mouse Mat 12.50 20\n',
      },
    ],
  },
  {
    id: 'modificar-2',
    type: 'code',
    title: 'Raising the prices of a category',
    prompt:
      'Complete the method `raisePrices`, which raises by a percentage the price of all the products of a category with **a single `UPDATE`**, and returns how many products have been modified. `main` reads the category and the percentage and lists the table.\n\nFor the input `peripherals 10`:\n\n```text\nModified: 3\n1 Keyboard 33.00 12\n2 Mouse 17.05 40\n3 Monitor 189.99 5\n4 Laptop 899.00 3\n5 HDMI Cable 7.25 0\n6 Webcam 49.50 8\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        String category = keyboard.next();
        double percent = keyboard.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            System.out.println("Modified: " + raisePrices(con, category, percent));
            list(con);
        }
    }

    static int raisePrices(Connection con, String category, double percent) throws SQLException {
        // Complete
        return 0;
    }
` + LIST + end,
    hint: '`UPDATE product SET price = price * ? WHERE category = ?`, with `ps.setDouble(1, 1 + percent / 100)`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        String category = keyboard.next();
        double percent = keyboard.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            System.out.println("Modified: " + raisePrices(con, category, percent));
            list(con);
        }
    }

    static int raisePrices(Connection con, String category, double percent) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("UPDATE product SET price = price * ? WHERE category = ?")) {
            ps.setDouble(1, 1 + percent / 100);
            ps.setString(2, category);
            return ps.executeUpdate();
        }
    }
` + LIST + end,
    require: [{ pattern: 'UPDATE\\s+product\\s+SET', message: 'Modify with an `UPDATE product SET ...`.' }],
    forbid: [{ pattern: 'while\\s*\\([^)]*next\\s*\\(\\s*\\)\\s*\\)[\\s\\S]*UPDATE', message: 'Do it with a single `UPDATE`, without going through the rows.' }],
    tests: [
      { name: 'Peripherals +10 %', stdin: 'peripherals 10\n', expected: 'Modified: 3\n1 Keyboard 33.00 12\n2 Mouse 17.05 40\n3 Monitor 189.99 5\n4 Laptop 899.00 3\n5 HDMI Cable 7.25 0\n6 Webcam 49.50 8\n' },
      { name: 'Category that doesn\'t exist', stdin: 'toys 50\n', expected: 'Modified: 0\n1 Keyboard 30.00 12\n2 Mouse 15.50 40\n3 Monitor 189.99 5\n4 Laptop 899.00 3\n5 HDMI Cable 7.25 0\n6 Webcam 45.00 8\n' },
    ],
  },
  {
    id: 'modificar-3',
    type: 'code',
    title: 'A new order and its id',
    prompt:
      'Complete `createOrder`: it inserts an order (customer, product and units) and returns the **id the database has assigned to it** (the `id` column of `orders` is `AUTO_INCREMENT`). Use `Statement.RETURN_GENERATED_KEYS` and `getGeneratedKeys()`. If the customer or the product doesn\'t exist, the database will throw an exception because of the foreign key: catch it in `main`, which already does.\n\nThe shop already has 5 orders. For the input `2 4 1 9 1 1` (two orders: customer 2, product 4, 1 unit; and customer 9, who doesn\'t exist):\n\n```text\nOrder 6 created\nThe order couldn\'t be created\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            while (keyboard.hasNextInt()) {
                int customer = keyboard.nextInt(), product = keyboard.nextInt(), units = keyboard.nextInt();
                try {
                    System.out.println("Order " + createOrder(con, customer, product, units) + " created");
                } catch (SQLException e) {
                    System.out.println("The order couldn't be created");
                }
            }
        }
    }

    static int createOrder(Connection con, int customer, int product, int units) throws SQLException {
        // Complete
        return 0;
    }
` + end,
    hint: '`con.prepareStatement("INSERT INTO orders (customer_id, product_id, units) VALUES (?, ?, ?)", Statement.RETURN_GENERATED_KEYS)`; after `executeUpdate()`, `ResultSet keys = ps.getGeneratedKeys(); keys.next(); return keys.getInt(1);`',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            while (keyboard.hasNextInt()) {
                int customer = keyboard.nextInt(), product = keyboard.nextInt(), units = keyboard.nextInt();
                try {
                    System.out.println("Order " + createOrder(con, customer, product, units) + " created");
                } catch (SQLException e) {
                    System.out.println("The order couldn't be created");
                }
            }
        }
    }

    static int createOrder(Connection con, int customer, int product, int units) throws SQLException {
        String sql = "INSERT INTO orders (customer_id, product_id, units) VALUES (?, ?, ?)";
        try (PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setInt(1, customer);
            ps.setInt(2, product);
            ps.setInt(3, units);
            ps.executeUpdate();
            try (ResultSet keys = ps.getGeneratedKeys()) {
                keys.next();
                return keys.getInt(1);
            }
        }
    }
` + end,
    require: [{ pattern: 'getGeneratedKeys\\s*\\(', message: 'Read the assigned id with `getGeneratedKeys()`.' }],
    tests: [
      { name: 'One valid and one not', stdin: '2 4 1 9 1 1\n', expected: 'Order 6 created\nThe order couldn\'t be created\n' },
      { name: 'Two in a row', stdin: '1 2 5 4 6 1\n', expected: 'Order 6 created\nOrder 7 created\n' },
    ],
  },
  {
    id: 'modificar-4',
    type: 'code',
    title: 'Deleting carefully',
    prompt:
      'Complete `deleteCustomer`: it deletes the customer with that id and returns `true` if it has been deleted. But a customer with orders can\'t be deleted (the foreign key prevents it): in that case, catch the `SQLException` and return `false`. If the id doesn\'t exist, `executeUpdate` returns 0: return `false` as well.\n\nFor the input `4 1 99`:\n\n```text\nCustomer 4: deleted\nCustomer 1: not deleted\nCustomer 99: not deleted\n3 customers left\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            while (keyboard.hasNextInt()) {
                int id = keyboard.nextInt();
                System.out.println("Customer " + id + ": " + (deleteCustomer(con, id) ? "deleted" : "not deleted"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM customer")) {
                rs.next();
                System.out.println(rs.getInt(1) + " customers left");
            }
        }
    }

    static boolean deleteCustomer(Connection con, int id) {
        // Complete
        return false;
    }
` + end,
    hint: '`try (PreparedStatement ps = con.prepareStatement("DELETE FROM customer WHERE id = ?")) { ps.setInt(1, id); return ps.executeUpdate() > 0; } catch (SQLException e) { return false; }`',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            while (keyboard.hasNextInt()) {
                int id = keyboard.nextInt();
                System.out.println("Customer " + id + ": " + (deleteCustomer(con, id) ? "deleted" : "not deleted"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM customer")) {
                rs.next();
                System.out.println(rs.getInt(1) + " customers left");
            }
        }
    }

    static boolean deleteCustomer(Connection con, int id) {
        try (PreparedStatement ps = con.prepareStatement("DELETE FROM customer WHERE id = ?")) {
            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            return false;
        }
    }
` + end,
    require: [{ pattern: 'DELETE\\s+FROM\\s+customer\\s+WHERE', message: 'Delete with `DELETE FROM customer WHERE id = ?`.' }],
    tests: [
      { name: 'Without orders, with orders and non-existent', stdin: '4 1 99\n', expected: 'Customer 4: deleted\nCustomer 1: not deleted\nCustomer 99: not deleted\n3 customers left\n' },
      { name: 'Nothing to delete', stdin: '\n', expected: '4 customers left\n' },
    ],
  },
  {
    id: 'modificar-5',
    type: 'quiz',
    title: 'What executeUpdate returns',
    prompt: 'What does `executeUpdate()` return after a `DELETE FROM product WHERE stock = 0`?',
    options: ['A `ResultSet` with the deleted rows', 'The number of deleted rows', '`true` if it went well', 'Nothing: it is `void`'],
    answer: 1,
    explanation: 'If there was no row matching the `WHERE`, it returns 0.',
  },
  {
    id: 'modificar-6',
    type: 'quiz',
    title: 'Without WHERE',
    prompt: 'What does `UPDATE product SET stock = 0` do?',
    options: ['It doesn\'t compile', 'It sets the stock of the first product to 0', 'It sets the stock of all the products to 0', 'It throws an exception because WHERE is missing'],
    answer: 2,
    explanation: 'Without `WHERE`, `UPDATE` and `DELETE` affect all the rows. It is a classic and very dangerous mistake.',
  },
];
