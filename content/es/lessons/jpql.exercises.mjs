import { java } from '../../_helpers.mjs';

const MODELO = java`
@Entity
class Cliente {
    @Id @GeneratedValue private Long id;
    private String nombre;
    private String ciudad;
    @OneToMany(mappedBy = "cliente", cascade = CascadeType.ALL)
    private List<Pedido> pedidos = new ArrayList<>();

    protected Cliente() { }
    Cliente(String nombre, String ciudad) { this.nombre = nombre; this.ciudad = ciudad; }
    void anadir(Pedido p) { pedidos.add(p); p.setCliente(this); }
    String getNombre() { return nombre; }
    String getCiudad() { return ciudad; }
}

@Entity
class Pedido {
    @Id @GeneratedValue private Long id;
    private String producto;
    private double importe;
    @ManyToOne private Cliente cliente;

    protected Pedido() { }
    Pedido(String producto, double importe) { this.producto = producto; this.importe = importe; }
    void setCliente(Cliente cliente) { this.cliente = cliente; }
    String getProducto() { return producto; }
    double getImporte() { return importe; }
    Cliente getCliente() { return cliente; }
}
`;

// Carga los datos: cada línea de la entrada es «cliente ciudad [producto importe]...».
// La última línea (tras una línea "---") es el dato de la consulta.
const CABECERA = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("tienda")
                .managedClass(Cliente.class)
                .managedClass(Pedido.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:tienda")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            String dato = cargar(emf, teclado);
            try (EntityManager em = emf.createEntityManager()) {
                consultar(em, dato);
            }
        }
    }

    // Guarda los clientes y pedidos de la entrada y devuelve la línea que sigue a "---"
    static String cargar(EntityManagerFactory emf, Scanner teclado) {
        return emf.callInTransaction(em -> {
            String linea;
            while (!(linea = teclado.nextLine().trim()).equals("---")) {
                String[] p = linea.split(" ");
                Cliente c = new Cliente(p[0], p[1]);
                for (int i = 2; i + 1 < p.length; i += 2) {
                    c.anadir(new Pedido(p[i], Double.parseDouble(p[i + 1])));
                }
                em.persist(c);
            }
            return teclado.hasNextLine() ? teclado.nextLine().trim() : "";
        });
    }
`;

const DATOS = 'Ada Sevilla Teclado 30 Monitor 189.99\nAlan Cádiz Ratón 15.5\nGrace Sevilla Portátil 899\nLinus Huelva\n---\n';

export default [
  {
    id: 'jpql-1',
    type: 'code',
    title: 'Pedidos caros',
    prompt:
      'Completa `consultar`: con una consulta **JPQL** con un parámetro con nombre, muestra los pedidos cuyo importe sea **mayor o igual** que el que se recibe (`dato`), ordenados de mayor a menor importe, con el formato `producto (cliente): importe`. Navega hasta el nombre del cliente a través de la relación.\n\nLos datos de prueba son estos clientes y pedidos, y el importe mínimo va en la última línea:\n\n```text\nAda Sevilla Teclado 30 Monitor 189.99\nAlan Cádiz Ratón 15.5\nGrace Sevilla Portátil 899\nLinus Huelva\n---\n30\n```\n\nLa salida es:\n\n```text\nPortátil (Grace): 899,00\nMonitor (Ada): 189,99\nTeclado (Ada): 30,00\n```',
    starter:
      CABECERA +
      java`
    static void consultar(EntityManager em, String dato) {
        double minimo = Double.parseDouble(dato);
        // Completa
    }
}
` + MODELO,
    hint: '`em.createQuery("SELECT p FROM Pedido p WHERE p.importe >= :min ORDER BY p.importe DESC", Pedido.class).setParameter("min", minimo).getResultList()` y, para cada pedido, `p.getCliente().getNombre()`.',
    solution:
      CABECERA +
      java`
    static void consultar(EntityManager em, String dato) {
        double minimo = Double.parseDouble(dato);
        List<Pedido> pedidos = em.createQuery(
                "SELECT p FROM Pedido p WHERE p.importe >= :min ORDER BY p.importe DESC", Pedido.class)
                .setParameter("min", minimo)
                .getResultList();
        for (Pedido p : pedidos) {
            System.out.printf("%s (%s): %.2f%n", p.getProducto(), p.getCliente().getNombre(), p.getImporte());
        }
    }
}
` + MODELO,
    require: [
      { pattern: 'createQuery\\s*\\(', message: 'Usa una consulta JPQL con `em.createQuery`.' },
      { pattern: ':\\w+', message: 'Usa un parámetro con nombre, como `:min`.' },
    ],
    forbid: [{ pattern: '"\\s*\\+\\s*(minimo|dato)\\b', message: 'No concatenes datos en la consulta: usa un parámetro.' }],
    tests: [{ name: 'Mínimo 30', stdin: DATOS + '30\n', expected: 'Portátil (Grace): 899,00\nMonitor (Ada): 189,99\nTeclado (Ada): 30,00\n' }],
  },
  {
    id: 'jpql-2',
    type: 'code',
    title: 'Resumen por ciudad',
    prompt:
      'Completa `consultar` (aquí no se usa `dato`): con **una sola** consulta JPQL que agrupe por ciudad, muestra para cada ciudad con pedidos el **número de pedidos** y el **importe total**, ordenadas alfabéticamente. Recoge cada fila en el record `Resumen` con una expresión `SELECT new Resumen(...)`.\n\nCon los mismos datos que en el ejercicio anterior (sin nada tras `---`), la salida es:\n\n```text\nCádiz: 1 pedidos, 15,50 €\nSevilla: 3 pedidos, 1118,99 €\n```\n\n(Huelva no aparece porque Linus no tiene pedidos.)',
    starter:
      CABECERA +
      java`
    static void consultar(EntityManager em, String dato) {
        // Completa
    }
}

