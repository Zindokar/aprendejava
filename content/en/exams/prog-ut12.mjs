import { java } from '../../_helpers.mjs';

// Problem 1: the student completes the mapping (annotations and relationship) of Author and Book.
const P1_MAIN = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("library")
                .managedClass(Author.class)
                .managedClass(Book.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:library")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        // Each line: author and title-pages pairs (titles without spaces)
        Scanner keyboard = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                while (keyboard.hasNextLine()) {
                    String[] p = keyboard.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Author a = new Author(p[0]);
                    for (int i = 1; i + 1 < p.length; i += 2) {
                        a.write(new Book(p[i], Integer.parseInt(p[i + 1])));
                    }
                    em.persist(a);               // only the author: the books, in cascade
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                for (long id = 1; em.find(Author.class, id) != null; id++) {
                    Author a = em.find(Author.class, id);
                    int pages = a.getBooks().stream().mapToInt(Book::getPages).sum();
                    System.out.println(a.getName() + ": " + a.getBooks().size() + " books, " + pages + " pages");
                }
                List<String> titles = em.createQuery(
                        "SELECT b.title FROM Book b WHERE b.author.name = :n ORDER BY b.title", String.class)
                        .setParameter("n", "Ende").getResultList();
                System.out.println("By Ende: " + titles);
            }
        }
    }
}
`;

// Problem 2: the model is already mapped; the student writes the JPQL queries.
const P2_MAIN = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("library")
                .managedClass(Author.class)
                .managedClass(Book.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:library")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        // The first line is the minimum number of pages; the rest, author and title-pages pairs
        Scanner keyboard = new Scanner(System.in);
        int minimum = Integer.parseInt(keyboard.nextLine().trim());
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                while (keyboard.hasNextLine()) {
                    String[] p = keyboard.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Author a = new Author(p[0]);
                    for (int i = 1; i + 1 < p.length; i += 2) {
                        a.write(new Book(p[i], Integer.parseInt(p[i + 1])));
                    }
                    em.persist(a);
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                System.out.println("Long books: " + longBooks(em, minimum));
                for (Stats s : stats(em)) {
                    System.out.printf("%s: %d books, average %.1f pages%n", s.author(), s.books(), s.average());
                }
            }
        }
    }
`;

const MODEL = java`
@Entity
class Author {
    @Id @GeneratedValue private Long id;
    private String name;
    @OneToMany(mappedBy = "author", cascade = CascadeType.ALL)
    private List<Book> books = new ArrayList<>();

    protected Author() { }
    Author(String name) { this.name = name; }
    void write(Book b) { books.add(b); b.setAuthor(this); }
    String getName() { return name; }
    List<Book> getBooks() { return books; }
}

@Entity
class Book {
    @Id @GeneratedValue private Long id;
    private String title;
    private int pages;
    @ManyToOne private Author author;

    protected Book() { }
    Book(String title, int pages) { this.title = title; this.pages = pages; }
    void setAuthor(Author author) { this.author = author; }
    String getTitle() { return title; }
    int getPages() { return pages; }
}
`;

const DATA = 'Ende Momo 304 TheNeverendingStory 448\nHerbert Dune 612\nLeGuin Earthsea 264\n';

