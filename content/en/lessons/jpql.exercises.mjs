import { java } from '../../_helpers.mjs';

const MODEL = java`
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
    String getCity() { return city; }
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
    String getProduct() { return product; }
    double getAmount() { return amount; }
    Customer getCustomer() { return customer; }
}
`;

// Loads the data: each line of the input is «customer city [product amount]...».
// The last line (after a "---" line) is the data for the query.
const HEADER = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("shop")
                .managedClass(Customer.class)
                .managedClass(Purchase.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:shop")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner keyboard = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            String data = load(emf, keyboard);
            try (EntityManager em = emf.createEntityManager()) {
                query(em, data);
            }
        }
    }

    // Saves the customers and purchases from the input and returns the line after "---"
    static String load(EntityManagerFactory emf, Scanner keyboard) {
        return emf.callInTransaction(em -> {
            String line;
            while (!(line = keyboard.nextLine().trim()).equals("---")) {
                String[] p = line.split(" ");
                Customer c = new Customer(p[0], p[1]);
                for (int i = 2; i + 1 < p.length; i += 2) {
                    c.add(new Purchase(p[i], Double.parseDouble(p[i + 1])));
                }
                em.persist(c);
            }
            return keyboard.hasNextLine() ? keyboard.nextLine().trim() : "";
        });
    }
`;

const DATA = 'Ada Seville Keyboard 30 Monitor 189.99\nAlan Cádiz Mouse 15.5\nGrace Seville Laptop 899\nLinus Huelva\n---\n';

export default [
  {
    id: 'jpql-1',
    type: 'code',
    title: 'Expensive purchases',
    prompt:
      'Complete `query`: with a **JPQL** query with a named parameter, show the purchases whose amount is **greater than or equal to** the one received (`data`), from highest to lowest amount, in the format `product (customer): amount`. Navigate to the customer\'s name through the relationship.\n\nThe test data are these customers and purchases, and the minimum amount goes on the last line:\n\n```text\nAda Seville Keyboard 30 Monitor 189.99\nAlan Cádiz Mouse 15.5\nGrace Seville Laptop 899\nLinus Huelva\n---\n30\n```\n\nThe output is:\n\n```text\nLaptop (Grace): 899.00\nMonitor (Ada): 189.99\nKeyboard (Ada): 30.00\n```',
    starter:
      HEADER +
      java`
    static void query(EntityManager em, String data) {
        double minimum = Double.parseDouble(data);
        // Complete
    }
}
` + MODEL,
    hint: '`em.createQuery("SELECT p FROM Purchase p WHERE p.amount >= :min ORDER BY p.amount DESC", Purchase.class).setParameter("min", minimum).getResultList()` and, for each purchase, `p.getCustomer().getName()`.',
    solution:
      HEADER +
      java`
    static void query(EntityManager em, String data) {
        double minimum = Double.parseDouble(data);
        List<Purchase> purchases = em.createQuery(
                "SELECT p FROM Purchase p WHERE p.amount >= :min ORDER BY p.amount DESC", Purchase.class)
                .setParameter("min", minimum)
                .getResultList();
        for (Purchase p : purchases) {
            System.out.printf("%s (%s): %.2f%n", p.getProduct(), p.getCustomer().getName(), p.getAmount());
        }
    }
}
` + MODEL,
    require: [
      { pattern: 'createQuery\\s*\\(', message: 'Use a JPQL query with `em.createQuery`.' },
      { pattern: ':\\w+', message: 'Use a named parameter, such as `:min`.' },
    ],
    forbid: [{ pattern: '"\\s*\\+\\s*(minimum|data)\\b', message: 'Don\'t concatenate data into the query: use a parameter.' }],
    tests: [{ name: 'Minimum 30', stdin: DATA + '30\n', expected: 'Laptop (Grace): 899.00\nMonitor (Ada): 189.99\nKeyboard (Ada): 30.00\n' }],
  },
  {
    id: 'jpql-2',
    type: 'code',
    title: 'Summary by city',
    prompt:
      'Complete `query` (`data` isn\'t used here): with **a single** JPQL query that groups by city, show for each city with purchases the **number of purchases** and the **total amount**, sorted alphabetically. Collect each row in the record `Summary` with a `SELECT new Summary(...)` expression.\n\nWith the same data as in the previous exercise (with nothing after `---`), the output is:\n\n```text\nCádiz: 1 purchases, 15.50 €\nSeville: 3 purchases, 1118.99 €\n```\n\n(Huelva doesn\'t appear because Linus has no purchases.)',
    starter:
      HEADER +
      java`
    static void query(EntityManager em, String data) {
        // Complete
    }
}

