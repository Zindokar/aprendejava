import { java } from '../../_helpers.mjs';

const MAIN_COURSES = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("school")
                .managedClass(Course.class)
                .managedClass(Student.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:school")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner keyboard = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            // Each line: name of the course and its students
            emf.runInTransaction(em -> {
                while (keyboard.hasNextLine()) {
                    String[] p = keyboard.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Course course = new Course(p[0]);
                    for (int i = 1; i < p.length; i++) {
                        course.enrol(new Student(p[i]));
                    }
                    em.persist(course);      // only the course is saved: the students, in cascade
                }
            });

            try (EntityManager em = emf.createEntityManager()) {
                for (long id = 1; em.find(Course.class, id) != null; id++) {
                    Course c = em.find(Course.class, id);
                    System.out.println(c.getName() + ": " + c.getStudents().stream().map(Student::getName).toList());
                }
                Long total = em.createQuery("SELECT COUNT(s) FROM Student s WHERE s.course IS NOT NULL", Long.class).getSingleResult();
                System.out.println("Students with a course: " + total);
            }
        }
    }
}
`;

export default [
  {
    id: 'jpa-rel-1',
    type: 'code',
    title: 'A course and its students',
    prompt:
      'Complete the annotations and the `enrol` method so that a `Course` has a list of students and each `Student` knows which course they belong to:\n\n- In `Student`, the attribute `course` is the **many to one** side (`@ManyToOne`).\n- In `Course`, the list `students` is the **one to many** side, with `mappedBy` and **cascade** so that saving the course saves its students.\n- `enrol` must keep **both sides** of the relationship.\n\n`main` (already written) saves only the courses and checks that all the students have been saved with their course.\n\nFor the input:\n\n```text\nDAM Ada Alan\nDAW Grace\n```\n\nThe output is:\n\n```text\nDAM: [Ada, Alan]\nDAW: [Grace]\nStudents with a course: 3\n```',
    starter:
      MAIN_COURSES +
      java`
@Entity
class Course {
    @Id @GeneratedValue
    private Long id;
    private String name;

    // Add the relationship annotation
    private List<Student> students = new ArrayList<>();

    protected Course() { }

    Course(String name) {
        this.name = name;
    }

    void enrol(Student s) {
        // Complete
    }

    String getName() { return name; }
    List<Student> getStudents() { return students; }
}

@Entity
class Student {
    @Id @GeneratedValue
    private Long id;
    private String name;

    // Add the relationship annotation
    private Course course;

    protected Student() { }

    Student(String name) {
        this.name = name;
    }

    void setCourse(Course course) { this.course = course; }
    String getName() { return name; }
}
`,
    hint: '`@OneToMany(mappedBy = "course", cascade = CascadeType.ALL)` on the list and `@ManyToOne` on `course`. In `enrol`: `students.add(s); s.setCourse(this);`',
    solution:
      MAIN_COURSES +
      java`
@Entity
class Course {
    @Id @GeneratedValue
    private Long id;
    private String name;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL)
    private List<Student> students = new ArrayList<>();

    protected Course() { }

    Course(String name) {
        this.name = name;
    }

    void enrol(Student s) {
        students.add(s);
        s.setCourse(this);
    }

    String getName() { return name; }
    List<Student> getStudents() { return students; }
}

@Entity
class Student {
    @Id @GeneratedValue
    private Long id;
    private String name;

    @ManyToOne
    private Course course;

    protected Student() { }

    Student(String name) {
        this.name = name;
    }

