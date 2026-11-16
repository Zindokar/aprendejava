import { java } from '../../_helpers.mjs';

// Problema 1: el alumno completa el mapeo (anotaciones y relación) de Autor y Libro.
const P1_MAIN = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("biblioteca")
                .managedClass(Autor.class)
                .managedClass(Libro.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:biblioteca")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        // Cada línea: autor y pares título-páginas (los títulos, sin espacios)
        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                while (teclado.hasNextLine()) {
                    String[] p = teclado.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Autor a = new Autor(p[0]);
                    for (int i = 1; i + 1 < p.length; i += 2) {
                        a.escribir(new Libro(p[i], Integer.parseInt(p[i + 1])));
                    }
                    em.persist(a);               // solo el autor: los libros, en cascada
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                for (long id = 1; em.find(Autor.class, id) != null; id++) {
                    Autor a = em.find(Autor.class, id);
                    int paginas = a.getLibros().stream().mapToInt(Libro::getPaginas).sum();
                    System.out.println(a.getNombre() + ": " + a.getLibros().size() + " libros, " + paginas + " páginas");
                }
                List<String> titulos = em.createQuery(
                        "SELECT l.titulo FROM Libro l WHERE l.autor.nombre = :n ORDER BY l.titulo", String.class)
                        .setParameter("n", "Ende").getResultList();
                System.out.println("De Ende: " + titulos);
            }
        }
    }
}
`;

// Problema 2: el modelo ya está mapeado; el alumno escribe las consultas JPQL.
const P2_MAIN = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("biblioteca")
                .managedClass(Autor.class)
                .managedClass(Libro.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:biblioteca")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        // La primera línea es el mínimo de páginas; las demás, autor y pares título-páginas
        Scanner teclado = new Scanner(System.in);
        int minimo = Integer.parseInt(teclado.nextLine().trim());
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                while (teclado.hasNextLine()) {
                    String[] p = teclado.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Autor a = new Autor(p[0]);
                    for (int i = 1; i + 1 < p.length; i += 2) {
                        a.escribir(new Libro(p[i], Integer.parseInt(p[i + 1])));
                    }
                    em.persist(a);
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                System.out.println("Libros largos: " + librosLargos(em, minimo));
                for (Estadistica e : estadisticas(em)) {
                    System.out.printf("%s: %d libros, media %.1f páginas%n", e.autor(), e.libros(), e.media());
                }
            }
        }
    }
`;

const MODELO = java`
@Entity
class Autor {
    @Id @GeneratedValue private Long id;
    private String nombre;
    @OneToMany(mappedBy = "autor", cascade = CascadeType.ALL)
    private List<Libro> libros = new ArrayList<>();

    protected Autor() { }
    Autor(String nombre) { this.nombre = nombre; }
    void escribir(Libro l) { libros.add(l); l.setAutor(this); }
    String getNombre() { return nombre; }
    List<Libro> getLibros() { return libros; }
}

@Entity
class Libro {
    @Id @GeneratedValue private Long id;
    private String titulo;
    private int paginas;
    @ManyToOne private Autor autor;

    protected Libro() { }
    Libro(String titulo, int paginas) { this.titulo = titulo; this.paginas = paginas; }
    void setAutor(Autor autor) { this.autor = autor; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`;

const DATOS = 'Ende Momo 304 LaHistoriaInterminable 448\nHerbert Dune 612\nLeGuin Terramar 264\n';

