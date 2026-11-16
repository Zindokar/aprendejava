In unit 11 you stored objects in a relational database by hand: for each `Product`, an `INSERT` with its attributes one by one; to read it, a `SELECT` and a `new Product(rs.getInt(...), ...)`. It works, but it's a lot of repetitive code, and the translation between objects and tables gets complicated as soon as there is inheritance, collections or relationships. This unit is about how to **persist objects directly**.

## The mismatch between objects and tables

Object-oriented programs and relational databases organize information in different ways. That clash is called the **object-relational impedance mismatch**:

| In Java (objects) | In a relational database |
| --- | --- |
| Objects with their own identity (`==`) | Rows identified by their primary key |
| References between objects (`order.getCustomer()`) | Foreign keys and `JOIN` |
| Collections (`List<Order>`) | A separate table with a foreign key pointing back |
| Inheritance (`SalesRep extends Employee`) | It doesn't exist: it has to be simulated |
| Composite types (`Address` inside `Customer`) | Only columns of simple types |
| References are followed | It is queried with SQL |

There are two main ways of solving it.

## Object-oriented databases

An **object-oriented database** (OODB) stores **objects directly**, with their attributes, their references to other objects and their collections, without translating them into tables. Its main features:

- **Object identity** (OID): each object has a unique identifier assigned by the system, independent of its values.
- **Complex objects**: attributes that are other objects, collections, lists.
- **Inheritance and polymorphism**: class hierarchies are stored and you can query by the superclass.
- **Encapsulation**: some also allow storing behaviour (methods).
- **Transparent persistence**: the program works with normal objects and the system takes care of storing them.
- **Object query languages**: the ODMG standard defined **OQL**, similar to SQL but over objects and their attributes.

Examples: **ObjectDB** (for Java, which uses the JPA API), **db4o** (widely used in teaching, now abandoned), Versant, ObjectStore. They are very efficient with highly linked data (CAD, telecommunications systems), but they never replaced relational databases, which dominate the market.

## Object-relational databases

A middle path is **object-relational databases**: relational systems that add object features, as defined in the **SQL:1999** standard:

- **User-defined types** (structured types): an `address` type with street, city and postcode, used as the type of a column.
- **Collections**: array-type columns.
- **Table and type inheritance**.
- **References** between rows.

PostgreSQL and Oracle are the best-known examples:

```sql
-- PostgreSQL: a structured type and an array
CREATE TYPE address AS (street VARCHAR(60), city VARCHAR(30));
CREATE TABLE customer (id SERIAL PRIMARY KEY, name VARCHAR(40), addr address, phones VARCHAR(15)[]);
```

## Object-relational mapping (ORM)

The most widely used solution today doesn't change the database: it puts an **object-relational mapping** (ORM) tool between the program and the relational database, which automatically translates objects into rows and rows into objects. The programmer works with objects and the ORM generates the SQL.

In Java, the standard is **JPA** (*Jakarta Persistence*, formerly *Java Persistence API*): a set of interfaces and annotations from the `jakarta.persistence` package. Like JDBC, it is a specification; the implementations are called **providers**:

| Provider | Notes |
| --- | --- |
| **Hibernate** | The most used; the one Spring Boot brings by default. It's the one in this playground |
| EclipseLink | The reference implementation |
| ObjectDB | An OODB used with the JPA API |

Underneath, Hibernate speaks **JDBC** with the database: everything you saw in unit 11 is still there, but you no longer write it.

## Your first entity

A class whose objects are stored in the database is marked with **`@Entity`**, and its primary key with **`@Id`**:

```java-run
import jakarta.persistence.*;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("shop")
                .managedClass(Product.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:shop")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.show_sql", "true")                               // shows the generated SQL
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader())); // only in the playground

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {

            em.getTransaction().begin();
            em.persist(new Product("Keyboard", 30));        // not a single INSERT written by hand
            em.persist(new Product("Mouse", 15.5));
            em.getTransaction().commit();

            Product p = em.find(Product.class, 2L);         // not a single SELECT
            System.out.println("Retrieved: " + p.getName() + ", " + p.getPrice() + " €");
        }
    }
}

@Entity
class Product {
    @Id
    @GeneratedValue
    private Long id;

    private String name;
    private double price;

    protected Product() { }                   // JPA needs a constructor without parameters

    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    String getName() { return name; }
    double getPrice() { return price; }
}
```

In the output you'll see the SQL Hibernate has generated for you: the creation of the `Product` table (and of a **sequence** it uses to number the `id`s) and the two `insert`s. From the class and its annotations, Hibernate has worked out the table, its columns and their types.

And the `select` of the `find`? It doesn't appear, because Hibernate remembers the objects it's working with and product 2 was already in memory. It's the **persistence context**, which you'll see in the next lesson.

## The configuration: here and in a real project

In a real project, the configuration goes in the file **`META-INF/persistence.xml`**, which the IDE or Maven puts on the classpath:

```xml
<persistence xmlns="https://jakarta.ee/xml/ns/persistence" version="3.2">
    <persistence-unit name="shop">
        <class>com.example.shop.Product</class>
        <properties>
            <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/shop"/>
            <property name="jakarta.persistence.jdbc.user" value="shop"/>
            <property name="jakarta.persistence.jdbc.password" value="..."/>
            <property name="jakarta.persistence.schema-generation.database.action" value="update"/>
        </properties>
    </persistence-unit>
</persistence>
```

and it is started with `Persistence.createEntityManagerFactory("shop")`. Since the playground compiles a single file, **`PersistenceConfiguration`** is used here, the way of configuring JPA from code added in JPA 3.2: the same properties, written in Java. The only line specific to the playground is the `hibernate.classLoaders` one, which tells Hibernate where your compiled classes are.

> **Watch out:** An ORM doesn't free you from knowing SQL and database design: when something is slow or fails, you'll have to understand the SQL it generates. Turn on `hibernate.show_sql` while you're learning.

> **Moka:** With JDBC you spoke to the database in its language, SQL. With JPA you speak in yours, objects, and Hibernate acts as the interpreter.
