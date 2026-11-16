import { java } from '../../_helpers.mjs';

const CONFIG = java`
    static EntityManagerFactory createFactory() {
        PersistenceConfiguration cfg = new PersistenceConfiguration("shop")
                .managedClass(Product.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:shop")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));
        return Persistence.createEntityManagerFactory(cfg);
    }
`;

const PRODUCT = java`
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
    String getName() { return name; }
    double getPrice() { return price; }
    int getStock() { return stock; }
    void setPrice(double price) { this.price = price; }
    void setStock(int stock) { this.stock = stock; }
}
`;

const MAIN_CRUD = java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        try (EntityManagerFactory emf = createFactory(); EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            em.persist(new Product("Keyboard", 30, 12));
            em.persist(new Product("Mouse", 15.5, 40));
            em.persist(new Product("Monitor", 189.99, 5));
            em.getTransaction().commit();

            while (keyboard.hasNext()) {
                String command = keyboard.next();
                long id = keyboard.nextLong();
                String result = switch (command) {
                    case "sell" -> sell(em, id, keyboard.nextInt());
                    case "discount" -> discount(em, id, keyboard.nextDouble());
                    case "withdraw" -> withdraw(em, id);
                    default -> "unknown command";
                };
                System.out.println(result);
            }

            em.clear();
            for (long id = 1; id <= 3; id++) {
                Product p = em.find(Product.class, id);
                System.out.println(id + ": " + (p == null ? "doesn't exist" : String.format("%s %.2f %d", p.getName(), p.getPrice(), p.getStock())));
            }
        }
    }
`;

export default [
  {
    id: 'jpa-crud-1',
    type: 'code',
    title: 'Selling, discounting and withdrawing',
    prompt:
      'Complete the three methods, each one with its own **transaction** and using `em.find` to get the product (if it doesn\'t exist, return `doesn\'t exist`):\n\n- `sell(em, id, units)`: if there is enough stock, it subtracts it and returns `sold`; otherwise, it returns `out of stock` without changing anything.\n- `discount(em, id, percent)`: lowers the price by that percentage and returns `discounted`.\n- `withdraw(em, id)`: deletes the product with `em.remove` and returns `withdrawn`.\n\nRemember: to modify, it\'s enough to change the managed object inside the transaction. `main` creates three products (1 Keyboard, 2 Mouse, 3 Monitor), runs the commands from the input and shows how the database has been left.\n\nFor the input:\n\n```text\nsell 1 5\nsell 3 9\ndiscount 2 20\nwithdraw 3\nwithdraw 7\n```\n\nThe output is:\n\n```text\nsold\nout of stock\ndiscounted\nwithdrawn\ndoesn\'t exist\n1: Keyboard 30.00 7\n2: Mouse 12.40 40\n3: doesn\'t exist\n```',
    starter:
      MAIN_CRUD +
      java`
    static String sell(EntityManager em, long id, int units) {
        return "";
    }

    static String discount(EntityManager em, long id, double percent) {
        return "";
    }

    static String withdraw(EntityManager em, long id) {
        return "";
    }
` + CONFIG + '}\n\n' + PRODUCT,
    hint: 'Structure of each method: `em.getTransaction().begin(); Product p = em.find(Product.class, id); if (p == null) { em.getTransaction().rollback(); return "doesn\'t exist"; } ... em.getTransaction().commit();`',
    solution:
      MAIN_CRUD +
      java`
    static String sell(EntityManager em, long id, int units) {
        em.getTransaction().begin();
        Product p = em.find(Product.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "doesn't exist";
        }
        if (p.getStock() < units) {
            em.getTransaction().rollback();
            return "out of stock";
        }
        p.setStock(p.getStock() - units);
        em.getTransaction().commit();
        return "sold";
    }

    static String discount(EntityManager em, long id, double percent) {
        em.getTransaction().begin();
        Product p = em.find(Product.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "doesn't exist";
        }
        p.setPrice(p.getPrice() * (1 - percent / 100));
        em.getTransaction().commit();
        return "discounted";
    }

    static String withdraw(EntityManager em, long id) {
        em.getTransaction().begin();
        Product p = em.find(Product.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "doesn't exist";
        }
        em.remove(p);
        em.getTransaction().commit();
        return "withdrawn";
    }
` + CONFIG + '}\n\n' + PRODUCT,
    require: [
      { pattern: 'em\\s*\\.\\s*find\\s*\\(\\s*Product\\.class', message: 'Retrieve the product with `em.find(Product.class, id)`.' },
      { pattern: 'em\\s*\\.\\s*remove\\s*\\(', message: 'Delete with `em.remove`.' },
    ],
    forbid: [{ pattern: 'createQuery|createNativeQuery|UPDATE\\s|DELETE\\s', message: 'Do it with the `EntityManager` operations, without queries.' }],
    tests: [
      { name: 'All the operations', stdin: 'sell 1 5\nsell 3 9\ndiscount 2 20\nwithdraw 3\nwithdraw 7\n', expected: 'sold\nout of stock\ndiscounted\nwithdrawn\ndoesn\'t exist\n1: Keyboard 30.00 7\n2: Mouse 12.40 40\n3: doesn\'t exist\n' },
    ],
  },
  {
    id: 'jpa-crud-2',
    type: 'code',
    title: 'A change that isn\'t saved',
    prompt:
      'This program changes the price of a product, but the change **doesn\'t reach the database**: the product is **detached** (`clear()` empties the persistence context) when it is modified. Fix it **without removing the `clear()`**: use `merge` inside a transaction to save the modified object.\n\nFor the input `25`:\n\n```text\nPrice in the database: 25.00\n```',
    starter: java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double newPrice = keyboard.nextDouble();
        try (EntityManagerFactory emf = createFactory(); EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            Product p = new Product("Keyboard", 30, 12);
            em.persist(p);
            em.getTransaction().commit();

            em.clear();                       // p becomes detached
            p.setPrice(newPrice);             // nobody is watching this change

            em.clear();
            System.out.printf("Price in the database: %.2f%n", em.find(Product.class, p.getId()).getPrice());
        }
    }
