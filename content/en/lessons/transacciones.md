A bank transfer is two operations: subtracting from one account and adding to another. What happens if the program fails right between the two? The money has left one account and hasn't reached the other. To make sure that can't happen, databases group related operations into **transactions**: either **all** of them are done, or **none**.

## What a transaction is

A **transaction** is a set of operations that the database treats as a **unit**. It guarantees the **ACID** properties:

| Property | Meaning |
| --- | --- |
| **Atomicity** | All or nothing: if one operation fails, they are all undone |
| **Consistency** | The database goes from one valid state to another valid state, respecting all its constraints |
| **Isolation** | Simultaneous transactions don't see each other's half-done changes |
| **Durability** | Once committed, the transaction stays even if the system crashes |

## Autocommit

By default, a JDBC `Connection` is in **autocommit** mode: each statement is a transaction on its own and is committed as soon as it finishes. To group several, it is turned off:

```java
con.setAutoCommit(false);     // from here on, nothing is final until the commit
```

And the transaction is ended in one of these two ways:

- **`con.commit()`**: **commits** all the changes since the start of the transaction. They become final and visible to others.
- **`con.rollback()`**: **undoes** all the changes since the start of the transaction, as if they had never happened.

## The pattern of a transaction

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:bank")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE account (id INT PRIMARY KEY, holder VARCHAR(20), balance DECIMAL(10,2) CHECK (balance >= 0))");
                st.execute("INSERT INTO account VALUES (1, 'Ada', 100), (2, 'Alan', 50)");
            }

            transfer(con, 1, 2, 30);      // fine
            transfer(con, 2, 1, 500);     // Alan doesn't have 500: it fails and everything is undone
            show(con);
        }
    }

    static void transfer(Connection con, int source, int target, double amount) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement subtract = con.prepareStatement("UPDATE account SET balance = balance - ? WHERE id = ?");
             PreparedStatement add = con.prepareStatement("UPDATE account SET balance = balance + ? WHERE id = ?")) {
            add.setDouble(1, amount);
            add.setInt(2, target);
            add.executeUpdate();                // first the amount is added to the target...

            subtract.setDouble(1, amount);
            subtract.setInt(2, source);
            subtract.executeUpdate();           // ...and if the source goes negative, the CHECK prevents it

            con.commit();
            System.out.println("Transfer of " + amount + " done");
        } catch (SQLException e) {
            con.rollback();                     // the addition to the target is undone too
            System.out.println("Transfer of " + amount + " cancelled");
        } finally {
            con.setAutoCommit(true);
        }
    }

    static void show(Connection con) throws SQLException {
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT holder, balance FROM account ORDER BY id")) {
            while (rs.next()) System.out.printf("%s: %.2f%n", rs.getString(1), rs.getDouble(2));
        }
    }
}
```

In the second transfer, the addition to Ada's account **had already been run** when the subtraction from Alan's failed. Thanks to the `rollback`, Ada doesn't receive 500 euros that nobody has paid.

The scheme is always the same:

1. `setAutoCommit(false)`.
2. The operations, inside a `try`.
3. If they all go well: `commit()`.
4. If something fails (`catch`): `rollback()`.
5. In the `finally`, leave the connection as it was.

## Undoing because of a program rule

You don't only undo when the database throws an exception. Also when the **program** detects that something breaks a business rule, for example, that there isn't enough stock for an order:

```java
if (availableStock < units) {
    con.rollback();
    return false;
}
```

## Savepoints

Inside a long transaction you can mark a **savepoint** and undo only back to it, keeping what came before:

```java
Savepoint beforeTheLines = con.setSavepoint();
// ...
con.rollback(beforeTheLines);     // undoes from the savepoint, not everything
```

## Isolation

When several users work at the same time, the **isolation level** decides what each transaction sees of the others. The higher it is, the safer and the slower:

| Level | Prevents |
| --- | --- |
| `READ_UNCOMMITTED` | Nothing: changes not yet committed can be read (*dirty reads*) |
| `READ_COMMITTED` | Dirty reads (it is the default level in many database systems) |
| `REPEATABLE_READ` | Also, a piece of data read changing if it is read again in the same transaction |
| `SERIALIZABLE` | Also, new rows appearing (*phantoms*): transactions behave as if they ran one at a time |

```java
con.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE);
```

> **Watch out:** If you turn off autocommit and forget the `commit()`, the changes are **not** saved: when the connection is closed, most database systems undo them. And if you forget the `rollback()` in the `catch`, the connection is left with a half-done transaction.

> **Moka:** Always ask yourself: if the program switched off right between these two operations, would the data be left in an absurd state? If the answer is yes, you need a transaction.