record Summary(String city, long purchases, double total) { }
` + MODEL,
    hint: '`SELECT new Summary(c.city, COUNT(p), SUM(p.amount)) FROM Customer c JOIN c.purchases p GROUP BY c.city ORDER BY c.city`, with `Summary.class` as the result type.',
    solution:
      HEADER +
      java`
    static void query(EntityManager em, String data) {
        List<Summary> rows = em.createQuery("""
                SELECT new Summary(c.city, COUNT(p), SUM(p.amount))
                FROM Customer c JOIN c.purchases p
                GROUP BY c.city
                ORDER BY c.city
                """, Summary.class).getResultList();
        for (Summary s : rows) {
            System.out.printf("%s: %d purchases, %.2f €%n", s.city(), s.purchases(), s.total());
        }
    }
}

record Summary(String city, long purchases, double total) { }
` + MODEL,
    require: [
      { pattern: 'GROUP\\s+BY', message: 'Group in the query with `GROUP BY`.' },
      { pattern: 'SELECT\\s+new\\s+Summary\\s*\\(', message: 'Create the results with `SELECT new Summary(...)`.' },
    ],
    tests: [{ name: 'By city', stdin: DATA, expected: 'Cádiz: 1 purchases, 15.50 €\nSeville: 3 purchases, 1118.99 €\n' }],
  },
  {
    id: 'jpql-3',
    type: 'quiz',
    title: 'JPQL and SQL',
    prompt: 'What is the main difference between JPQL and SQL?',
    options: [
      'JPQL doesn\'t allow filtering',
      'JPQL queries entities and their attributes (classes and objects), and SQL, tables and columns',
      'JPQL only works with H2',
      'None: they are the same language',
    ],
    answer: 1,
    explanation: 'Hibernate translates each JPQL query into the SQL of the database system in use.',
  },
  {
    id: 'jpql-4',
    type: 'quiz',
    title: 'Parameters',
    prompt: 'What is the right way to filter by a name the user types?',
    options: [
      '`"SELECT c FROM Customer c WHERE c.name = \'" + name + "\'"`',
      '`createQuery("SELECT c FROM Customer c WHERE c.name = :name", Customer.class).setParameter("name", name)`',
      '`createQuery("SELECT c FROM Customer c WHERE c.name = name")`',
      'Retrieve all of them and filter in Java',
    ],
    answer: 1,
    explanation: 'Parameters separate the data from the query, just like JDBC\'s `?`s, and prevent injection.',
  },
  {
    id: 'jpql-5',
    type: 'quiz',
    title: 'Navigating',
    prompt: 'With the entities `Purchase` → `Customer` → `Address` (embedded), which is a valid JPQL query for the purchases of customers from Cádiz?',
    options: [
      '`SELECT p FROM purchase p, customer c WHERE c.city = \'Cádiz\'`',
      '`SELECT p FROM Purchase p WHERE p.customer.address.city = \'Cádiz\'`',
      '`SELECT * FROM Purchase WHERE city = \'Cádiz\'`',
      '`FIND Purchase WHERE customer = Cádiz`',
    ],
    answer: 1,
    explanation: 'You navigate through the attributes with dots and Hibernate generates the `JOIN`s.',
  },
  {
    id: 'jpql-6',
    type: 'quiz',
    title: 'getSingleResult',
    prompt: 'What happens if `getSingleResult()` finds no result?',
    options: ['It returns `null`', 'It throws `NoResultException`', 'It returns an empty list', 'It returns 0'],
    answer: 1,
    explanation: 'If there may be no results, it is better to use `getResultList()` and check whether it is empty.',
  },
];
