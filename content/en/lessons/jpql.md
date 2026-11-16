`em.find` retrieves an object by its primary key, but you almost always need to search by other criteria: the products of a category, the customers of a city, the total sales of each customer. For that JPA has its own query language, **JPQL** (*Jakarta Persistence Query Language*): it looks a lot like SQL, but it works on **objects and their attributes**, not on tables and columns. It is the heir of the OQL of object-oriented databases.

## SQL versus JPQL

```sql
-- SQL: tables and columns
SELECT p.* FROM product p WHERE p.price < 50 ORDER BY p.name
```

```text
-- JPQL: entities and attributes
SELECT p FROM Product p WHERE p.price < 50 ORDER BY p.name
```

- You query the **entity** (`Product`, with the name of the class) and its **attributes** (`p.price`, as in Java).
- The result is `Product` **objects**, not rows.
- Hibernate translates the query into the SQL of the database system in use: the same query works for H2, MySQL or Oracle.

## Running a query

```java
TypedQuery<Product> q = em.createQuery(
        "SELECT p FROM Product p WHERE p.category = :cat AND p.price <= :max ORDER BY p.price", Product.class);
q.setParameter("cat", "peripherals");
q.setParameter("max", 40.0);
List<Product> cheap = q.getResultList();
```

| Method | Returns |
| --- | --- |
| `getResultList()` | A `List` with all the results (empty if there are none) |
| `getSingleResult()` | A single result; it throws an exception if there isn't exactly one |
| `getResultStream()` | A `Stream` (unit 9) |
| `setMaxResults(n)` / `setFirstResult(n)` | Limits the results (for paging) |

**Named parameters** (`:cat`) do the same job as the `?`s of `PreparedStatement`: they separate the data from the code, and protect just as well against injection. Never concatenate data into a JPQL query.

## Navigating through relationships

The great advantage of JPQL is that you **navigate through attributes** just as in Java, also across relationships and structured types:

```text
SELECT p FROM Purchase p WHERE p.customer.address.city = 'Seville'
```

Hibernate generates the necessary `JOIN`s. To go through collections (`customer.purchases`) an explicit `JOIN` is used:

```text
SELECT c FROM Customer c JOIN c.purchases p WHERE p.amount > 100
SELECT DISTINCT c FROM Customer c JOIN c.purchases p
```

## Projections and aggregates

You don't need to bring whole objects: you can ask for individual attributes or calculations, with the usual functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) and `GROUP BY` / `HAVING`:

```java-run
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("shop")
                .managedClass(Customer.class)
                .managedClass(Purchase.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:shop")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                Customer ada = new Customer("Ada", "Seville");
                ada.add(new Purchase("Keyboard", 30));
                ada.add(new Purchase("Monitor", 189.99));
                Customer alan = new Customer("Alan", "Cádiz");
                alan.add(new Purchase("Mouse", 15.5));
                em.persist(ada);
                em.persist(alan);
                em.persist(new Customer("Grace", "Seville"));     // without purchases
            });

            try (EntityManager em = emf.createEntityManager()) {
                // Whole objects, with a parameter
                List<Customer> fromSeville = em.createQuery(
                        "SELECT c FROM Customer c WHERE c.city = :city ORDER BY c.name", Customer.class)
                        .setParameter("city", "Seville")
                        .getResultList();
                System.out.println("From Seville: " + fromSeville.stream().map(Customer::getName).toList());

                // A single value
                Double total = em.createQuery("SELECT SUM(p.amount) FROM Purchase p", Double.class).getSingleResult();
                System.out.println("Total sold: " + total);

                // Grouping: one record per row with a "constructor expression"
                List<Summary> summary = em.createQuery("""
                        SELECT new Summary(c.name, COUNT(p), SUM(p.amount))
                        FROM Customer c JOIN c.purchases p
                        GROUP BY c.name
                        ORDER BY SUM(p.amount) DESC
                        """, Summary.class).getResultList();
                summary.forEach(System.out::println);

                // Customers without purchases
                List<String> withoutPurchases = em.createQuery(
                        "SELECT c.name FROM Customer c WHERE c.purchases IS EMPTY", String.class).getResultList();
                System.out.println("Without purchases: " + withoutPurchases);
            }
        }
    }
}

record Summary(String customer, long purchases, double total) { }

@Entity
class Customer {
    @Id @GeneratedValue private Long id;
    private String name;
    private String city;
    @OneToMany(mappedBy = "customer", cascade = CascadeType.ALL)
    private List<Purchase> purchases = new ArrayList<>();

    protected Customer() { }
    Customer(String name, String city) { this.name = name; this.city = city; }
    void add(Purchase p) { purchases.add(p); p.setCustomer(this); }
    String getName() { return name; }
}

@Entity
class Purchase {
    @Id @GeneratedValue private Long id;
    private String product;
    private double amount;
    @ManyToOne private Customer customer;

    protected Purchase() { }
    Purchase(String product, double amount) { this.product = product; this.amount = amount; }
    void setCustomer(Customer customer) { this.customer = customer; }
}
```

- **`SELECT new Summary(...)`** creates an object per row by calling its constructor: a convenient way to collect queries with aggregates. With a record it's perfect.
- **`IS EMPTY`** asks whether a collection is empty, something that in SQL requires a subquery or a `LEFT JOIN`.

## Bulk updates and deletes

To change or delete many objects at once, without loading them one by one, JPQL supports `UPDATE` and `DELETE` (inside a transaction):

```java
int discounted = em.createQuery("UPDATE Product p SET p.price = p.price * 0.9 WHERE p.category = :cat")
        .setParameter("cat", "peripherals")
        .executeUpdate();
```

Watch out: these operations go straight to the database and **don't update** the objects already loaded in the persistence context. It's a good idea to do `em.clear()` afterwards.

## Other ways of querying

- **Named queries** (`@NamedQuery`): JPQL queries declared in the entity itself, which are checked at start-up.
- **Criteria API**: building the query with objects and methods instead of text, useful when the filters depend on what the user chooses.
- **Native SQL** (`em.createNativeQuery`): for what JPQL doesn't allow. Independence from the database system is lost.

> **Watch out:** In JPQL the names of the **class and its attributes** are used, with their capitals: `Product` and `p.price`, not `product` or `p.PRICE`. A naming mistake is detected when the query runs (`IllegalArgumentException`), not when compiling.

> **Moka:** JPQL lets you ask the database in terms of your objects. If you know how to go through your classes with dots in Java, you already know how to write half of any query.
