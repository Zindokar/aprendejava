import { java } from '../../_helpers.mjs';
import { CREATE_SHOP } from '../../_shop.mjs';

const end = '\n' + CREATE_SHOP + '}\n';

const COMMON = java`
record Customer(int id, String name, String city) { }

interface CustomerDao {
    Optional<Customer> findById(int id);
    List<Customer> listByCity(String city);
    void insert(Customer c);
    boolean delete(int id);
}
`;

const MAIN_DAO = java`
import java.sql.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner keyboard = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:shop")) {
            createShop(con);
            CustomerDao dao = new CustomerDaoJdbc(con);

            while (keyboard.hasNext()) {
                String command = keyboard.next();
                switch (command) {
                    case "find" -> System.out.println(dao.findById(keyboard.nextInt()).map(Customer::name).orElse("doesn't exist"));
                    case "city" -> System.out.println(dao.listByCity(keyboard.next()).stream().map(Customer::name).toList());
                    case "add" -> {
                        dao.insert(new Customer(keyboard.nextInt(), keyboard.next(), keyboard.next()));
                        System.out.println("added");
                    }
                    case "remove" -> System.out.println(dao.delete(keyboard.nextInt()) ? "removed" : "can't be removed");
                    default -> System.out.println("unknown command");
                }
            }
        }
    }
`;

