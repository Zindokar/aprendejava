Querying is only half the job: applications also **save** new data, **modify** it and **delete** it. In JDBC, the three operations are done the same way: a `PreparedStatement` with the `INSERT`, `UPDATE` or `DELETE` statement and the **`executeUpdate()`** method.

## executeUpdate

Unlike `executeQuery`, **`executeUpdate()`** doesn't return rows, but an **`int`**: the **number of affected rows**. It is very useful for checking that the operation has done what was expected.

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE product (id INT PRIMARY KEY, name VARCHAR(40), price DECIMAL(8,2), stock INT)");
            }

            // INSERT
            try (PreparedStatement ps = con.prepareStatement("INSERT INTO product VALUES (?, ?, ?, ?)")) {
                ps.setInt(1, 1);
                ps.setString(2, "Keyboard");
                ps.setDouble(3, 30);
                ps.setInt(4, 12);
                System.out.println("Inserted: " + ps.executeUpdate());
            }

            // UPDATE
            try (PreparedStatement ps = con.prepareStatement("UPDATE product SET price = price * ? WHERE id = ?")) {
                ps.setDouble(1, 1.10);
                ps.setInt(2, 1);
                System.out.println("Modified: " + ps.executeUpdate());
            }

            // DELETE of an id that doesn't exist
            try (PreparedStatement ps = con.prepareStatement("DELETE FROM product WHERE id = ?")) {
                ps.setInt(1, 99);
                int deleted = ps.executeUpdate();
                System.out.println(deleted == 0 ? "That product didn't exist" : "Deleted: " + deleted);
            }
        }
    }
}
```

An `UPDATE` or a `DELETE` without `WHERE` affects **all** the rows of the table. The number returned by `executeUpdate` will warn you, but it will be too late: always check the `WHERE`.

## Automatically generated keys

Many tables have a primary key assigned by the database itself (`AUTO_INCREMENT` in MySQL and H2, `SERIAL` or `IDENTITY` in PostgreSQL). When inserting, you often need to know **which identifier has been assigned**, for example to create the lines of an order afterwards. It is requested when preparing the statement and read with `getGeneratedKeys()`:

```java
String sql = "INSERT INTO orders (customer_id, product_id, units) VALUES (?, ?, ?)";
try (PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
    ps.setInt(1, customerId);
    ps.setInt(2, productId);
    ps.setInt(3, units);
    ps.executeUpdate();
    try (ResultSet keys = ps.getGeneratedKeys()) {
        keys.next();
        int newId = keys.getInt(1);
        System.out.println("Order created with id " + newId);
    }
}
```

## Integrity errors

The database protects its **constraints**: unique primary keys, foreign keys that must exist, `NOT NULL` columns, `CHECK`… If an operation breaks them, `executeUpdate` throws an **`SQLException`** (specifically, a subclass such as `SQLIntegrityConstraintViolationException`), and the operation isn't done.

```java
try {
    ps.executeUpdate();
} catch (SQLIntegrityConstraintViolationException e) {
    System.out.println("A product with that code already exists");
}
```

It is better to let the database enforce the rules (and catch the error) than to check beforehand with a query: between the check and the insertion, another user could have inserted the same data.

## Many operations: batches

To insert or modify many rows, instead of running the statements one by one they can be grouped in a **batch**, which is sent all at once:

```java
try (PreparedStatement ps = con.prepareStatement("INSERT INTO product VALUES (?, ?, ?, ?)")) {
    for (Product p : newOnes) {
        ps.setInt(1, p.id());
        ps.setString(2, p.name());
        ps.setDouble(3, p.price());
        ps.setInt(4, p.stock());
        ps.addBatch();                       // it accumulates
    }
    int[] results = ps.executeBatch();       // they are all sent together
}
```

With thousands of rows, the time difference is huge, because the number of trips to the database is reduced.

## Summary

| Operation | SQL | Method | Returns |
| --- | --- | --- | --- |
| Query | `SELECT` | `executeQuery()` | `ResultSet` |
| Insert | `INSERT` | `executeUpdate()` | Rows inserted |
| Modify | `UPDATE` | `executeUpdate()` | Rows modified |
| Delete | `DELETE` | `executeUpdate()` | Rows deleted |
| Many at once | Any of the above | `addBatch()` + `executeBatch()` | An `int[]` |

> **Watch out:** By default, in JDBC each `executeUpdate` is **committed immediately** (*autocommit*): as soon as it finishes, the change is final. If an operation is made up of several steps that must all be done or none, you need a **transaction**, which is the topic of the next lesson.

> **Moka:** Before running an `UPDATE` or a `DELETE`, read it aloud with its `WHERE`. If it has no `WHERE`, ask yourself twice whether you really want to change every row.