` + CONFIG + '}\n\n' + PRODUCT,
    hint: 'After `p.setPrice(...)`: `em.getTransaction().begin(); em.merge(p); em.getTransaction().commit();`',
    solution: java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        double newPrice = keyboard.nextDouble();
        try (EntityManagerFactory emf = createFactory(); EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            Product p = new Product("Keyboard", 30, 12);
            em.persist(p);
            em.getTransaction().commit();

            em.clear();
            p.setPrice(newPrice);

            em.getTransaction().begin();
            em.merge(p);
            em.getTransaction().commit();

            em.clear();
            System.out.printf("Price in the database: %.2f%n", em.find(Product.class, p.getId()).getPrice());
        }
    }
` + CONFIG + '}\n\n' + PRODUCT,
    require: [
      { pattern: '\\.\\s*merge\\s*\\(', message: 'Save the detached object with `merge`.' },
      { pattern: 'em\\s*\\.\\s*clear\\s*\\(\\s*\\)\\s*;\\s*p\\s*\\.\\s*setPrice', message: 'Don\'t remove the `clear()` that detaches the object before modifying it.' },
    ],
    tests: [{ name: 'New price', stdin: '25\n', expected: 'Price in the database: 25.00\n' }],
  },
  {
    id: 'jpa-crud-3',
    type: 'quiz',
    title: 'Modifying',
    prompt: 'Inside a transaction, you do `Product p = em.find(Product.class, 1L); p.setPrice(20);` and `commit()`. What happens?',
    options: [
      'Nothing: you need to call `em.update(p)`',
      'Hibernate detects the change in the managed object and generates the `UPDATE` on commit',
      'An exception is thrown',
      'A new product is created',
    ],
    answer: 1,
    explanation: 'Managed objects are watched: their changes are written by themselves on commit. JPA has no `update` method.',
  },
  {
    id: 'jpa-crud-4',
    type: 'quiz',
    title: 'find of something that doesn\'t exist',
    prompt: 'What does `em.find(Product.class, 99L)` return if there is no product with id 99?',
    options: ['It throws `EntityNotFoundException`', '`null`', 'An empty product', '`Optional.empty()`'],
    answer: 1,
    explanation: 'That\'s why it\'s worth checking the result before using it.',
  },
  {
    id: 'jpa-crud-5',
    type: 'quiz',
    title: 'Persistence context',
    prompt: 'With the same `EntityManager`, `a = em.find(Product.class, 1L)` and then `b = em.find(Product.class, 1L)`. What is `a == b`?',
    options: ['`false`: they are two different queries', '`true`: the persistence context returns the same object', 'It depends on the price', 'It doesn\'t compile'],
    answer: 1,
    explanation: 'There is a single object per row in each persistence context; the second time the database isn\'t even queried.',
  },
  {
    id: 'jpa-crud-6',
    type: 'quiz',
    title: 'Detached objects',
    prompt: 'What do you have to do to save the changes of a detached object (one no `EntityManager` manages any more)?',
    options: ['`em.persist(object)`', '`em.merge(object)` inside a transaction', 'Nothing: they are saved by themselves', '`em.find(object)`'],
    answer: 1,
    explanation: '`persist` is for new objects; with one that already exists in the database it would fail or duplicate it.',
  },
];