export default [
  {
    id: 'dao-1',
    type: 'code',
    title: 'A customer DAO',
    prompt:
      'Complete the class `CustomerDaoJdbc`, which implements the `CustomerDao` interface with JDBC:\n\n- `findById`: an `Optional` with the customer, or empty if they don\'t exist.\n- `listByCity`: the customers of that city, sorted by name.\n- `insert`: adds the customer.\n- `delete`: deletes them and returns `true`; if they don\'t exist or have orders (the foreign key prevents it), it returns `false`.\n\nAlways use `PreparedStatement`. To avoid repeating code, write a private method that turns the current row of the `ResultSet` into a `Customer`. Wrap the `SQLException`s of `findById`, `listByCity` and `insert` in a `RuntimeException`.\n\n`main` (already written) runs the commands from the input.\n\nFor the input:\n\n```text\nfind 2\nfind 9\ncity Seville\nadd 5 Margaret Seville\ncity Seville\nremove 1\nremove 5\n```\n\nThe output is:\n\n```text\nAlan\ndoesn\'t exist\n[Ada, Grace]\nadded\n[Ada, Grace, Margaret]\ncan\'t be removed\nremoved\n```',
    starter:
      MAIN_DAO + end + COMMON +
      java`
class CustomerDaoJdbc implements CustomerDao {
    private final Connection con;

    CustomerDaoJdbc(Connection con) {
        this.con = con;
    }

    @Override
    public Optional<Customer> findById(int id) {
        return Optional.empty();
    }

    @Override
    public List<Customer> listByCity(String city) {
        return new ArrayList<>();
    }

    @Override
    public void insert(Customer c) {
    }

    @Override
    public boolean delete(int id) {
        return false;
    }
}
`,
    hint: 'The helper method: `private Customer toCustomer(ResultSet rs) throws SQLException { return new Customer(rs.getInt("id"), rs.getString("name"), rs.getString("city")); }`. In `findById`: `return rs.next() ? Optional.of(toCustomer(rs)) : Optional.empty();`',
    solution:
      MAIN_DAO + end + COMMON +
      java`
class CustomerDaoJdbc implements CustomerDao {
    private final Connection con;

    CustomerDaoJdbc(Connection con) {
        this.con = con;
    }

    private Customer toCustomer(ResultSet rs) throws SQLException {
        return new Customer(rs.getInt("id"), rs.getString("name"), rs.getString("city"));
    }

    @Override
    public Optional<Customer> findById(int id) {
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM customer WHERE id = ?")) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? Optional.of(toCustomer(rs)) : Optional.empty();
            }
        } catch (SQLException e) {
            throw new RuntimeException("Error finding customer " + id, e);
        }
    }

    @Override
    public List<Customer> listByCity(String city) {
        List<Customer> list = new ArrayList<>();
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM customer WHERE city = ? ORDER BY name")) {
            ps.setString(1, city);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) list.add(toCustomer(rs));
            }
            return list;
        } catch (SQLException e) {
            throw new RuntimeException("Error listing the customers of " + city, e);
        }
    }

    @Override
    public void insert(Customer c) {
        try (PreparedStatement ps = con.prepareStatement("INSERT INTO customer VALUES (?, ?, ?)")) {
            ps.setInt(1, c.id());
            ps.setString(2, c.name());
            ps.setString(3, c.city());
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Error inserting " + c, e);
        }
    }

    @Override
    public boolean delete(int id) {
        try (PreparedStatement ps = con.prepareStatement("DELETE FROM customer WHERE id = ?")) {
            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            return false;
        }
    }
}
`,
    require: [
      { pattern: 'private\\s+Customer\\s+\\w+\\s*\\(\\s*ResultSet\\s+\\w+\\s*\\)', message: 'Write a private method that turns a row of the `ResultSet` into a `Customer`.' },
      { pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Use `PreparedStatement`.' },
    ],
    tests: [
      {
        name: 'All the operations',
        stdin: 'find 2\nfind 9\ncity Seville\nadd 5 Margaret Seville\ncity Seville\nremove 1\nremove 5\n',
        expected: 'Alan\ndoesn\'t exist\n[Ada, Grace]\nadded\n[Ada, Grace, Margaret]\ncan\'t be removed\nremoved\n',
      },
      { name: 'City without customers and non-existent removal', stdin: 'city Malaga\nremove 42\nfind 4\n', expected: '[]\ncan\'t be removed\nLinus\n' },
    ],
  },
  {
    id: 'dao-2',
    type: 'code',
    title: 'The same program, without a database',
    prompt:
      'The great advantage of the DAO is that the logic doesn\'t depend on the database. Write `CustomerDaoMemory`, another implementation of `CustomerDao` that stores the customers in a `Map<Integer, Customer>` (a `TreeMap`), without SQL. The `Loyalty` service (already written) only knows the interface, and `main` uses it with your in-memory DAO.\n\n`delete` returns `true` if the customer existed. `listByCity` returns them sorted by name.\n\nFor the input:\n\n```text\n1 Ada Seville\n2 Alan Cádiz\n3 Grace Seville\n```\n\nThe output is:\n\n```text\nSeville: [Ada, Grace]\nCard for Grace: yes\nCard for Linus: doesn\'t exist\nDeleted 2: true\nCádiz: []\n```',
    starter:
      java`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        CustomerDao dao = new CustomerDaoMemory();
        while (keyboard.hasNextInt()) {
            dao.insert(new Customer(keyboard.nextInt(), keyboard.next(), keyboard.next()));
        }
        Loyalty service = new Loyalty(dao);

        System.out.println("Seville: " + dao.listByCity("Seville").stream().map(Customer::name).toList());
        System.out.println("Card for Grace: " + service.canHaveCard(3));
        System.out.println("Card for Linus: " + service.canHaveCard(4));
        System.out.println("Deleted 2: " + dao.delete(2));
        System.out.println("Cádiz: " + dao.listByCity("Cádiz").stream().map(Customer::name).toList());
    }
}

// Business logic: it knows nothing about how customers are stored
class Loyalty {
    private final CustomerDao customers;

    Loyalty(CustomerDao customers) {
        this.customers = customers;
    }

    String canHaveCard(int id) {
        return customers.findById(id)
                .map(c -> c.city().equals("Seville") ? "yes" : "no")
                .orElse("doesn't exist");
    }
}
` + COMMON + java`
// Write CustomerDaoMemory here
`,
    hint: '`private final Map<Integer, Customer> data = new TreeMap<>();`. `findById`: `Optional.ofNullable(data.get(id))`. `delete`: `data.remove(id) != null`. `listByCity`: a stream with `filter` and `sorted(Comparator.comparing(Customer::name))`.',
    solution:
      java`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        CustomerDao dao = new CustomerDaoMemory();
        while (keyboard.hasNextInt()) {
            dao.insert(new Customer(keyboard.nextInt(), keyboard.next(), keyboard.next()));
        }
        Loyalty service = new Loyalty(dao);

        System.out.println("Seville: " + dao.listByCity("Seville").stream().map(Customer::name).toList());
        System.out.println("Card for Grace: " + service.canHaveCard(3));
        System.out.println("Card for Linus: " + service.canHaveCard(4));
        System.out.println("Deleted 2: " + dao.delete(2));
        System.out.println("Cádiz: " + dao.listByCity("Cádiz").stream().map(Customer::name).toList());
    }
}

class Loyalty {
    private final CustomerDao customers;

    Loyalty(CustomerDao customers) {
        this.customers = customers;
    }

    String canHaveCard(int id) {
        return customers.findById(id)
                .map(c -> c.city().equals("Seville") ? "yes" : "no")
                .orElse("doesn't exist");
    }
}
` + COMMON + java`
class CustomerDaoMemory implements CustomerDao {
    private final Map<Integer, Customer> data = new TreeMap<>();

    @Override
    public Optional<Customer> findById(int id) {
        return Optional.ofNullable(data.get(id));
    }

    @Override
    public List<Customer> listByCity(String city) {
        return data.values().stream()
                .filter(c -> c.city().equals(city))
                .sorted(Comparator.comparing(Customer::name))
                .toList();
    }

    @Override
    public void insert(Customer c) {
        data.put(c.id(), c);
    }

    @Override
    public boolean delete(int id) {
        return data.remove(id) != null;
    }
}
`,
    require: [{ pattern: 'class\\s+CustomerDaoMemory\\s+implements\\s+CustomerDao', message: '`CustomerDaoMemory` must implement `CustomerDao`.' }],
    forbid: [{ pattern: 'java\\.sql|Connection|ResultSet', message: 'This implementation doesn\'t use a database.' }],
    tests: [
      { name: 'Three customers', stdin: '1 Ada Seville\n2 Alan Cádiz\n3 Grace Seville\n', expected: 'Seville: [Ada, Grace]\nCard for Grace: yes\nCard for Linus: doesn\'t exist\nDeleted 2: true\nCádiz: []\n' },
      { name: 'Other data', stdin: '3 Zoe Cádiz\n2 Alan Cádiz\n', expected: 'Seville: []\nCard for Grace: no\nCard for Linus: doesn\'t exist\nDeleted 2: true\nCádiz: [Zoe]\n' },
    ],
  },
  {
    id: 'dao-3',
    type: 'quiz',
    title: 'What a DAO is',
    prompt: 'What is the responsibility of a DAO?',
    options: [
      'Showing the data to the user',
      'Concentrating all the data access for an entity, hiding the SQL from the rest of the program',
      'Applying the business rules',
      'Creating the database tables',
    ],
    answer: 1,
    explanation: 'Business rules go in the service; presentation, in the interface.',
  },
  {
    id: 'dao-4',
    type: 'quiz',
    title: 'Why an interface',
    prompt: 'Why does the service receive a `ProductDao` (interface) and not a `ProductDaoJdbc`?',
    options: [
      'Because interfaces are faster',
      'To be able to change the implementation (JDBC, JPA, memory for the tests) without modifying the service',
      'Because Java doesn\'t allow classes as parameters',
      'So that the DAO has no attributes',
    ],
    answer: 1,
    explanation: 'It is the polymorphism from unit 7 applied to layer design.',
  },
  {
    id: 'dao-5',
    type: 'quiz',
    title: 'CRUD',
    prompt: 'What does the acronym CRUD stand for?',
    options: ['Copy, Retrieve, Unite, Duplicate', 'Create, Read, Update, Delete', 'Connect, Review, Use, Disconnect', 'Customer, Resource, User, Data'],
    answer: 1,
    explanation: 'The four basic operations on data.',
  },
  {
    id: 'dao-6',
    type: 'quiz',
    title: 'Optional',
    prompt: 'Why does `findById` return `Optional<Product>` instead of `Product`?',
    options: [
      'Because it is mandatory in JDBC',
      'To make it explicit that the product may not exist, instead of returning `null`',
      'So that the query is faster',
      'Because records can\'t be returned',
    ],
    answer: 1,
    explanation: 'The caller is forced to think about the empty case, with `orElse`, `map`, `isPresent`…',
  },
];