export default {
  title: 'Unit 12 exam · Object persistence',
  intro:
    'Ten quiz questions (6 points) and two programming problems (4 points). The pass mark is **5**. In the problems, the output must match the requested one exactly; they are checked with several hidden inputs. Programs with JPA take a few seconds to run, because Hibernate has to start up.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'What characterizes an object-oriented database?',
      options: [
        'It stores data in relational tables with foreign keys',
        'It stores objects directly, with their identity, their references and their collections',
        'It can only be used with SQL',
        'It doesn\'t support inheritance',
      ],
      answer: 1,
      explanation: 'Objects don\'t have to be translated into tables: each object has its own identifier (OID).',
    },
    {
      id: 'q2',
      prompt: 'What is JPA?',
      options: [
        'A database',
        'Java\'s standard specification for object-relational mapping, implemented by providers such as Hibernate',
        'A JDBC driver',
        'A programming language',
      ],
      answer: 1,
      explanation: 'Hibernate and EclipseLink are implementations of JPA.',
    },
    {
      id: 'q3',
      prompt: 'Which annotation indicates that the objects of a class are stored in the database?',
      options: ['`@Table`', '`@Entity`', '`@Persistent`', '`@Database`'],
      answer: 1,
      explanation: 'Together with `@Id` on the primary key and a constructor without parameters.',
    },
    {
      id: 'q4',
      prompt: 'Which `EntityManager` method saves a new object?',
      options: ['`save`', '`insert`', '`persist`', '`store`'],
      answer: 2,
      explanation: 'Inside a transaction; on commit, Hibernate does the `INSERT`.',
    },
    {
      id: 'q5',
      prompt: 'Inside a transaction, you retrieve an object with `find`, change an attribute with its setter and commit. What happens?',
      options: [
        'It isn\'t saved: an update method needs to be called',
        'Hibernate detects the change of the managed object and does the `UPDATE` on commit',
        'Another object is created',
        'An exception is thrown',
      ],
      answer: 1,
      explanation: 'Managed objects are watched: it is transparent persistence.',
    },
    {
      id: 'q6',
      prompt: 'What state does an object have that exists in the database but is no longer associated with any open `EntityManager`?',
      options: ['New', 'Managed', 'Detached', 'Removed'],
      answer: 2,
      explanation: 'Its changes aren\'t saved by themselves: `merge` is needed.',
    },
    {
      id: 'q7',
      prompt: 'In a bidirectional relationship between `Author` and `Book`, where does `mappedBy` go?',
      options: [
        'On the `@ManyToOne` of `Book`',
        'On the `@OneToMany` of `Author`, indicating the attribute of `Book` that defines the relationship',
        'On both sides',
        'On neither',
      ],
      answer: 1,
      explanation: 'The foreign key is in the books table: the side in charge is the `@ManyToOne` one.',
    },
    {
      id: 'q8',
      prompt: 'What does `cascade = CascadeType.ALL` indicate on a `@OneToMany` relationship?',
      options: [
        'That all the objects are loaded at once',
        'That the operations (saving, deleting…) on the object are propagated to its related ones',
        'That the relationship is mandatory',
        'That the results are sorted',
      ],
      answer: 1,
      explanation: 'It is the way to express UML composition.',
    },
    {
      id: 'q9',
      prompt: 'How is a structured type, such as an address, that is part of an entity without having its own table represented in JPA?',
      options: ['With another `@Entity`', 'With `@Embeddable` on the type and `@Embedded` on the attribute', 'With `@ManyToMany`', 'It can\'t be done'],
      answer: 1,
      explanation: 'Its attributes are stored as columns in the table of the entity that contains it.',
    },
    {
      id: 'q10',
      prompt: 'Which is a correct JPQL query for the books with more than 500 pages?',
      options: [
        '`SELECT * FROM book WHERE pages > 500`',
        '`SELECT b FROM Book b WHERE b.pages > 500`',
        '`FIND Book WHERE pages > 500`',
        '`SELECT Book.pages > 500`',
      ],
      answer: 1,
      explanation: 'JPQL uses the name of the class and its attributes, and returns objects.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut12-p1',
      type: 'code',
      title: 'Mapping the library',
      prompt:
        'Complete the mapping of the classes `Author` and `Book` so that they can be stored with JPA:\n\n- Both are **entities**, with an automatically generated identifier and the constructor without parameters that JPA needs.\n- An author has a **list of books** and each book, **its author**: it is a bidirectional one-to-many relationship. Saving an author must save their books (**cascade**).\n- `write` must keep **both sides** of the relationship.\n\n`main` (already written) saves only the authors, retrieves them and runs a query.\n\nFor the input:\n\n```text\nEnde Momo 304 TheNeverendingStory 448\nHerbert Dune 612\n```\n\nThe output is:\n\n```text\nEnde: 2 books, 752 pages\nHerbert: 1 books, 612 pages\nBy Ende: [Momo, TheNeverendingStory]\n```',
      starter:
        P1_MAIN +
        java`
class Author {
    private Long id;
    private String name;
    private List<Book> books = new ArrayList<>();

    Author(String name) { this.name = name; }

    void write(Book b) {
        // Complete
    }

    String getName() { return name; }
    List<Book> getBooks() { return books; }
}

class Book {
    private Long id;
    private String title;
    private int pages;
    private Author author;

    Book(String title, int pages) { this.title = title; this.pages = pages; }

    void setAuthor(Author author) { this.author = author; }
    String getTitle() { return title; }
    int getPages() { return pages; }
}
`,
      hint: '`@Entity` on both classes, `@Id @GeneratedValue` on the `id`s, `@OneToMany(mappedBy = "author", cascade = CascadeType.ALL)` on the list, `@ManyToOne` on `author`, and `protected Author() { }` / `protected Book() { }`.',
      solution:
        P1_MAIN +
        java`
@Entity
class Author {
    @Id @GeneratedValue
    private Long id;
    private String name;
    @OneToMany(mappedBy = "author", cascade = CascadeType.ALL)
    private List<Book> books = new ArrayList<>();

    protected Author() { }

    Author(String name) { this.name = name; }

    void write(Book b) {
        books.add(b);
        b.setAuthor(this);
    }

    String getName() { return name; }
    List<Book> getBooks() { return books; }
}

@Entity
class Book {
    @Id @GeneratedValue
    private Long id;
    private String title;
    private int pages;
    @ManyToOne
    private Author author;

    protected Book() { }

    Book(String title, int pages) { this.title = title; this.pages = pages; }

    void setAuthor(Author author) { this.author = author; }
    String getTitle() { return title; }
    int getPages() { return pages; }
}
`,
      require: [
        { pattern: '@OneToMany\\s*\\([^)]*mappedBy', message: 'The list of books is the `@OneToMany` side with `mappedBy`.' },
        { pattern: '@ManyToOne', message: 'The author of the book is the `@ManyToOne` side.' },
      ],
      tests: [
        { name: 'Two authors', stdin: 'Ende Momo 304 TheNeverendingStory 448\nHerbert Dune 612\n', expected: 'Ende: 2 books, 752 pages\nHerbert: 1 books, 612 pages\nBy Ende: [Momo, TheNeverendingStory]\n' },
      ],
    },
    {
      id: 'exam-prog-ut12-p2',
      type: 'code',
      title: 'Querying the library',
      prompt:
        'The model is already mapped. Complete the two methods with **JPQL** queries:\n\n- `longBooks(em, minimum)`: the titles of the books with **at least** `minimum` pages, in alphabetical order. Use a named parameter.\n- `stats(em)`: for each author, the number of books and the average number of pages, sorted by author name. Use **a single query** with `GROUP BY` and `SELECT new Stats(...)`.\n\nThe first line of the input is the minimum number of pages; the rest, the authors with their books.\n\nFor the input:\n\n```text\n400\nEnde Momo 304 TheNeverendingStory 448\nHerbert Dune 612\nLeGuin Earthsea 264\n```\n\nThe output is:\n\n```text\nLong books: [Dune, TheNeverendingStory]\nEnde: 2 books, average 376.0 pages\nHerbert: 1 books, average 612.0 pages\nLeGuin: 1 books, average 264.0 pages\n```',
      starter:
        P2_MAIN +
        java`
    static List<String> longBooks(EntityManager em, int minimum) {
        return new ArrayList<>();
    }

    static List<Stats> stats(EntityManager em) {
        return new ArrayList<>();
    }
}

record Stats(String author, long books, double average) { }
` + MODEL,
      hint: '`SELECT b.title FROM Book b WHERE b.pages >= :min ORDER BY b.title` (with `String.class`) and `SELECT new Stats(a.name, COUNT(b), AVG(b.pages)) FROM Author a JOIN a.books b GROUP BY a.name ORDER BY a.name`.',
      solution:
        P2_MAIN +
        java`
    static List<String> longBooks(EntityManager em, int minimum) {
        return em.createQuery("SELECT b.title FROM Book b WHERE b.pages >= :min ORDER BY b.title", String.class)
                .setParameter("min", minimum)
                .getResultList();
    }

    static List<Stats> stats(EntityManager em) {
        return em.createQuery("""
                SELECT new Stats(a.name, COUNT(b), AVG(b.pages))
                FROM Author a JOIN a.books b
                GROUP BY a.name
                ORDER BY a.name
                """, Stats.class).getResultList();
    }
}

record Stats(String author, long books, double average) { }
` + MODEL,
      require: [
        { pattern: ':\\w+', message: 'Use a named parameter in `longBooks`.' },
        { pattern: 'GROUP\\s+BY', message: 'Group with `GROUP BY` in `stats`.' },
      ],
      forbid: [{ pattern: '"\\s*\\+\\s*minimum\\b', message: 'Don\'t concatenate the minimum into the query.' }],
      tests: [
        { name: 'Minimum 400', stdin: '400\n' + DATA, expected: 'Long books: [Dune, TheNeverendingStory]\nEnde: 2 books, average 376.0 pages\nHerbert: 1 books, average 612.0 pages\nLeGuin: 1 books, average 264.0 pages\n' },
      ],
    },
  ],
};
