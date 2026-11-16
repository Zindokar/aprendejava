import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'bdobjetos-1',
    type: 'code',
    title: 'Turning a class into an entity',
    prompt:
      'The class `Book` already has its attributes, but JPA doesn\'t know it must store it. Turn it into an **entity**: add `@Entity` to the class, `@Id` and `@GeneratedValue` to the identifier, and the constructor without parameters that JPA needs (`protected`). `main` (already written) saves the books it reads and retrieves them by their id.\n\nEach line of the input is a book: the number of pages and the title.\n\nFor the input:\n\n```text\n612 Dune\n304 Momo\n```\n\nThe output is:\n\n```text\nBook 1: Dune (612 pages)\nBook 2: Momo (304 pages)\n```',
    starter: java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("library")
                .managedClass(Book.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:library")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner keyboard = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            int n = 0;
            while (keyboard.hasNextInt()) {
                em.persist(new Book(keyboard.nextLine().trim()));
                n++;
            }
            em.getTransaction().commit();
            em.clear();     // forget the objects in memory: what follows is read from the database

            for (long id = 1; id <= n; id++) {
                Book b = em.find(Book.class, id);
                System.out.println("Book " + b.getId() + ": " + b.getTitle() + " (" + b.getPages() + " pages)");
            }
        }
    }
}

class Book {
    private Long id;
    private String title;
    private int pages;

    Book(String line) {
        String[] parts = line.split(" ", 2);
        this.pages = Integer.parseInt(parts[0]);
        this.title = parts[1];
    }

    Long getId() { return id; }
    String getTitle() { return title; }
    int getPages() { return pages; }
}
`,
    hint: 'Above the class, `@Entity`; above `private Long id;`, `@Id` and `@GeneratedValue`; and add `protected Book() { }`.',
    solution: java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("library")
                .managedClass(Book.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:library")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner keyboard = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            int n = 0;
            while (keyboard.hasNextInt()) {
                em.persist(new Book(keyboard.nextLine().trim()));
                n++;
            }
            em.getTransaction().commit();
            em.clear();

            for (long id = 1; id <= n; id++) {
                Book b = em.find(Book.class, id);
                System.out.println("Book " + b.getId() + ": " + b.getTitle() + " (" + b.getPages() + " pages)");
            }
        }
    }
}

@Entity
class Book {
    @Id
    @GeneratedValue
    private Long id;
    private String title;
    private int pages;

    protected Book() { }

    Book(String line) {
        String[] parts = line.split(" ", 2);
        this.pages = Integer.parseInt(parts[0]);
        this.title = parts[1];
    }

    Long getId() { return id; }
    String getTitle() { return title; }
    int getPages() { return pages; }
}
`,
    require: [
      { pattern: '@Entity\\s+class\\s+Book', message: 'Mark the class `Book` with `@Entity`.' },
      { pattern: '@Id[\\s\\S]*Long\\s+id', message: 'Mark the identifier with `@Id`.' },
      { pattern: 'Book\\s*\\(\\s*\\)\\s*\\{', message: 'Add the constructor without parameters that JPA needs.' },
    ],
    tests: [{ name: 'Saves and retrieves', stdin: '612 Dune\n304 Momo\n', expected: 'Book 1: Dune (612 pages)\nBook 2: Momo (304 pages)\n' }],
  },
  {
    id: 'bdobjetos-2',
    type: 'quiz',
    title: 'The mismatch',
    prompt: 'What is the object-relational impedance mismatch?',
    options: [
      'A connection error with the database',
      'The difference between how objects (references, inheritance, collections) and relational tables organise information',
      'The difference in speed between memory and disk',
      'An electrical problem in the server',
    ],
    answer: 1,
    explanation: 'ORM tools and object-oriented databases exist to solve it.',
  },
  {
    id: 'bdobjetos-3',
    type: 'quiz',
    title: 'Object-oriented databases',
    prompt: 'Which of these is a feature of object-oriented databases?',
    options: [
      'They only allow simple types in their columns',
      'Each object has its own identifier (OID) and complex objects are stored with their references and collections',
      'They force you to write SQL for everything',
      'They don\'t support inheritance',
    ],
    answer: 1,
    explanation: 'They store objects as they are, without translating them into tables.',
  },
  {
    id: 'bdobjetos-4',
    type: 'quiz',
    title: 'JPA and Hibernate',
    prompt: 'What is the relationship between JPA and Hibernate?',
    options: [
      'They are two names for the same product',
      'JPA is the standard specification (interfaces and annotations) and Hibernate, one of its implementations',
      'Hibernate is a database and JPA, its language',
      'JPA replaces Hibernate',
    ],
    answer: 1,
    explanation: 'Just as JDBC is an API and each database system has its driver.',
  },
  {
    id: 'bdobjetos-5',
    type: 'quiz',
    title: 'Object-relational',
    prompt: 'What do object-relational databases, such as PostgreSQL or Oracle, add to classic relational ones?',
    options: [
      'Nothing',
      'User-defined structured types, collections (arrays), inheritance and references',
      'The removal of SQL',
      'That they can only be used from Java',
    ],
    answer: 1,
    explanation: 'They are relational with object features, defined since the SQL:1999 standard.',
  },
  {
    id: 'bdobjetos-6',
    type: 'quiz',
    title: 'Basic annotations',
    prompt: 'Which two annotations are essential for a class to be stored with JPA?',
    options: ['`@Table` and `@Column`', '`@Entity` and `@Id`', '`@Persist` and `@Key`', '`@Override` and `@Test`'],
    answer: 1,
    explanation: 'In addition, the class needs a constructor without parameters (it can be `protected`).',
  },
];
