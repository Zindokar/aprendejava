import { java } from '../../_helpers.mjs';

const MAIN_CURSOS = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("instituto")
                .managedClass(Curso.class)
                .managedClass(Alumno.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:instituto")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            // Cada línea: nombre del curso y sus alumnos
            emf.runInTransaction(em -> {
                while (teclado.hasNextLine()) {
                    String[] p = teclado.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Curso curso = new Curso(p[0]);
                    for (int i = 1; i < p.length; i++) {
                        curso.matricular(new Alumno(p[i]));
                    }
                    em.persist(curso);       // solo se guarda el curso: los alumnos, en cascada
                }
            });

            try (EntityManager em = emf.createEntityManager()) {
                for (long id = 1; em.find(Curso.class, id) != null; id++) {
                    Curso c = em.find(Curso.class, id);
                    System.out.println(c.getNombre() + ": " + c.getAlumnos().stream().map(Alumno::getNombre).toList());
                }
                Long total = em.createQuery("SELECT COUNT(a) FROM Alumno a WHERE a.curso IS NOT NULL", Long.class).getSingleResult();
                System.out.println("Alumnos con curso: " + total);
            }
        }
    }
}
`;

export default [
  {
    id: 'jpa-rel-1',
    type: 'code',
    title: 'Un curso y sus alumnos',
    prompt:
      'Completa las anotaciones y el método `matricular` para que un `Curso` tenga una lista de alumnos y cada `Alumno` sepa a qué curso pertenece:\n\n- En `Alumno`, el atributo `curso` es la parte **muchos a uno** (`@ManyToOne`).\n- En `Curso`, la lista `alumnos` es la parte **uno a muchos**, con `mappedBy` y **cascada** para que al guardar el curso se guarden sus alumnos.\n- `matricular` debe mantener **los dos lados** de la relación.\n\nEl `main` (ya escrito) guarda solo los cursos y comprueba que todos los alumnos se han guardado con su curso.\n\nPara la entrada:\n\n```text\nDAM Ada Alan\nDAW Grace\n```\n\nLa salida es:\n\n```text\nDAM: [Ada, Alan]\nDAW: [Grace]\nAlumnos con curso: 3\n```',
    starter:
      MAIN_CURSOS +
      java`
@Entity
class Curso {
    @Id @GeneratedValue
    private Long id;
    private String nombre;

    // Añade la anotación de la relación
    private List<Alumno> alumnos = new ArrayList<>();

    protected Curso() { }

    Curso(String nombre) {
        this.nombre = nombre;
    }

    void matricular(Alumno a) {
        // Completa
    }

    String getNombre() { return nombre; }
    List<Alumno> getAlumnos() { return alumnos; }
}

@Entity
class Alumno {
    @Id @GeneratedValue
    private Long id;
    private String nombre;

    // Añade la anotación de la relación
    private Curso curso;

    protected Alumno() { }

    Alumno(String nombre) {
        this.nombre = nombre;
    }

    void setCurso(Curso curso) { this.curso = curso; }
    String getNombre() { return nombre; }
}
`,
    hint: '`@OneToMany(mappedBy = "curso", cascade = CascadeType.ALL)` sobre la lista y `@ManyToOne` sobre `curso`. En `matricular`: `alumnos.add(a); a.setCurso(this);`',
    solution:
      MAIN_CURSOS +
      java`
@Entity
class Curso {
    @Id @GeneratedValue
    private Long id;
    private String nombre;

    @OneToMany(mappedBy = "curso", cascade = CascadeType.ALL)
    private List<Alumno> alumnos = new ArrayList<>();

    protected Curso() { }

    Curso(String nombre) {
        this.nombre = nombre;
    }

    void matricular(Alumno a) {
        alumnos.add(a);
        a.setCurso(this);
    }

    String getNombre() { return nombre; }
    List<Alumno> getAlumnos() { return alumnos; }
}

@Entity
class Alumno {
    @Id @GeneratedValue
    private Long id;
    private String nombre;