record Resumen(String ciudad, long pedidos, double total) { }
` + MODELO,
    hint: '`SELECT new Resumen(c.ciudad, COUNT(p), SUM(p.importe)) FROM Cliente c JOIN c.pedidos p GROUP BY c.ciudad ORDER BY c.ciudad`, con `Resumen.class` como tipo del resultado.',
    solution:
      CABECERA +
      java`
    static void consultar(EntityManager em, String dato) {
        List<Resumen> filas = em.createQuery("""
                SELECT new Resumen(c.ciudad, COUNT(p), SUM(p.importe))
                FROM Cliente c JOIN c.pedidos p
                GROUP BY c.ciudad
                ORDER BY c.ciudad
                """, Resumen.class).getResultList();
        for (Resumen r : filas) {
            System.out.printf("%s: %d pedidos, %.2f €%n", r.ciudad(), r.pedidos(), r.total());
        }
    }
}

record Resumen(String ciudad, long pedidos, double total) { }
` + MODELO,
    require: [
      { pattern: 'GROUP\\s+BY', message: 'Agrupa en la consulta con `GROUP BY`.' },
      { pattern: 'SELECT\\s+new\\s+Resumen\\s*\\(', message: 'Crea los resultados con `SELECT new Resumen(...)`.' },
    ],
    tests: [{ name: 'Por ciudad', stdin: DATOS, expected: 'Cádiz: 1 pedidos, 15,50 €\nSevilla: 3 pedidos, 1118,99 €\n' }],
  },
  {
    id: 'jpql-3',
    type: 'quiz',
    title: 'JPQL y SQL',
    prompt: '¿Cuál es la diferencia principal entre JPQL y SQL?',
    options: [
      'JPQL no permite filtrar',
      'JPQL consulta entidades y sus atributos (clases y objetos), y SQL, tablas y columnas',
      'JPQL solo funciona con H2',
      'Ninguna: son el mismo lenguaje',
    ],
    answer: 1,
    explanation: 'Hibernate traduce cada consulta JPQL al SQL del gestor que se use.',
  },
  {
    id: 'jpql-4',
    type: 'quiz',
    title: 'Parámetros',
    prompt: '¿Cuál es la forma correcta de filtrar por un nombre que escribe el usuario?',
    options: [
      '`"SELECT c FROM Cliente c WHERE c.nombre = \'" + nombre + "\'"`',
      '`createQuery("SELECT c FROM Cliente c WHERE c.nombre = :nombre", Cliente.class).setParameter("nombre", nombre)`',
      '`createQuery("SELECT c FROM Cliente c WHERE c.nombre = nombre")`',
      'Recuperar todos y filtrar en Java',
    ],
    answer: 1,
    explanation: 'Los parámetros separan los datos de la consulta, igual que los `?` de JDBC, y evitan la inyección.',
  },
  {
    id: 'jpql-5',
    type: 'quiz',
    title: 'Navegar',
    prompt: 'Con las entidades `Pedido` → `Cliente` → `Direccion` (embebida), ¿cuál es una consulta JPQL válida para los pedidos de clientes de Cádiz?',
    options: [
      '`SELECT p FROM pedido p, cliente c WHERE c.ciudad = \'Cádiz\'`',
      '`SELECT p FROM Pedido p WHERE p.cliente.direccion.ciudad = \'Cádiz\'`',
      '`SELECT * FROM Pedido WHERE ciudad = \'Cádiz\'`',
      '`FIND Pedido WHERE cliente = Cádiz`',
    ],
    answer: 1,
    explanation: 'Se navega por los atributos con puntos y Hibernate genera los `JOIN`.',
  },
  {
    id: 'jpql-6',
    type: 'quiz',
    title: 'getSingleResult',
    prompt: '¿Qué ocurre si `getSingleResult()` no encuentra ningún resultado?',
    options: ['Devuelve `null`', 'Lanza `NoResultException`', 'Devuelve una lista vacía', 'Devuelve 0'],
    answer: 1,
    explanation: 'Si puede no haber resultados, es mejor `getResultList()` y comprobar si está vacía.',
  },
];
