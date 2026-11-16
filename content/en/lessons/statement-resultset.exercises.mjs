import { java } from '../../_helpers.mjs';
import { CREATE_SHOP } from '../../_shop.mjs';

const end = '\n' + CREATE_SHOP + '}\n';

export default [
  {
    id: 'resultset-1',
    type: 'code',
    title: 'The catalogue',
    prompt:
      'Query the shop\'s `product` table and show all the products **sorted by name**, with their price with two decimals, in the format `name: price €`.\n\nThe output is:\n\n```text\nHDMI Cable: 7.25 €\nKeyboard: 30.00 €\nLaptop: 899.00 €\nMonitor: 189.99 €\nMouse: 15.50 €\nWebcam: 45.00 €\n```',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

            // Query the products sorted by name

        }
    }
` + end,
    hint: '`try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT name, price FROM product ORDER BY name")) { while (rs.next()) { ... } }`',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT name, price FROM product ORDER BY name")) {
                while (rs.next()) {
                    System.out.printf("%s: %.2f €%n", rs.getString("name"), rs.getDouble("price"));
                }
            }
        }
    }
` + end,
    require: [
      { pattern: '\\.\\s*executeQuery\\s*\\(', message: 'Run the query with `executeQuery`.' },
      { pattern: 'ORDER\\s+BY', message: 'Sort in SQL, with `ORDER BY`.' },
    ],
    tests: [{ name: 'Sorted catalogue', expected: 'HDMI Cable: 7.25 €\nKeyboard: 30.00 €\nLaptop: 899.00 €\nMonitor: 189.99 €\nMouse: 15.50 €\nWebcam: 45.00 €\n' }],
  },
  {
    id: 'resultset-2',
    type: 'code',
    title: 'Let the database calculate',
    prompt:
      'With **a single query** that uses aggregate functions (`COUNT`, `SUM`, `AVG`), show how many products there are, the total value of the warehouse (price × stock) and the average price.\n\nThe output is:\n\n```text\nProducts: 6\nWarehouse value: 4,986.95 €\nAverage price: 197.79 €\n```\n\n(The thousands separator is added by `%,.2f`.)',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

        }
    }
` + end,
    hint: '`SELECT COUNT(*), SUM(price * stock), AVG(price) FROM product` and, after `rs.next()`, read the columns by position: `rs.getInt(1)`, `rs.getDouble(2)`, `rs.getDouble(3)`.',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(price * stock), AVG(price) FROM product")) {
                rs.next();
                System.out.println("Products: " + rs.getInt(1));
                System.out.printf("Warehouse value: %,.2f €%n", rs.getDouble(2));
                System.out.printf("Average price: %,.2f €%n", rs.getDouble(3));
            }
        }
    }
` + end,
    require: [{ pattern: 'SUM\\s*\\(', message: 'Calculate the total value in SQL, with `SUM`.' }],
    forbid: [{ pattern: 'while\\s*\\(\\s*rs\\s*\\.\\s*next', message: 'Don\'t go through the rows: let the database do the calculation in a single result row.' }],
    tests: [{ name: 'Summary', expected: 'Products: 6\nWarehouse value: 4,986.95 €\nAverage price: 197.79 €\n' }],
  },
  {
    id: 'resultset-3',
    type: 'code',
    title: 'Orders with JOIN',
    prompt:
      'Show each order with the **customer\'s name**, the **product\'s name**, the units and the amount (units × price), sorted by customer and, when equal, by product. Use a query with `JOIN` and aliases for the two `name` columns.\n\nThe output is:\n\n```text\nAda · Keyboard · 2 · 60.00 €\nAda · Monitor · 1 · 189.99 €\nAlan · Mouse · 3 · 46.50 €\nGrace · Laptop · 1 · 899.00 €\nGrace · Mouse · 1 · 15.50 €\n```',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

        }
    }
` + end,
    hint: '`SELECT c.name AS customer, p.name AS product, o.units, o.units * p.price AS amount FROM orders o JOIN customer c ON c.id = o.customer_id JOIN product p ON p.id = o.product_id ORDER BY customer, product`',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

            String sql = """
                    SELECT c.name AS customer, p.name AS product, o.units, o.units * p.price AS amount
                    FROM orders o
                    JOIN customer c ON c.id = o.customer_id
                    JOIN product p ON p.id = o.product_id
                    ORDER BY customer, product
                    """;
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
                while (rs.next()) {
                    System.out.printf("%s · %s · %d · %.2f €%n", rs.getString("customer"), rs.getString("product"),
                            rs.getInt("units"), rs.getDouble("amount"));
                }
            }
        }
    }