    @ManyToOne
    private Curso curso;

    protected Alumno() { }

    Alumno(String nombre) {
        this.nombre = nombre;
    }

    void setCurso(Curso curso) { this.curso = curso; }
    String getNombre() { return nombre; }
}
`,
    require: [
      { pattern: '@OneToMany\\s*\\([^)]*mappedBy\\s*=\\s*"curso"', message: 'Marca la lista con `@OneToMany(mappedBy = "curso", ...)`.' },
      { pattern: '@OneToMany\\s*\\([^)]*cascade', message: 'Añade la cascada a la relación uno a muchos.' },
      { pattern: '@ManyToOne[\\s\\S]*?Curso\\s+curso', message: 'Marca el atributo `curso` con `@ManyToOne`.' },
    ],
    tests: [{ name: 'Dos cursos', stdin: 'DAM Ada Alan\nDAW Grace\n', expected: 'DAM: [Ada, Alan]\nDAW: [Grace]\nAlumnos con curso: 3\n' }],
  },
  {
    id: 'jpa-rel-2',
    type: 'code',
    title: 'Un tipo estructurado',
    prompt:
      'Los empleados tienen una dirección con calle, código postal y ciudad. No necesita su propia tabla: es un **tipo estructurado**. Convierte el record `Direccion` en un `@Embeddable` e incrústalo en `Empleado` con `@Embedded`. El `main` guarda los empleados y busca con JPQL los de una ciudad, navegando por la dirección (`e.direccion.ciudad`).\n\nCada línea de la entrada es un empleado: nombre, código postal y ciudad (sin espacios). La última línea es la ciudad a buscar.\n\nPara la entrada:\n\n```text\nAda 41001 Sevilla\nAlan 11001 Cádiz\nGrace 41010 Sevilla\nSevilla\n```\n\nLa salida es:\n\n```text\nAda (41001)\nGrace (41010)\n```',
    starter: java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("empresa")
                .managedClass(Empleado.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:empresa")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        List<String> lineas = new ArrayList<>();
        while (teclado.hasNextLine()) {
            String l = teclado.nextLine().trim();
            if (!l.isEmpty()) lineas.add(l);
        }
        String ciudad = lineas.remove(lineas.size() - 1);

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                for (String l : lineas) {
                    String[] p = l.split(" ");
                    em.persist(new Empleado(p[0], new Direccion("Sin calle", p[1], p[2])));
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                em.createQuery("SELECT e FROM Empleado e WHERE e.direccion.ciudad = :ciudad ORDER BY e.nombre", Empleado.class)
                        .setParameter("ciudad", ciudad)
                        .getResultList()
                        .forEach(e -> System.out.println(e.getNombre() + " (" + e.getDireccion().codigoPostal() + ")"));
            }
        }
    }
}

record Direccion(String calle, String codigoPostal, String ciudad) { }

@Entity
class Empleado {
    @Id @GeneratedValue
    private Long id;
    private String nombre;
    private Direccion direccion;

    protected Empleado() { }

    Empleado(String nombre, Direccion direccion) {
        this.nombre = nombre;
        this.direccion = direccion;
    }

    String getNombre() { return nombre; }
    Direccion getDireccion() { return direccion; }
}
`,
    hint: 'Pon `@Embeddable` encima de `record Direccion` y `@Embedded` encima de `private Direccion direccion;`.',
    solution: java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("empresa")
                .managedClass(Empleado.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:empresa")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        List<String> lineas = new ArrayList<>();
        while (teclado.hasNextLine()) {
            String l = teclado.nextLine().trim();
            if (!l.isEmpty()) lineas.add(l);
        }
        String ciudad = lineas.remove(lineas.size() - 1);

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                for (String l : lineas) {
                    String[] p = l.split(" ");
                    em.persist(new Empleado(p[0], new Direccion("Sin calle", p[1], p[2])));
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                em.createQuery("SELECT e FROM Empleado e WHERE e.direccion.ciudad = :ciudad ORDER BY e.nombre", Empleado.class)
                        .setParameter("ciudad", ciudad)
                        .getResultList()
                        .forEach(e -> System.out.println(e.getNombre() + " (" + e.getDireccion().codigoPostal() + ")"));
            }
        }
    }
}

