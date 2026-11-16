import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'bdobjetos-1',
    type: 'code',
    title: 'Convertir una clase en entidad',
    prompt:
      'La clase `Libro` ya tiene sus atributos, pero JPA no sabe que debe guardarla. Conviértela en una **entidad**: añade `@Entity` a la clase, `@Id` y `@GeneratedValue` al identificador, y el constructor sin parámetros que necesita JPA (`protected`). El `main` (ya escrito) guarda los libros que se leen y los recupera por su id.\n\nCada línea de la entrada es un libro: el número de páginas y el título.\n\nPara la entrada:\n\n```text\n612 Dune\n304 Momo\n```\n\nLa salida es:\n\n```text\nLibro 1: Dune (612 páginas)\nLibro 2: Momo (304 páginas)\n```',
    starter: java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("biblioteca")
                .managedClass(Libro.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:biblioteca")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            int n = 0;
            while (teclado.hasNextInt()) {
                em.persist(new Libro(teclado.nextLine().trim()));
                n++;
            }
            em.getTransaction().commit();
            em.clear();     // olvida los objetos en memoria: lo siguiente se lee de la base de datos

            for (long id = 1; id <= n; id++) {
                Libro l = em.find(Libro.class, id);
                System.out.println("Libro " + l.getId() + ": " + l.getTitulo() + " (" + l.getPaginas() + " páginas)");
            }
        }
    }
}

class Libro {
    private Long id;
    private String titulo;
    private int paginas;

    Libro(String linea) {
        String[] partes = linea.split(" ", 2);
        this.paginas = Integer.parseInt(partes[0]);
        this.titulo = partes[1];
    }

    Long getId() { return id; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`,
    hint: 'Encima de la clase, `@Entity`; encima de `private Long id;`, `@Id` y `@GeneratedValue`; y añade `protected Libro() { }`.',
    solution: java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("biblioteca")
                .managedClass(Libro.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:biblioteca")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            int n = 0;
            while (teclado.hasNextInt()) {
                em.persist(new Libro(teclado.nextLine().trim()));
                n++;
            }
            em.getTransaction().commit();
            em.clear();

            for (long id = 1; id <= n; id++) {
                Libro l = em.find(Libro.class, id);
                System.out.println("Libro " + l.getId() + ": " + l.getTitulo() + " (" + l.getPaginas() + " páginas)");
            }
        }
    }
}

@Entity
class Libro {
    @Id
    @GeneratedValue
    private Long id;
    private String titulo;
    private int paginas;

    protected Libro() { }

    Libro(String linea) {
        String[] partes = linea.split(" ", 2);
        this.paginas = Integer.parseInt(partes[0]);
        this.titulo = partes[1];
    }

    Long getId() { return id; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`,
    require: [
      { pattern: '@Entity\\s+class\\s+Libro', message: 'Marca la clase `Libro` con `@Entity`.' },
      { pattern: '@Id[\\s\\S]*Long\\s+id', message: 'Marca el identificador con `@Id`.' },
      { pattern: 'Libro\\s*\\(\\s*\\)\\s*\\{', message: 'Añade el constructor sin parámetros que necesita JPA.' },
    ],
    tests: [{ name: 'Guarda y recupera', stdin: '612 Dune\n304 Momo\n', expected: 'Libro 1: Dune (612 páginas)\nLibro 2: Momo (304 páginas)\n' }],
  },
  {
    id: 'bdobjetos-2',
    type: 'quiz',
    title: 'El desajuste',
    prompt: '¿Qué es el desajuste de impedancia objeto-relacional?',
    options: [
      'Un error de conexión con la base de datos',
      'La diferencia entre cómo organizan la información los objetos (referencias, herencia, colecciones) y las tablas relacionales',
      'La diferencia de velocidad entre memoria y disco',
      'Un problema eléctrico del servidor',
    ],
    answer: 1,
    explanation: 'Las herramientas ORM y las bases de datos orientadas a objetos existen para resolverlo.',
  },
  {
    id: 'bdobjetos-3',
    type: 'quiz',
    title: 'Bases de datos orientadas a objetos',
    prompt: '¿Cuál de estas es una característica de las bases de datos orientadas a objetos?',
    options: [
      'Solo admiten tipos simples en sus columnas',
      'Cada objeto tiene un identificador propio (OID) y se guardan objetos complejos con sus referencias y colecciones',
      'Obligan a escribir SQL para todo',
      'No admiten herencia',
    ],
    answer: 1,
    explanation: 'Guardan los objetos tal y como son, sin traducirlos a tablas.',
  },
  {
    id: 'bdobjetos-4',
    type: 'quiz',
    title: 'JPA e Hibernate',
    prompt: '¿Qué relación hay entre JPA e Hibernate?',
    options: [
      'Son dos nombres del mismo producto',
      'JPA es la especificación estándar (interfaces y anotaciones) e Hibernate, una de sus implementaciones',
      'Hibernate es una base de datos y JPA, su lenguaje',
      'JPA sustituye a Hibernate',
    ],
    answer: 1,
    explanation: 'Igual que JDBC es una API y cada gestor tiene su driver.',
  },
  {
    id: 'bdobjetos-5',
    type: 'quiz',
    title: 'Objeto-relacional',
    prompt: '¿Qué añaden las bases de datos objeto-relacionales, como PostgreSQL u Oracle, a las relacionales clásicas?',
    options: [
      'Nada',
      'Tipos estructurados definidos por el usuario, colecciones (arrays), herencia y referencias',
      'La eliminación del SQL',
      'Que solo se puedan usar desde Java',
    ],
    answer: 1,
    explanation: 'Son relacionales con características de objetos, definidas desde el estándar SQL:1999.',
  },
  {
    id: 'bdobjetos-6',
    type: 'quiz',
    title: 'Anotaciones básicas',
    prompt: '¿Qué dos anotaciones son imprescindibles para que una clase se pueda guardar con JPA?',
    options: ['`@Table` y `@Column`', '`@Entity` y `@Id`', '`@Persist` y `@Key`', '`@Override` y `@Test`'],
    answer: 1,
    explanation: 'Además, la clase necesita un constructor sin parámetros (puede ser `protected`).',
  },
];
