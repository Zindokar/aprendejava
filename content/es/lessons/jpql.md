`em.find` recupera un objeto por su clave primaria, pero casi siempre hace falta buscar por otros criterios: los productos de una categoría, los clientes de una ciudad, el total de ventas de cada cliente. Para eso JPA tiene su propio lenguaje de consultas, **JPQL** (*Jakarta Persistence Query Language*): se parece mucho a SQL, pero trabaja sobre **objetos y sus atributos**, no sobre tablas y columnas. Es el heredero del OQL de las bases de datos orientadas a objetos.

## SQL frente a JPQL

```sql
-- SQL: tablas y columnas
SELECT p.* FROM producto p WHERE p.precio < 50 ORDER BY p.nombre
```

```text
-- JPQL: entidades y atributos
SELECT p FROM Producto p WHERE p.precio < 50 ORDER BY p.nombre
```

- Se consulta la **entidad** (`Producto`, con el nombre de la clase) y sus **atributos** (`p.precio`, como en Java).
- El resultado son **objetos** `Producto`, no filas.
- Hibernate traduce la consulta al SQL del gestor que se use: la misma consulta sirve para H2, MySQL u Oracle.

## Ejecutar una consulta

```java
TypedQuery<Producto> q = em.createQuery(
        "SELECT p FROM Producto p WHERE p.categoria = :cat AND p.precio <= :max ORDER BY p.precio", Producto.class);
q.setParameter("cat", "periféricos");
q.setParameter("max", 40.0);
List<Producto> baratos = q.getResultList();
```

| Método | Devuelve |
| --- | --- |
| `getResultList()` | Una `List` con todos los resultados (vacía si no hay ninguno) |
| `getSingleResult()` | Un único resultado; lanza excepción si no hay exactamente uno |
| `getResultStream()` | Un `Stream` (UT9) |
| `setMaxResults(n)` / `setFirstResult(n)` | Limita los resultados (para paginar) |

Los **parámetros con nombre** (`:cat`) cumplen la misma función que los `?` de `PreparedStatement`: separan los datos del código, y protegen igual contra la inyección. Nunca concatenes datos en una consulta JPQL.

## Navegar por las relaciones

La gran ventaja de JPQL es que se **navega por los atributos** igual que en Java, también a través de relaciones y tipos estructurados:

```text
SELECT p FROM Pedido p WHERE p.cliente.direccion.ciudad = 'Sevilla'
```

Hibernate genera los `JOIN` necesarios. Para recorrer colecciones (`cliente.pedidos`) se usa `JOIN` explícito:

```text
SELECT c FROM Cliente c JOIN c.pedidos p WHERE p.importe > 100
SELECT DISTINCT c FROM Cliente c JOIN c.pedidos p
```

## Proyecciones y agregados

No hace falta traer objetos completos: se pueden pedir atributos sueltos o cálculos, con las funciones de siempre (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) y `GROUP BY` / `HAVING`:

```java-run
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("tienda")
                .managedClass(Cliente.class)
                .managedClass(Pedido.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:tienda")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                Cliente ada = new Cliente("Ada", "Sevilla");
                ada.anadir(new Pedido("Teclado", 30));
                ada.anadir(new Pedido("Monitor", 189.99));
                Cliente alan = new Cliente("Alan", "Cádiz");
                alan.anadir(new Pedido("Ratón", 15.5));
                em.persist(ada);
                em.persist(alan);
                em.persist(new Cliente("Grace", "Sevilla"));      // sin pedidos
            });

            try (EntityManager em = emf.createEntityManager()) {
                // Objetos completos, con un parámetro
                List<Cliente> deSevilla = em.createQuery(
                        "SELECT c FROM Cliente c WHERE c.ciudad = :ciudad ORDER BY c.nombre", Cliente.class)
                        .setParameter("ciudad", "Sevilla")
                        .getResultList();
                System.out.println("De Sevilla: " + deSevilla.stream().map(Cliente::getNombre).toList());

                // Un solo valor
                Double total = em.createQuery("SELECT SUM(p.importe) FROM Pedido p", Double.class).getSingleResult();
                System.out.println("Total vendido: " + total);

                // Agrupar: un record por fila con «constructor expression»
                List<Resumen> resumen = em.createQuery("""
                        SELECT new Resumen(c.nombre, COUNT(p), SUM(p.importe))
                        FROM Cliente c JOIN c.pedidos p
                        GROUP BY c.nombre
                        ORDER BY SUM(p.importe) DESC
                        """, Resumen.class).getResultList();
                resumen.forEach(System.out::println);

                // Clientes sin pedidos
                List<String> sinPedidos = em.createQuery(
                        "SELECT c.nombre FROM Cliente c WHERE c.pedidos IS EMPTY", String.class).getResultList();
                System.out.println("Sin pedidos: " + sinPedidos);
            }
        }
    }
}

record Resumen(String cliente, long pedidos, double total) { }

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
}
```

- **`SELECT new Resumen(...)`** crea un objeto por fila llamando a su constructor: una forma cómoda de recoger consultas con agregados. Con un record es perfecto.
- **`IS EMPTY`** pregunta si una colección está vacía, algo que en SQL requiere una subconsulta o un `LEFT JOIN`.

## Modificar y borrar en bloque

Para cambiar o borrar muchos objetos a la vez, sin cargarlos uno a uno, JPQL admite `UPDATE` y `DELETE` (dentro de una transacción):

```java
int rebajados = em.createQuery("UPDATE Producto p SET p.precio = p.precio * 0.9 WHERE p.categoria = :cat")
        .setParameter("cat", "periféricos")
        .executeUpdate();
```

Ojo: estas operaciones van directas a la base de datos y **no actualizan** los objetos que ya estén cargados en el contexto de persistencia. Conviene hacer `em.clear()` después.

## Otras formas de consultar

- **Consultas con nombre** (`@NamedQuery`): consultas JPQL declaradas en la propia entidad, que se comprueban al arrancar.
- **API Criteria**: construir la consulta con objetos y métodos en lugar de texto, útil cuando los filtros dependen de lo que elija el usuario.
- **SQL nativo** (`em.createNativeQuery`): para lo que JPQL no permite. Se pierde la independencia del gestor.

> **Ojo:** En JPQL se usan los nombres de la **clase y sus atributos**, con sus mayúsculas: `Producto` y `p.precio`, no `producto` ni `p.PRECIO`. Un error de nombre se detecta al ejecutar la consulta (`IllegalArgumentException`), no al compilar.

> **Moka:** JPQL te deja preguntar a la base de datos en términos de tus objetos. Si sabes recorrer tus clases con puntos en Java, ya sabes escribir la mitad de cualquier consulta.
