import { java } from '../../_helpers.mjs';

const CONFIG = java`
    static EntityManagerFactory crearFactoria() {
        PersistenceConfiguration cfg = new PersistenceConfiguration("tienda")
                .managedClass(Producto.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:tienda")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));
        return Persistence.createEntityManagerFactory(cfg);
    }
`;

const PRODUCTO = java`
@Entity
class Producto {
    @Id @GeneratedValue
    private Long id;
    private String nombre;
    private double precio;
    private int stock;

    protected Producto() { }

    Producto(String nombre, double precio, int stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    Long getId() { return id; }
    String getNombre() { return nombre; }
    double getPrecio() { return precio; }
    int getStock() { return stock; }
    void setPrecio(double precio) { this.precio = precio; }
    void setStock(int stock) { this.stock = stock; }
}
`;

const MAIN_CRUD = java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = crearFactoria(); EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            em.persist(new Producto("Teclado", 30, 12));
            em.persist(new Producto("Ratón", 15.5, 40));
            em.persist(new Producto("Monitor", 189.99, 5));
            em.getTransaction().commit();

            while (teclado.hasNext()) {
                String orden = teclado.next();
                long id = teclado.nextLong();
                String resultado = switch (orden) {
                    case "vender" -> vender(em, id, teclado.nextInt());
                    case "rebajar" -> rebajar(em, id, teclado.nextDouble());
                    case "retirar" -> retirar(em, id);
                    default -> "orden desconocida";
                };
                System.out.println(resultado);
            }

            em.clear();
            for (long id = 1; id <= 3; id++) {
                Producto p = em.find(Producto.class, id);
                System.out.println(id + ": " + (p == null ? "no existe" : String.format("%s %.2f %d", p.getNombre(), p.getPrecio(), p.getStock())));
            }
        }
    }
`;

export default [
  {
    id: 'jpa-crud-1',
    type: 'code',
    title: 'Vender, rebajar y retirar',
    prompt:
      'Completa los tres métodos, cada uno con su propia **transacción** y usando `em.find` para obtener el producto (si no existe, devuelve `no existe`):\n\n- `vender(em, id, unidades)`: si hay stock suficiente, lo resta y devuelve `vendido`; si no, devuelve `sin stock` sin cambiar nada.\n- `rebajar(em, id, porcentaje)`: baja el precio ese porcentaje y devuelve `rebajado`.\n- `retirar(em, id)`: borra el producto con `em.remove` y devuelve `retirado`.\n\nRecuerda: para modificar basta con cambiar el objeto gestionado dentro de la transacción. El `main` crea tres productos (1 Teclado, 2 Ratón, 3 Monitor), ejecuta las órdenes de la entrada y muestra cómo ha quedado la base de datos.\n\nPara la entrada:\n\n```text\nvender 1 5\nvender 3 9\nrebajar 2 20\nretirar 3\nretirar 7\n```\n\nLa salida es:\n\n```text\nvendido\nsin stock\nrebajado\nretirado\nno existe\n1: Teclado 30,00 7\n2: Ratón 12,40 40\n3: no existe\n```',
    starter:
      MAIN_CRUD +
      java`
    static String vender(EntityManager em, long id, int unidades) {
        return "";
    }

    static String rebajar(EntityManager em, long id, double porcentaje) {
        return "";
    }

    static String retirar(EntityManager em, long id) {
        return "";
    }
` + CONFIG + '}\n\n' + PRODUCTO,
    hint: 'Estructura de cada método: `em.getTransaction().begin(); Producto p = em.find(Producto.class, id); if (p == null) { em.getTransaction().rollback(); return "no existe"; } ... em.getTransaction().commit();`',
    solution:
      MAIN_CRUD +
      java`
    static String vender(EntityManager em, long id, int unidades) {
        em.getTransaction().begin();
        Producto p = em.find(Producto.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "no existe";
        }
        if (p.getStock() < unidades) {
            em.getTransaction().rollback();
            return "sin stock";
        }
        p.setStock(p.getStock() - unidades);
        em.getTransaction().commit();
        return "vendido";
    }

    static String rebajar(EntityManager em, long id, double porcentaje) {
        em.getTransaction().begin();
        Producto p = em.find(Producto.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "no existe";
        }
        p.setPrecio(p.getPrecio() * (1 - porcentaje / 100));
        em.getTransaction().commit();
        return "rebajado";
    }

    static String retirar(EntityManager em, long id) {
        em.getTransaction().begin();
        Producto p = em.find(Producto.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "no existe";
        }
        em.remove(p);
        em.getTransaction().commit();
        return "retirado";
    }