` + end,
    require: [{ pattern: '\\bJOIN\\b', message: 'Combine the tables with `JOIN`.' }],
    tests: [{ name: 'Orders', expected: 'Ada · Keyboard · 2 · 60.00 €\nAda · Monitor · 1 · 189.99 €\nAlan · Mouse · 3 · 46.50 €\nGrace · Laptop · 1 · 899.00 €\nGrace · Mouse · 1 · 15.50 €\n' }],
  },
  {
    id: 'resultset-4',
    type: 'code',
    title: 'From rows to objects',
    prompt:
      'Complete the method `listProducts(Connection con)`: it must query all the products and return a `List<Product>` (a record) with one object per row, in `id` order. `main` (already written) uses the list without knowing anything about SQL: it shows the products **out of stock** and the most expensive one.\n\nThe output is:\n\n```text\nOut of stock: [HDMI Cable]\nMost expensive: Laptop\n```',
    starter:
      java`
import java.sql.*;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            List<Product> products = listProducts(con);

            System.out.println("Out of stock: " + products.stream().filter(p -> p.stock() == 0).map(Product::name).toList());
            System.out.println("Most expensive: " + products.stream().max(Comparator.comparingDouble(Product::price)).get().name());
        }
    }

    static List<Product> listProducts(Connection con) throws SQLException {
        List<Product> list = new ArrayList<>();
        // Complete
        return list;
    }
` + end + java`
record Product(int id, String name, double price, int stock) { }
`,
    hint: 'Go through `SELECT id, name, price, stock FROM product ORDER BY id` and, in each row, `list.add(new Product(rs.getInt("id"), rs.getString("name"), rs.getDouble("price"), rs.getInt("stock")));`',
    solution:
      java`
import java.sql.*;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            List<Product> products = listProducts(con);

            System.out.println("Out of stock: " + products.stream().filter(p -> p.stock() == 0).map(Product::name).toList());
            System.out.println("Most expensive: " + products.stream().max(Comparator.comparingDouble(Product::price)).get().name());
        }
    }

    static List<Product> listProducts(Connection con) throws SQLException {
        List<Product> list = new ArrayList<>();
        try (Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT id, name, price, stock FROM product ORDER BY id")) {
            while (rs.next()) {
                list.add(new Product(rs.getInt("id"), rs.getString("name"), rs.getDouble("price"), rs.getInt("stock")));
            }
        }
        return list;
    }
` + end + java`
record Product(int id, String name, double price, int stock) { }
`,
    require: [{ pattern: 'new\\s+Product\\s*\\(', message: 'Create a `Product` object for each row.' }],
    tests: [{ name: 'List of objects', expected: 'Out of stock: [HDMI Cable]\nMost expensive: Laptop\n' }],
  },
  {
    id: 'resultset-5',
    type: 'quiz',
    title: 'The cursor',
    prompt: 'Where is a `ResultSet` just obtained with `executeQuery` positioned?',
    options: ['On the first row', 'Before the first row: you have to call `next()`', 'On the last row', 'Outside the table, and it can\'t move'],
    answer: 1,
    explanation: 'That\'s why the typical loop is `while (rs.next()) { ... }`.',
  },
  {
    id: 'resultset-6',
    type: 'quiz',
    title: 'Which method to use',
    prompt: 'Which `Statement` method is used to run an `UPDATE`?',
    options: ['`executeQuery`', '`executeUpdate`, which returns how many rows it has modified', '`next`', '`getUpdate`'],
    answer: 1,
    explanation: '`executeQuery` is only for `SELECT`, because it returns a `ResultSet`.',
  },
];