@Embeddable
record Direccion(String calle, String codigoPostal, String ciudad) { }

@Entity
class Empleado {
    @Id @GeneratedValue
    private Long id;
    private String nombre;
    @Embedded
    private Direccion direccion;

    protected Empleado() { }

    Empleado(String nombre, Direccion direccion) {
        this.nombre = nombre;
        this.direccion = direccion;
    }

    String getNombre() { return nombre; }
    Direccion getDireccion() { return direccion; }
}
`,
    require: [
      { pattern: '@Embeddable\\s+record\\s+Direccion', message: 'Marca el record `Direccion` con `@Embeddable`.' },
      { pattern: '@Embedded\\s+private\\s+Direccion', message: 'Incrusta la dirección en `Empleado` con `@Embedded`.' },
    ],
    tests: [{ name: 'Empleados de Sevilla', stdin: 'Ada 41001 Sevilla\nAlan 11001 Cádiz\nGrace 41010 Sevilla\nSevilla\n', expected: 'Ada (41001)\nGrace (41010)\n' }],
  },
  {
    id: 'jpa-rel-3',
    type: 'quiz',
    title: 'mappedBy',
    prompt: 'En `@OneToMany(mappedBy = "cliente") List<Pedido> pedidos`, ¿qué indica `mappedBy`?',
    options: [
      'El nombre de la tabla de pedidos',
      'Que la relación la define el atributo `cliente` de `Pedido`: la clave ajena está en la tabla de pedidos',
      'Que hay que crear una tabla intermedia',
      'El orden de la lista',
    ],
    answer: 1,
    explanation: 'Sin `mappedBy`, JPA trataría los dos lados como relaciones distintas.',
  },
  {
    id: 'jpa-rel-4',
    type: 'quiz',
    title: 'Cascada',
    prompt: 'Una `Factura` tiene `@OneToMany(mappedBy = "factura", cascade = CascadeType.ALL)` sobre sus líneas. ¿Qué ocurre al hacer `em.remove(factura)`?',
    options: [
      'Se borra la factura y las líneas quedan huérfanas',
      'Se borran la factura y todas sus líneas',
      'Falla porque tiene líneas',
      'Solo se borran las líneas',
    ],
    answer: 1,
    explanation: 'La cascada propaga la operación a los objetos relacionados: es la composición de UML.',
  },
  {
    id: 'jpa-rel-5',
    type: 'quiz',
    title: 'Embeddable o entidad',
    prompt: '¿Cuándo conviene modelar algo como `@Embeddable` en lugar de como `@Entity`?',
    options: [
      'Cuando tiene muchos atributos',
      'Cuando es un valor que forma parte de otro objeto y no tiene identidad ni vida propia, como una dirección o un importe con moneda',
      'Cuando se usa en varias consultas',
      'Nunca: siempre es mejor una entidad',
    ],
    answer: 1,
    explanation: 'Un tipo estructurado se guarda en las columnas de su dueño y no tiene clave primaria propia.',
  },
  {
    id: 'jpa-rel-6',
    type: 'quiz',
    title: 'Carga diferida',
    prompt: 'Recuperas un cliente, cierras el `EntityManager` y después llamas a `cliente.getPedidos().size()`, una relación `LAZY` que no se había cargado. ¿Qué ocurre?',
    options: [
      'Devuelve 0',
      'Se lanza `LazyInitializationException`: ya no hay sesión para cargar los pedidos',
      'Se abre otro `EntityManager` automáticamente',
      'Devuelve `null`',
    ],
    answer: 1,
    explanation: 'Los datos diferidos se cargan al acceder a ellos, y para eso hace falta que el `EntityManager` siga abierto.',
  },
];
