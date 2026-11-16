With the entities defined, daily work with JPA comes down to four operations: **storing**, **retrieving**, **modifying** and **deleting** objects. They all go through a central object, the **`EntityManager`**, and understanding it well (especially the **persistence context**) is the key to avoiding surprises.

## EntityManagerFactory and EntityManager

| Object | What it is | How many |
| --- | --- | --- |
| `EntityManagerFactory` | The configuration already loaded: it knows the entities and the database. It's expensive to create | **One** per application |
| `EntityManager` | A working session with the database: it saves, finds, deletes | One per task (a request, a user operation) |
| `EntityTransaction` | The transaction of an `EntityManager` (unit 11) | `em.getTransaction()` |

Changes in the database (saving, modifying, deleting) are always made **inside a transaction**.

## The operations

| Operation | Method | SQL it generates |
| --- | --- | --- |
| Store a new object | `em.persist(object)` | `INSERT` |
| Retrieve by primary key | `em.find(Class.class, id)` | `SELECT ... WHERE id = ?` (or nothing, if it's already in memory) |
| Modify | Change the object with its setters inside the transaction | `UPDATE` (automatic) |
| Delete | `em.remove(object)` | `DELETE` |
| Bring in an object that was outside | `em.merge(object)` | `SELECT` and, if it changes, `UPDATE` |

```java-run
import jakarta.persistence.*;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("shop")
                .managedClass(Product.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:shop")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {

            // STORE
            em.getTransaction().begin();
            Product keyboard = new Product("Keyboard", 30, 12);
            em.persist(keyboard);
            em.persist(new Product("Mouse", 15.5, 40));
            em.getTransaction().commit();
            System.out.println("Saved with id " + keyboard.getId());     // the id was assigned by JPA

            // MODIFY: it's enough to change the object inside a transaction
            em.getTransaction().begin();
            Product p = em.find(Product.class, keyboard.getId());
            p.setPrice(27.5);
            p.setStock(p.getStock() - 2);
            em.getTransaction().commit();                                 // the UPDATE happens here

            // DELETE
            em.getTransaction().begin();
            Product mouse = em.find(Product.class, 2L);
            em.remove(mouse);
            em.getTransaction().commit();

            // RETRIEVE from the database
            em.clear();
            System.out.println(em.find(Product.class, 1L));
            System.out.println(em.find(Product.class, 2L));               // null: it no longer exists
        }
    }
}

@Entity
class Product {
    @Id @GeneratedValue
    private Long id;
    private String name;
    private double price;
    private int stock;

    protected Product() { }

    Product(String name, double price, int stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }

    Long getId() { return id; }
    int getStock() { return stock; }
    void setPrice(double price) { this.price = price; }
    void setStock(int stock) { this.stock = stock; }

    @Override
    public String toString() {
        return name + " (" + price + " €, " + stock + " units)";
    }
}
```

Look at the **modification**: there is no "save" method. The object `p` is **managed** by the `EntityManager`, and when the transaction is committed Hibernate detects what has changed and generates the `UPDATE` by itself. It's the transparent persistence the previous lesson talked about.

`find` returns **`null`** if there is no object with that id.

## The persistence context

The `EntityManager` keeps in memory the objects it works with: it is the **persistence context**. It has two important consequences:

- **One object per row**: if you call `find` twice with the same id on the same `EntityManager`, you get **the same object** (`==` is `true`), and the second time the database isn't queried.
- **Change detection**: managed objects are watched, and their changes are written to the database on `commit` (or `flush`).

`em.clear()` empties the context: from then on, `find` reads from the database again.

## States of an entity

An entity object goes through several states, which are worth having clear:

```text
               new                    persist()
   (nothing) ───────► NEW ─────────────────────────► MANAGED ──── remove() ───► REMOVED
                     (transient)                     (managed)
                                                       │   ▲
                         clear(), close(),             │   │  merge()
                         or the object comes from      ▼   │
                         outside                     DETACHED
                                                    (detached)
```

| State | What it means |
| --- | --- |
| **New** | Created with `new`; JPA doesn't know it and it isn't in the database |
| **Managed** | Associated with the `EntityManager`: its changes will be saved by themselves |
| **Detached** | It is in the database, but the `EntityManager` no longer watches it (it was closed or cleared). Its changes are **not** saved |
| **Removed** | Marked to be deleted when the transaction is committed |

To save the changes of a detached object (for example, one that comes back modified from a form), **`merge`** is used, which returns the managed version:

```java
Product managed = em.merge(productFromOutside);
```

## JPA 3.2 shortcuts

To avoid repeating `begin` and `commit`, JPA 3.2 adds two methods to the factory that open an `EntityManager` and a transaction, run the code and commit (or roll back if there is an exception):

```java
emf.runInTransaction(em -> em.persist(new Product("Webcam", 45, 8)));

long total = emf.callInTransaction(em ->
        em.createQuery("SELECT COUNT(p) FROM Product p", Long.class).getSingleResult());
```

> **Watch out:** Changes to a **detached** object aren't saved, and there's no error to warn you. If you modify an object after closing its `EntityManager` or after a `clear()`, you need `merge`.

> **Moka:** With JPA you don't tell the database what to do: you change your objects inside a transaction, and JPA works out what SQL is needed.
