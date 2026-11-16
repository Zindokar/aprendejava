Almost every query in an application depends on data that comes from outside: what the user types into a search box, the user and password of a form, the identifier of a product. The temptation is to build the SQL by **concatenating** that data. It is the origin of one of the most serious and frequent vulnerabilities in the history of software: **SQL injection**. The solution is **`PreparedStatement`**.

## The problem: concatenating

A login program checks the user and the password like this:

```java
String sql = "SELECT COUNT(*) FROM app_user WHERE login = '" + login + "' AND password = '" + password + "'";
```

With normal data it works: `login = ada`, `password = 1234` generates

```sql
SELECT COUNT(*) FROM app_user WHERE login = 'ada' AND password = '1234'
```

But what happens if someone types `' OR '1'='1` as the password?

```sql
SELECT COUNT(*) FROM app_user WHERE login = 'ada' AND password = '' OR '1'='1'
```

The condition `'1'='1'` is always true: **they get in without knowing the password**. The user's text has stopped being data and has become **part of the SQL code**. With other inputs whole tables could be read or even deleted.

(The table is called `app_user` because `USER` is a reserved word in many database systems.)

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:login")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE app_user (login VARCHAR(20), password VARCHAR(20))");
                st.execute("INSERT INTO app_user VALUES ('ada', 'secret-password')");
            }
            System.out.println("With the right password: " + unsafeLogin(con, "ada", "secret-password"));
            System.out.println("With a wrong password: " + unsafeLogin(con, "ada", "1234"));
            System.out.println("With an injection: " + unsafeLogin(con, "ada", "' OR '1'='1"));
        }
    }

    // DON'T DO THIS! Concatenating user data into the SQL
    static boolean unsafeLogin(Connection con, String login, String password) throws SQLException {
        String sql = "SELECT COUNT(*) FROM app_user WHERE login = '" + login + "' AND password = '" + password + "'";
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            rs.next();
            return rs.getInt(1) > 0;
        }
    }
}
```

## The solution: PreparedStatement

A **`PreparedStatement`** separates the **SQL** from the **data**. The statement is written with **`?`** placeholders in the place of each piece of data, and the values are assigned afterwards with `setXxx` methods:

```java
String sql = "SELECT COUNT(*) FROM app_user WHERE login = ? AND password = ?";
try (PreparedStatement ps = con.prepareStatement(sql)) {
    ps.setString(1, login);        // first ?
    ps.setString(2, password);     // second ?
    try (ResultSet rs = ps.executeQuery()) {
        rs.next();
        return rs.getInt(1) > 0;
    }
}
```

The database system receives the statement and the data **separately**: whatever goes in a `?` is always treated as a value, never as code. With `' OR '1'='1` it simply looks for a user whose password is, literally, that strange text, and doesn't find it.

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:login")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE app_user (login VARCHAR(20), password VARCHAR(20))");
                st.execute("INSERT INTO app_user VALUES ('ada', 'secret-password')");
            }
            System.out.println("With the right password: " + login(con, "ada", "secret-password"));
            System.out.println("With a wrong password: " + login(con, "ada", "1234"));
            System.out.println("With an injection: " + login(con, "ada", "' OR '1'='1"));
        }
    }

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
```

## The set methods

The placeholders are numbered **from 1**, in the order they appear in the SQL:

| Method | For |
| --- | --- |
| `setInt(n, value)`, `setLong`, `setDouble` | Numbers |
| `setString(n, text)` | Texts |
| `setBigDecimal(n, value)` | Exact amounts |
| `setBoolean(n, value)` | Booleans |
| `setObject(n, LocalDate.of(...))` | Dates and times |
| `setNull(n, Types.VARCHAR)` | A null value |

A `?` always replaces a **value**, never a table or column name or an SQL keyword: `ORDER BY ?` or `FROM ?` don't work as you'd expect. If you have to choose the sort column according to what the user asks for, compare their choice with a **closed list** of allowed columns.

With `LIKE`, the wildcard goes in the value, not in the SQL:

```java
PreparedStatement ps = con.prepareStatement("SELECT name FROM product WHERE name LIKE ?");
ps.setString(1, "%" + text + "%");
```

## More advantages

Besides security, `PreparedStatement`:

- **Converts types** correctly: you don't have to think about quotes, the decimal point or the date format.
- Is **more efficient** if the same statement is run many times with different values: the database system analyses it once.
- Makes the code **more readable**: the SQL is read whole, without concatenations.

```java
try (PreparedStatement ps = con.prepareStatement("SELECT name FROM product WHERE category = ?")) {
    for (String category : List.of("peripherals", "screens")) {
        ps.setString(1, category);               // same statement, another value
        try (ResultSet rs = ps.executeQuery()) {
            while (rs.next()) System.out.println(category + ": " + rs.getString(1));
        }
    }
}
```

## The rule

**Never concatenate data into an SQL statement.** Not from the user, not from a file, not from another part of the program that "has already been checked". Always `PreparedStatement` with `?`. It is one of the first things any security audit looks at, and the code analysers from unit 4 of Development Environments detect it.

> **Watch out:** Validating or "cleaning" the input (removing quotes, for example) is **not** enough protection: there are always ways around it. The only reliable defence is to separate code from data with `PreparedStatement`.

> **Moka:** Put anything in a `?`: it will always be data. In the text of the SQL, never put anything that comes from outside.
