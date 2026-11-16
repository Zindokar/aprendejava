With the connection open, the most common thing is to **query**: ask the database for some rows and go through them from Java. Two interfaces are used for that: **`Statement`**, which sends the SQL statement, and **`ResultSet`**, which contains the rows of the result.

## Statement

A `Statement` is created from the connection and has three methods for running SQL:

| Method | For | Returns |
| --- | --- | --- |
| `executeQuery(sql)` | `SELECT` | A `ResultSet` with the rows |
| `executeUpdate(sql)` | `INSERT`, `UPDATE`, `DELETE` (and `CREATE`, `DROP`…) | An `int`: how many rows have been modified |
| `execute(sql)` | Any statement | `true` if the result is a `ResultSet` |

## Going through a ResultSet

A **`ResultSet`** works like a **cursor**: it starts positioned **before** the first row, and each call to **`next()`** moves to the next one and returns `true`, or `false` when there are none left. In each row the columns are read with the `getXxx` methods:

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT id, name, price, stock FROM product ORDER BY price DESC")) {
                while (rs.next()) {
                    int id = rs.getInt("id");
                    String name = rs.getString("name");
                    double price = rs.getDouble("price");
                    int stock = rs.getInt("stock");
                    System.out.printf("%d %-12s %8.2f € (%d in stock)%n", id, name, price, stock);
                }
            }
        }
    }

    static void createShop(Connection con) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.execute("CREATE TABLE product (id INT PRIMARY KEY, name VARCHAR(40), category VARCHAR(20), price DECIMAL(8,2), stock INT)");
            st.execute("INSERT INTO product VALUES (1, 'Keyboard', 'peripherals', 30.00, 12), (2, 'Mouse', 'peripherals', 15.50, 40), "
                    + "(3, 'Monitor', 'screens', 189.99, 5), (4, 'Laptop', 'computers', 899.00, 3), "
                    + "(5, 'HDMI Cable', 'accessories', 7.25, 0), (6, 'Webcam', 'peripherals', 45.00, 8)");
        }
    }
}
```

The `while (rs.next())` loop is the basic JDBC pattern, just as `while ((line = in.readLine()) != null)` was for files.

## Reading the columns

| SQL type | Method | Java type |
| --- | --- | --- |
| `INT`, `INTEGER` | `getInt` | `int` |
| `BIGINT` | `getLong` | `long` |
| `DECIMAL`, `NUMERIC` | `getDouble` or `getBigDecimal` | `double` or `BigDecimal` |
| `VARCHAR`, `CHAR`, `TEXT` | `getString` | `String` |
| `BOOLEAN` | `getBoolean` | `boolean` |
| `DATE` | `getDate` or `getObject(col, LocalDate.class)` | `java.sql.Date` or `LocalDate` |
| `TIMESTAMP` | `getTimestamp` or `getObject(col, LocalDateTime.class)` | `LocalDateTime` |

Columns can be given by **name** (`rs.getString("name")`, clearer) or by **position**, starting at **1** (`rs.getString(2)`), which is what is used with calculated columns such as `COUNT(*)`.

For money amounts, a real application uses `BigDecimal` instead of `double`, to avoid the rounding errors of decimals (you saw it in unit 4).

### Null values

If a column is `NULL`, `getString` returns `null`, but `getInt` and `getDouble` return **`0`**. To tell a real 0 from a null value, you ask afterwards with `rs.wasNull()`.

## Queries with calculations

The heavy work (filtering, sorting, grouping, adding up) is best done **in SQL**, which is what the database system is designed for, and not by bringing all the rows into Java to calculate there:

```java
// Bad: bring everything and add up in Java
ResultSet rs = st.executeQuery("SELECT price, stock FROM product");
double total = 0;
while (rs.next()) total += rs.getDouble(1) * rs.getInt(2);

// Good: let the database calculate it
ResultSet rs = st.executeQuery("SELECT SUM(price * stock) FROM product");
rs.next();
double total = rs.getDouble(1);
```

With a ten-row table it doesn't matter; with ten million, the difference is huge.

## Queries with JOIN

Queries can combine tables, exactly as in the Databases module. From Java only the text of the SQL changes:

```java
String sql = """
        SELECT c.name, p.name AS product, o.units
        FROM orders o
        JOIN customer c ON c.id = o.customer_id
        JOIN product p ON p.id = o.product_id
        ORDER BY c.name
        """;
```

When two columns have the same name in different tables (`c.name` and `p.name`), they are given an **alias** with `AS` so they can be read by name without ambiguity.

## Turning rows into objects

In an object-oriented program, each row is usually turned into an **object** (a record is perfect for that), and the rest of the program works with the list of objects, without knowing anything about SQL:

```java
record Product(int id, String name, double price, int stock) { }

List<Product> products = new ArrayList<>();
while (rs.next()) {
    products.add(new Product(rs.getInt("id"), rs.getString("name"),
                             rs.getDouble("price"), rs.getInt("stock")));
}
```

It's the first step towards the DAO pattern of the last lesson of the unit.

> **Watch out:** Don't forget to call `next()` before reading the first row: the cursor starts **before** it. If you call `getInt` without `next()`, an `SQLException` is thrown.

> **Moka:** Let the database do what it does best: filter, sort and summarize. Bring to Java only the rows you really need.