export default {
  title: 'Examen UT12 · Persistencia de objetos',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas. Los programas con JPA tardan unos segundos en ejecutarse, porque Hibernate tiene que arrancar.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿Qué caracteriza a una base de datos orientada a objetos?',
      options: [
        'Guarda los datos en tablas relacionales con claves ajenas',
        'Guarda objetos directamente, con su identidad, sus referencias y sus colecciones',
        'Solo se puede usar con SQL',
        'No admite herencia',
      ],
      answer: 1,
      explanation: 'No hay que traducir los objetos a tablas: cada objeto tiene un identificador propio (OID).',
    },
    {
      id: 'q2',
      prompt: '¿Qué es JPA?',
      options: [
        'Una base de datos',
        'La especificación estándar de Java para el mapeo objeto-relacional, que implementan proveedores como Hibernate',
        'Un driver JDBC',
        'Un lenguaje de programación',
      ],
      answer: 1,
      explanation: 'Hibernate y EclipseLink son implementaciones de JPA.',
    },
    {
      id: 'q3',
      prompt: '¿Qué anotación indica que los objetos de una clase se guardan en la base de datos?',
      options: ['`@Table`', '`@Entity`', '`@Persistent`', '`@Database`'],
      answer: 1,
      explanation: 'Junto con `@Id` en la clave primaria y un constructor sin parámetros.',
    },
    {
      id: 'q4',
      prompt: '¿Qué método del `EntityManager` guarda un objeto nuevo?',
      options: ['`save`', '`insert`', '`persist`', '`store`'],
      answer: 2,
      explanation: 'Dentro de una transacción; al confirmar, Hibernate hace el `INSERT`.',
    },
    {
      id: 'q5',
      prompt: 'Dentro de una transacción, recuperas un objeto con `find`, cambias un atributo con su setter y confirmas. ¿Qué pasa?',
      options: [
        'No se guarda: falta llamar a un método de actualización',
        'Hibernate detecta el cambio del objeto gestionado y hace el `UPDATE` al confirmar',
        'Se crea otro objeto',
        'Se lanza una excepción',
      ],
      answer: 1,
      explanation: 'Los objetos gestionados se vigilan: es la persistencia transparente.',
    },
    {
      id: 'q6',
      prompt: '¿Qué estado tiene un objeto que existe en la base de datos pero ya no está asociado a ningún `EntityManager` abierto?',
      options: ['Nuevo', 'Gestionado', 'Separado (*detached*)', 'Borrado'],
      answer: 2,
      explanation: 'Sus cambios no se guardan solos: hace falta `merge`.',
    },
    {
      id: 'q7',
      prompt: 'En una relación bidireccional entre `Autor` y `Libro`, ¿dónde va `mappedBy`?',
      options: [
        'En el `@ManyToOne` de `Libro`',
        'En el `@OneToMany` de `Autor`, indicando el atributo de `Libro` que define la relación',
        'En los dos lados',
        'En ninguno',
      ],
      answer: 1,
      explanation: 'La clave ajena está en la tabla de libros: el lado que manda es el del `@ManyToOne`.',
    },
    {
      id: 'q8',
      prompt: '¿Qué indica `cascade = CascadeType.ALL` en una relación `@OneToMany`?',
      options: [
        'Que se cargan todos los objetos a la vez',
        'Que las operaciones (guardar, borrar…) sobre el objeto se propagan a sus relacionados',
        'Que la relación es obligatoria',
        'Que se ordenan los resultados',
      ],
      answer: 1,
      explanation: 'Es la forma de expresar la composición de UML.',
    },
    {
      id: 'q9',
      prompt: '¿Cómo se representa en JPA un tipo estructurado, como una dirección, que forma parte de una entidad sin tener tabla propia?',
      options: ['Con otra `@Entity`', 'Con `@Embeddable` en el tipo y `@Embedded` en el atributo', 'Con `@ManyToMany`', 'No se puede'],
      answer: 1,
      explanation: 'Sus atributos se guardan como columnas en la tabla de la entidad que lo contiene.',
    },
    {
      id: 'q10',
      prompt: '¿Cuál es una consulta JPQL correcta para los libros de más de 500 páginas?',
      options: [
        '`SELECT * FROM libro WHERE paginas > 500`',
        '`SELECT l FROM Libro l WHERE l.paginas > 500`',
        '`FIND Libro WHERE paginas > 500`',
        '`SELECT Libro.paginas > 500`',
      ],
      answer: 1,
      explanation: 'JPQL usa el nombre de la clase y de sus atributos, y devuelve objetos.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut12-p1',
      type: 'code',
      title: 'Mapear la biblioteca',
      prompt:
        'Completa el mapeo de las clases `Autor` y `Libro` para que se puedan guardar con JPA:\n\n- Las dos son **entidades**, con un identificador generado automáticamente y el constructor sin parámetros que necesita JPA.\n- Un autor tiene una **lista de libros** y cada libro, **su autor**: es una relación bidireccional uno a muchos. Al guardar un autor se deben guardar sus libros (**cascada**).\n- `escribir` debe mantener **los dos lados** de la relación.\n\nEl `main` (ya escrito) guarda solo los autores, los recupera y hace una consulta.\n\nPara la entrada:\n\n```text\nEnde Momo 304 LaHistoriaInterminable 448\nHerbert Dune 612\n```\n\nLa salida es:\n\n```text\nEnde: 2 libros, 752 páginas\nHerbert: 1 libros, 612 páginas\nDe Ende: [LaHistoriaInterminable, Momo]\n```',
      starter:
        P1_MAIN +
        java`
class Autor {
    private Long id;
    private String nombre;
    private List<Libro> libros = new ArrayList<>();

    Autor(String nombre) { this.nombre = nombre; }

    void escribir(Libro l) {
        // Completa
    }

    String getNombre() { return nombre; }
    List<Libro> getLibros() { return libros; }
}

class Libro {
    private Long id;
    private String titulo;
    private int paginas;
    private Autor autor;

    Libro(String titulo, int paginas) { this.titulo = titulo; this.paginas = paginas; }

    void setAutor(Autor autor) { this.autor = autor; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`,
      hint: '`@Entity` en las dos clases, `@Id @GeneratedValue` en los `id`, `@OneToMany(mappedBy = "autor", cascade = CascadeType.ALL)` en la lista, `@ManyToOne` en `autor`, y `protected Autor() { }` / `protected Libro() { }`.',
      solution:
        P1_MAIN +
        java`
@Entity
class Autor {
    @Id @GeneratedValue
    private Long id;
    private String nombre;
    @OneToMany(mappedBy = "autor", cascade = CascadeType.ALL)
    private List<Libro> libros = new ArrayList<>();

    protected Autor() { }

    Autor(String nombre) { this.nombre = nombre; }

    void escribir(Libro l) {
        libros.add(l);
        l.setAutor(this);
    }

    String getNombre() { return nombre; }
    List<Libro> getLibros() { return libros; }
}

@Entity
class Libro {
    @Id @GeneratedValue
    private Long id;
    private String titulo;
    private int paginas;
    @ManyToOne
    private Autor autor;

    protected Libro() { }

    Libro(String titulo, int paginas) { this.titulo = titulo; this.paginas = paginas; }

    void setAutor(Autor autor) { this.autor = autor; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`,
      require: [
        { pattern: '@OneToMany\\s*\\([^)]*mappedBy', message: 'La lista de libros es la parte `@OneToMany` con `mappedBy`.' },
        { pattern: '@ManyToOne', message: 'El autor del libro es la parte `@ManyToOne`.' },
      ],
      tests: [
        { name: 'Dos autores', stdin: 'Ende Momo 304 LaHistoriaInterminable 448\nHerbert Dune 612\n', expected: 'Ende: 2 libros, 752 páginas\nHerbert: 1 libros, 612 páginas\nDe Ende: [LaHistoriaInterminable, Momo]\n' },
      ],
    },
    {
      id: 'exam-prog-ut12-p2',
      type: 'code',
      title: 'Consultar la biblioteca',
      prompt:
        'El modelo ya está mapeado. Completa los dos métodos con consultas **JPQL**:\n\n- `librosLargos(em, minimo)`: los títulos de los libros con **al menos** `minimo` páginas, en orden alfabético. Usa un parámetro con nombre.\n- `estadisticas(em)`: para cada autor, el número de libros y la media de páginas, ordenados por nombre de autor. Usa **una sola consulta** con `GROUP BY` y `SELECT new Estadistica(...)`.\n\nLa primera línea de la entrada es el mínimo de páginas; las demás, los autores con sus libros.\n\nPara la entrada:\n\n```text\n400\nEnde Momo 304 LaHistoriaInterminable 448\nHerbert Dune 612\nLeGuin Terramar 264\n```\n\nLa salida es:\n\n```text\nLibros largos: [Dune, LaHistoriaInterminable]\nEnde: 2 libros, media 376,0 páginas\nHerbert: 1 libros, media 612,0 páginas\nLeGuin: 1 libros, media 264,0 páginas\n```',
      starter:
        P2_MAIN +
        java`
    static List<String> librosLargos(EntityManager em, int minimo) {
        return new ArrayList<>();
    }

    static List<Estadistica> estadisticas(EntityManager em) {
        return new ArrayList<>();
    }
}

record Estadistica(String autor, long libros, double media) { }
` + MODELO,
      hint: '`SELECT l.titulo FROM Libro l WHERE l.paginas >= :min ORDER BY l.titulo` (con `String.class`) y `SELECT new Estadistica(a.nombre, COUNT(l), AVG(l.paginas)) FROM Autor a JOIN a.libros l GROUP BY a.nombre ORDER BY a.nombre`.',
      solution:
        P2_MAIN +
        java`
    static List<String> librosLargos(EntityManager em, int minimo) {
        return em.createQuery("SELECT l.titulo FROM Libro l WHERE l.paginas >= :min ORDER BY l.titulo", String.class)
                .setParameter("min", minimo)
                .getResultList();
    }

    static List<Estadistica> estadisticas(EntityManager em) {
        return em.createQuery("""
                SELECT new Estadistica(a.nombre, COUNT(l), AVG(l.paginas))
                FROM Autor a JOIN a.libros l
                GROUP BY a.nombre
                ORDER BY a.nombre
                """, Estadistica.class).getResultList();
    }
}

record Estadistica(String autor, long libros, double media) { }
` + MODELO,
      require: [
        { pattern: ':\\w+', message: 'Usa un parámetro con nombre en `librosLargos`.' },
        { pattern: 'GROUP\\s+BY', message: 'Agrupa con `GROUP BY` en `estadisticas`.' },
      ],
      forbid: [{ pattern: '"\\s*\\+\\s*minimo\\b', message: 'No concatenes el mínimo en la consulta.' }],
      tests: [
        { name: 'Mínimo 400', stdin: '400\n' + DATOS, expected: 'Libros largos: [Dune, LaHistoriaInterminable]\nEnde: 2 libros, media 376,0 páginas\nHerbert: 1 libros, media 612,0 páginas\nLeGuin: 1 libros, media 264,0 páginas\n' },
      ],
    },
  ],
};
