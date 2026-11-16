The files from unit 10 are useful for storing data, but as soon as there is a lot of it, several users at once or complicated searches, they fall short. Real applications store their information in **relational databases**, and Java communicates with them through **JDBC**. In this unit you'll learn to connect your programs to a database, query and modify its data, and do it safely.

## What JDBC is

**JDBC** (*Java Database Connectivity*) is Java's standard API for working with relational databases. It is in the `java.sql` package and defines **interfaces** (`Connection`, `Statement`, `ResultSet`…) that are the same for any database system: MySQL, PostgreSQL, Oracle, SQL Server, SQLite, H2…

```plantuml
rectangle "Your program" as P
rectangle "JDBC API\n(java.sql interfaces)" as API
rectangle "MySQL driver" as D1
rectangle "PostgreSQL driver" as D2
rectangle "Oracle driver" as D3
rectangle "H2 driver" as D4
database "MySQL" as B1
database "PostgreSQL" as B2
database "Oracle" as B3
database "H2" as B4
P --> API : always uses\nthe same interfaces
API <|.. D1
API <|.. D2
API <|.. D3
API <|.. D4
D1 --> B1
D2 --> B2
D3 --> B3
D4 --> B4
```

Each database system provides a **driver** (or **connector**): a JAR that implements those interfaces to speak its protocol. Your code only uses the `java.sql` interfaces; to switch from MySQL to PostgreSQL it is enough, in principle, to change the driver and the connection address. It's the polymorphism from unit 7 applied on a large scale.

In a real project, the driver is added as a dependency with Maven (unit 2 of Development Environments):

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <version>9.1.0</version>
</dependency>
```

## The database of this playground

There is no MySQL server here, but there is **H2**: a database system written in Java that can work **in memory**, inside the program itself. The database is created when connecting and disappears when the run ends, so in each exercise the program starts by creating its tables. The SQL and the JDBC code are exactly the same as with MySQL.

## The connection URL

To connect, a **JDBC URL** is used, which indicates the driver, the server and the database:

| Database system | Example URL |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/school` |
| PostgreSQL | `jdbc:postgresql://server:5432/school` |
| Oracle | `jdbc:oracle:thin:@server:1521:XE` |
| SQLite | `jdbc:sqlite:school.db` (a file) |
| H2 in memory | `jdbc:h2:mem:school` |

## Connecting

The **`DriverManager`** class looks among the available drivers for the one that understands the URL and opens the connection. The result is a **`Connection`** object, which represents the session with the database:

```java-run
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {
        String url = "jdbc:h2:mem:school";

        try (Connection con = DriverManager.getConnection(url)) {
            DatabaseMetaData info = con.getMetaData();
            System.out.println("Connected to " + info.getDatabaseProductName());
            System.out.println("Driver: " + info.getDriverName());
            System.out.println("Valid connection? " + con.isValid(2));
        } catch (SQLException e) {
            System.out.println("Couldn't connect: " + e.getMessage());
        }
    }
}
```

With a real server, the user and password are passed as well:

```java
Connection con = DriverManager.getConnection(
        "jdbc:mysql://localhost:3306/school", "user", "password");
```

Three important details:

- **`SQLException`** is checked (unit 8): almost any operation with the database can throw it, because the server may not respond, the query may be wrong or the data may violate a constraint.
- The connection is a **resource**: it takes up memory and a slot on the server. It is opened in a **try-with-resources** so that it is always closed.
- Since JDBC 4, you no longer need to load the driver by hand with `Class.forName("com.mysql.cj.jdbc.Driver")`: it registers itself when it's on the classpath. You'll see it in a lot of old code.

## Creating the tables from Java

With the connection open, any SQL statement can be run through a **`Statement`**. This example creates a table, inserts rows and counts how many there are (in the next lessons you'll see each part in detail):

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:school");
             Statement st = con.createStatement()) {

            st.execute("CREATE TABLE student (id INT PRIMARY KEY, name VARCHAR(40), mark DECIMAL(4,2))");
            st.executeUpdate("INSERT INTO student VALUES (1, 'Ada', 9.5), (2, 'Alan', 7.25), (3, 'Grace', 8)");

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM student")) {
                rs.next();
                System.out.println("Students: " + rs.getInt(1));
            }
        }
    }
}
```

## The example shop

In the exercises of the unit you'll use the database of a small **shop**, created by the `createShop` method that already comes written in the code:

| Table | Columns |
| --- | --- |
| `product` | `id`, `name`, `category`, `price`, `stock` |
| `customer` | `id`, `name`, `city` |
| `orders` | `id`, `customer_id` → `customer`, `product_id` → `product`, `units` |

(The order table is called `orders` because `ORDER` is a reserved word in SQL.)

> **Watch out:** Never write the database password in the source code: it would end up in the Git repository (unit 4 of Development Environments). In a real project it is read from an environment variable or from a configuration file excluded with `.gitignore`.

> **Moka:** JDBC is Java's gateway to any database. More convenient tools are built on top of it, such as JPA (the next unit), but they all end up speaking JDBC underneath.
