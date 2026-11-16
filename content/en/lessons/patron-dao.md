If the JDBC code is spread throughout the program, mixed with the business logic and with the interface, any change in the database forces you to hunt for queries everywhere, and it's impossible to test the logic without a database. The **DAO** pattern (*Data Access Object*) brings order: **all the data access for an entity is concentrated in one class**, and the rest of the program works only with objects.

## The idea

```plantuml
allowmixing
rectangle "User interface\n(console, window, web)" as UI
rectangle "Business logic\n(services: rules, calculations)" as LN
interface ProductDao
class ProductDaoJdbc
class ProductDaoMemory
database "Database" as BD
UI --> LN
LN --> ProductDao : uses Product objects\nand the interface
ProductDao <|.. ProductDaoJdbc
ProductDao <|.. ProductDaoMemory
ProductDaoJdbc --> BD : SQL (JDBC)
note bottom of ProductDaoMemory : for the tests
```

The pattern has three pieces:

- **The entity**: a class or record with the data of a row (`Product`). It knows nothing about SQL.
- **The DAO interface**: the operations available, expressed with objects (`ProductDao`).
- **The implementation**: the class that does the work with JDBC (`ProductDaoJdbc`). It is the **only** place where there is product SQL.

It is the principle of **separation into layers** you saw with model-view-controller in unit 10: each layer only knows the one below, and through an interface.

## The interface

The typical operations are known as **CRUD**: *Create*, *Read*, *Update*, *Delete*.

```java
public interface ProductDao {
    Optional<Product> findById(int id);
    List<Product> list();
    List<Product> listByCategory(String category);
    void insert(Product p);
    boolean update(Product p);
    boolean delete(int id);
}
```

`findById` returns an **`Optional`** (unit 9): that way it is clear that the product may not exist, without returning `null`.

## The JDBC implementation

```java-run
import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE product (id INT PRIMARY KEY, name VARCHAR(40), price DECIMAL(8,2), stock INT)");
            }

            ProductDao dao = new ProductDaoJdbc(con);          // the rest of the program only sees the interface
            dao.insert(new Product(1, "Keyboard", 30, 12));
            dao.insert(new Product(2, "Mouse", 15.5, 40));
            dao.update(new Product(2, "Wireless mouse", 19.9, 40));

            System.out.println(dao.list());
            System.out.println(dao.findById(2).map(Product::name).orElse("doesn't exist"));
            System.out.println(dao.findById(7).map(Product::name).orElse("doesn't exist"));
        }
    }
}

record Product(int id, String name, double price, int stock) { }

interface ProductDao {
    Optional<Product> findById(int id);
    List<Product> list();
    void insert(Product p);
    boolean update(Product p);
}

class ProductDaoJdbc implements ProductDao {
    private final Connection con;

    ProductDaoJdbc(Connection con) {
        this.con = con;
    }

    // Turns the current row of the ResultSet into an object
    private Product toProduct(ResultSet rs) throws SQLException {
        return new Product(rs.getInt("id"), rs.getString("name"), rs.getDouble("price"), rs.getInt("stock"));
    }

    @Override
    public Optional<Product> findById(int id) {
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM product WHERE id = ?")) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? Optional.of(toProduct(rs)) : Optional.empty();
            }
        } catch (SQLException e) {
            throw new RuntimeException("Error finding product " + id, e);
        }
    }

    @Override
    public List<Product> list() {
        List<Product> list = new ArrayList<>();
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT * FROM product ORDER BY id")) {
            while (rs.next()) list.add(toProduct(rs));
            return list;
        } catch (SQLException e) {
            throw new RuntimeException("Error listing the products", e);
        }
    }

    @Override
    public void insert(Product p) {
        try (PreparedStatement ps = con.prepareStatement("INSERT INTO product VALUES (?, ?, ?, ?)")) {
            ps.setInt(1, p.id());
            ps.setString(2, p.name());
            ps.setDouble(3, p.price());
            ps.setInt(4, p.stock());
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Error inserting " + p, e);
        }
    }

    @Override
    public boolean update(Product p) {
        try (PreparedStatement ps = con.prepareStatement("UPDATE product SET name = ?, price = ?, stock = ? WHERE id = ?")) {
            ps.setString(1, p.name());
            ps.setDouble(2, p.price());
            ps.setInt(3, p.stock());
            ps.setInt(4, p.id());
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            throw new RuntimeException("Error updating " + p, e);
        }
    }
}
```

Notice two design decisions:

- The private method **`toProduct`** turns a row into an object: the mapping between columns and attributes is in a single place.
- The `SQLException`s are **wrapped** in an unchecked exception with a clear message (chaining the original as the cause, unit 8). That way whoever uses the DAO isn't forced to know anything about SQL. Another common option is to create your own exception, `DataException`.

## The advantages

- **A single place for the SQL** of each entity: if the table changes, the DAO is changed and nothing else.
- **The logic doesn't depend on the database**: a service that calculates a discount receives a `ProductDao` and doesn't know whether there is MySQL, H2 or an in-memory list behind it.
- **It can be tested without a database**: in unit tests (unit 3 of Development Environments) the service is given an in-memory implementation of the DAO.
- **The technology can be changed**: the JDBC DAO can be replaced by another one with JPA (the next unit) without touching the rest of the program.

```java
class ProductDaoMemory implements ProductDao {
    private final Map<Integer, Product> data = new TreeMap<>();

    public Optional<Product> findById(int id) { return Optional.ofNullable(data.get(id)); }
    public List<Product> list() { return new ArrayList<>(data.values()); }
    public void insert(Product p) { data.put(p.id(), p); }
    public boolean update(Product p) { return data.replace(p.id(), p) != null; }
}
```

## The service

Above the DAO, a **service** class contains the business rules and uses one or more DAOs. It is what the user interface would call:

```java
class ShopService {
    private final ProductDao products;

    ShopService(ProductDao products) {             // it receives the interface, not the implementation
        this.products = products;
    }

    boolean restock(int id, int units) {
        return products.findById(id)
                .map(p -> products.update(new Product(p.id(), p.name(), p.price(), p.stock() + units)))
                .orElse(false);
    }
}
```

Receiving the DAO in the constructor instead of creating it inside is called **dependency injection**, and it is the basis of frameworks such as Spring, which you'll use in the second year.

> **Watch out:** A DAO shouldn't contain business rules ("you can't sell if the customer owes money"): only save and retrieve data. Rules go in the service. If you mix the two things, you lose half the advantages of the pattern.

> **Moka:** The rest of the program should be able to live without knowing SQL exists. If you see a `ResultSet` in a user interface class, a DAO is missing.