    void setCourse(Course course) { this.course = course; }
    String getName() { return name; }
}
`,
    require: [
      { pattern: '@OneToMany\\s*\\([^)]*mappedBy\\s*=\\s*"course"', message: 'Mark the list with `@OneToMany(mappedBy = "course", ...)`.' },
      { pattern: '@OneToMany\\s*\\([^)]*cascade', message: 'Add the cascade to the one-to-many relationship.' },
      { pattern: '@ManyToOne[\\s\\S]*?Course\\s+course', message: 'Mark the attribute `course` with `@ManyToOne`.' },
    ],
    tests: [{ name: 'Two courses', stdin: 'DAM Ada Alan\nDAW Grace\n', expected: 'DAM: [Ada, Alan]\nDAW: [Grace]\nStudents with a course: 3\n' }],
  },
  {
    id: 'jpa-rel-2',
    type: 'code',
    title: 'A structured type',
    prompt:
      'Employees have an address with street, postcode and city. It doesn\'t need its own table: it is a **structured type**. Turn the record `Address` into an `@Embeddable` and embed it in `Employee` with `@Embedded`. `main` saves the employees and searches with JPQL for those of a city, navigating through the address (`e.address.city`).\n\nEach line of the input is an employee: name, postcode and city (without spaces). The last line is the city to search for.\n\nFor the input:\n\n```text\nAda 41001 Seville\nAlan 11001 Cádiz\nGrace 41010 Seville\nSeville\n```\n\nThe output is:\n\n```text\nAda (41001)\nGrace (41010)\n```',
    starter: java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("company")
                .managedClass(Employee.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:company")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner keyboard = new Scanner(System.in);
        List<String> lines = new ArrayList<>();
        while (keyboard.hasNextLine()) {
            String l = keyboard.nextLine().trim();
            if (!l.isEmpty()) lines.add(l);
        }
        String city = lines.remove(lines.size() - 1);

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                for (String l : lines) {
                    String[] p = l.split(" ");
                    em.persist(new Employee(p[0], new Address("No street", p[1], p[2])));
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                em.createQuery("SELECT e FROM Employee e WHERE e.address.city = :city ORDER BY e.name", Employee.class)
                        .setParameter("city", city)
                        .getResultList()
                        .forEach(e -> System.out.println(e.getName() + " (" + e.getAddress().postcode() + ")"));
            }
        }
    }
}

record Address(String street, String postcode, String city) { }

@Entity
class Employee {
    @Id @GeneratedValue
    private Long id;
    private String name;
    private Address address;

    protected Employee() { }

    Employee(String name, Address address) {
        this.name = name;
        this.address = address;
    }

    String getName() { return name; }
    Address getAddress() { return address; }
}
`,
    hint: 'Put `@Embeddable` above `record Address` and `@Embedded` above `private Address address;`.',
    solution: java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("company")
                .managedClass(Employee.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:company")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner keyboard = new Scanner(System.in);
        List<String> lines = new ArrayList<>();
        while (keyboard.hasNextLine()) {
            String l = keyboard.nextLine().trim();
            if (!l.isEmpty()) lines.add(l);
        }
        String city = lines.remove(lines.size() - 1);

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                for (String l : lines) {
                    String[] p = l.split(" ");
                    em.persist(new Employee(p[0], new Address("No street", p[1], p[2])));
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                em.createQuery("SELECT e FROM Employee e WHERE e.address.city = :city ORDER BY e.name", Employee.class)
                        .setParameter("city", city)
                        .getResultList()
                        .forEach(e -> System.out.println(e.getName() + " (" + e.getAddress().postcode() + ")"));
            }
        }
    }
}

@Embeddable
record Address(String street, String postcode, String city) { }

@Entity
class Employee {
    @Id @GeneratedValue
    private Long id;
    private String name;
    @Embedded
    private Address address;

    protected Employee() { }

    Employee(String name, Address address) {
        this.name = name;
        this.address = address;
    }

    String getName() { return name; }
    Address getAddress() { return address; }
}
`,
    require: [
      { pattern: '@Embeddable\\s+record\\s+Address', message: 'Mark the record `Address` with `@Embeddable`.' },
      { pattern: '@Embedded\\s+private\\s+Address', message: 'Embed the address in `Employee` with `@Embedded`.' },
    ],
    tests: [{ name: 'Employees in Seville', stdin: 'Ada 41001 Seville\nAlan 11001 Cádiz\nGrace 41010 Seville\nSeville\n', expected: 'Ada (41001)\nGrace (41010)\n' }],
  },
  {
    id: 'jpa-rel-3',
    type: 'quiz',
    title: 'mappedBy',
    prompt: 'In `@OneToMany(mappedBy = "customer") List<Purchase> purchases`, what does `mappedBy` indicate?',
    options: [
      'The name of the purchases table',
      'That the relationship is defined by the `customer` attribute of `Purchase`: the foreign key is in the purchases table',
      'That an intermediate table has to be created',
      'The order of the list',
    ],
    answer: 1,
    explanation: 'Without `mappedBy`, JPA would treat the two sides as different relationships.',
  },
  {
    id: 'jpa-rel-4',
    type: 'quiz',
    title: 'Cascade',
    prompt: 'An `Invoice` has `@OneToMany(mappedBy = "invoice", cascade = CascadeType.ALL)` on its lines. What happens when doing `em.remove(invoice)`?',
    options: [
      'The invoice is deleted and the lines are left orphaned',
      'The invoice and all its lines are deleted',
      'It fails because it has lines',
      'Only the lines are deleted',
    ],
    answer: 1,
    explanation: 'Cascade propagates the operation to the related objects: it is UML composition.',
  },
  {
    id: 'jpa-rel-5',
    type: 'quiz',
    title: 'Embeddable or entity',
    prompt: 'When is it better to model something as an `@Embeddable` instead of as an `@Entity`?',
    options: [
      'When it has many attributes',
      'When it is a value that is part of another object and has no identity or life of its own, such as an address or an amount with a currency',
      'When it is used in several queries',
      'Never: an entity is always better',
    ],
    answer: 1,
    explanation: 'A structured type is stored in its owner\'s columns and has no primary key of its own.',
  },
  {
    id: 'jpa-rel-6',
    type: 'quiz',
    title: 'Lazy loading',
    prompt: 'You retrieve a customer, close the `EntityManager` and then call `customer.getPurchases().size()`, a `LAZY` relationship that hadn\'t been loaded. What happens?',
    options: [
      'It returns 0',
      '`LazyInitializationException` is thrown: there is no session left to load the purchases',
      'Another `EntityManager` is opened automatically',
      'It returns `null`',
    ],
    answer: 1,
    explanation: 'Lazy data is loaded when it is accessed, and for that the `EntityManager` needs to still be open.',
  },
];