` + CONFIG + '}\n\n' + PRODUCTO,
    require: [
      { pattern: 'em\\s*\\.\\s*find\\s*\\(\\s*Producto\\.class', message: 'Recupera el producto con `em.find(Producto.class, id)`.' },
      { pattern: 'em\\s*\\.\\s*remove\\s*\\(', message: 'Borra con `em.remove`.' },
    ],
    forbid: [{ pattern: 'createQuery|createNativeQuery|UPDATE\\s|DELETE\\s', message: 'Hazlo con las operaciones del `EntityManager`, sin consultas.' }],
    tests: [
      { name: 'Todas las operaciones', stdin: 'vender 1 5\nvender 3 9\nrebajar 2 20\nretirar 3\nretirar 7\n', expected: 'vendido\nsin stock\nrebajado\nretirado\nno existe\n1: Teclado 30,00 7\n2: Ratón 12,40 40\n3: no existe\n' },
    ],
  },
  {
    id: 'jpa-crud-2',
    type: 'code',
    title: 'Un cambio que no se guarda',
    prompt:
      'Este programa cambia el precio de un producto, pero el cambio **no llega a la base de datos**: el producto está **separado** (`clear()` vacía el contexto de persistencia) cuando se modifica. Corrígelo **sin quitar el `clear()`**: usa `merge` dentro de una transacción para guardar el objeto modificado.\n\nPara la entrada `25`:\n\n```text\nPrecio en la base de datos: 25,00\n```',
    starter: java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double nuevoPrecio = teclado.nextDouble();
        try (EntityManagerFactory emf = crearFactoria(); EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            Producto p = new Producto("Teclado", 30, 12);
            em.persist(p);
            em.getTransaction().commit();

            em.clear();                       // p queda separado
            p.setPrecio(nuevoPrecio);         // este cambio no lo vigila nadie

            em.clear();
            System.out.printf("Precio en la base de datos: %.2f%n", em.find(Producto.class, p.getId()).getPrecio());
        }
    }
` + CONFIG + '}\n\n' + PRODUCTO,
    hint: 'Tras `p.setPrecio(...)`: `em.getTransaction().begin(); em.merge(p); em.getTransaction().commit();`',
    solution: java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double nuevoPrecio = teclado.nextDouble();
        try (EntityManagerFactory emf = crearFactoria(); EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            Producto p = new Producto("Teclado", 30, 12);
            em.persist(p);
            em.getTransaction().commit();

            em.clear();
            p.setPrecio(nuevoPrecio);

            em.getTransaction().begin();
            em.merge(p);
            em.getTransaction().commit();

            em.clear();
            System.out.printf("Precio en la base de datos: %.2f%n", em.find(Producto.class, p.getId()).getPrecio());
        }
    }
` + CONFIG + '}\n\n' + PRODUCTO,
    require: [
      { pattern: '\\.\\s*merge\\s*\\(', message: 'Guarda el objeto separado con `merge`.' },
      { pattern: 'em\\s*\\.\\s*clear\\s*\\(\\s*\\)\\s*;\\s*p\\s*\\.\\s*setPrecio', message: 'No quites el `clear()` que separa el objeto antes de modificarlo.' },
    ],
    tests: [{ name: 'Nuevo precio', stdin: '25\n', expected: 'Precio en la base de datos: 25,00\n' }],
  },
  {
    id: 'jpa-crud-3',
    type: 'quiz',
    title: 'Modificar',
    prompt: 'Dentro de una transacción, haces `Producto p = em.find(Producto.class, 1L); p.setPrecio(20);` y `commit()`. ¿Qué ocurre?',
    options: [
      'Nada: falta llamar a `em.update(p)`',
      'Hibernate detecta el cambio en el objeto gestionado y genera el `UPDATE` al confirmar',
      'Se lanza una excepción',
      'Se crea un producto nuevo',
    ],
    answer: 1,
    explanation: 'Los objetos gestionados se vigilan: sus cambios se escriben solos al confirmar. JPA no tiene un método `update`.',
  },
  {
    id: 'jpa-crud-4',
    type: 'quiz',
    title: 'find de algo que no existe',
    prompt: '¿Qué devuelve `em.find(Producto.class, 99L)` si no hay ningún producto con id 99?',
    options: ['Lanza `EntityNotFoundException`', '`null`', 'Un producto vacío', '`Optional.empty()`'],
    answer: 1,
    explanation: 'Por eso conviene comprobar el resultado antes de usarlo.',
  },
  {
    id: 'jpa-crud-5',
    type: 'quiz',
    title: 'Contexto de persistencia',
    prompt: 'Con el mismo `EntityManager`, `a = em.find(Producto.class, 1L)` y después `b = em.find(Producto.class, 1L)`. ¿Qué vale `a == b`?',
    options: ['`false`: son dos consultas distintas', '`true`: el contexto de persistencia devuelve el mismo objeto', 'Depende del precio', 'No compila'],
    answer: 1,
    explanation: 'Hay un único objeto por fila en cada contexto de persistencia; la segunda vez ni siquiera se consulta la base de datos.',
  },
  {
    id: 'jpa-crud-6',
    type: 'quiz',
    title: 'Objetos separados',
    prompt: '¿Qué hay que hacer para guardar los cambios de un objeto separado (que ya no gestiona ningún `EntityManager`)?',
    options: ['`em.persist(objeto)`', '`em.merge(objeto)` dentro de una transacción', 'Nada: se guardan solos', '`em.find(objeto)`'],
    answer: 1,
    explanation: '`persist` es para objetos nuevos; con uno que ya existe en la base de datos fallaría o lo duplicaría.',
  },
];
