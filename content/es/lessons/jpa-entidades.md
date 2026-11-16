Con las entidades definidas, el trabajo diario con JPA son cuatro operaciones: **almacenar**, **recuperar**, **modificar** y **borrar** objetos. Todas pasan por un objeto central, el **`EntityManager`**, y entenderlo bien (en especial, el **contexto de persistencia**) es la clave para no llevarse sorpresas.

## EntityManagerFactory y EntityManager

| Objeto | Qué es | Cuántos |
| --- | --- | --- |
| `EntityManagerFactory` | La configuración ya cargada: conoce las entidades y la base de datos. Es costoso de crear | **Uno** por aplicación |
| `EntityManager` | Una sesión de trabajo con la base de datos: guarda, busca, borra | Uno por tarea (una petición, una operación del usuario) |
| `EntityTransaction` | La transacción de un `EntityManager` (UT11) | `em.getTransaction()` |

Los cambios en la base de datos (guardar, modificar, borrar) se hacen siempre **dentro de una transacción**.

## Las operaciones

| Operación | Método | SQL que genera |
| --- | --- | --- |
| Almacenar un objeto nuevo | `em.persist(objeto)` | `INSERT` |
| Recuperar por clave primaria | `em.find(Clase.class, id)` | `SELECT ... WHERE id = ?` (o nada, si ya está en memoria) |
| Modificar | Cambiar el objeto con sus setters dentro de la transacción | `UPDATE` (automático) |
| Borrar | `em.remove(objeto)` | `DELETE` |
| Incorporar un objeto que estaba fuera | `em.merge(objeto)` | `SELECT` y, si cambia, `UPDATE` |

```java-run
import jakarta.persistence.*;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("tienda")
                .managedClass(Producto.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:tienda")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {

            // ALMACENAR
            em.getTransaction().begin();
            Producto teclado = new Producto("Teclado", 30, 12);
            em.persist(teclado);
            em.persist(new Producto("Ratón", 15.5, 40));
            em.getTransaction().commit();
            System.out.println("Guardado con id " + teclado.getId());   // el id lo ha asignado JPA

            // MODIFICAR: basta con cambiar el objeto dentro de una transacción
            em.getTransaction().begin();
            Producto p = em.find(Producto.class, teclado.getId());
            p.setPrecio(27.5);
            p.setStock(p.getStock() - 2);
            em.getTransaction().commit();                                 // aquí se hace el UPDATE

            // BORRAR
            em.getTransaction().begin();
            Producto raton = em.find(Producto.class, 2L);
            em.remove(raton);
            em.getTransaction().commit();

            // RECUPERAR desde la base de datos
            em.clear();
            System.out.println(em.find(Producto.class, 1L));
            System.out.println(em.find(Producto.class, 2L));              // null: ya no existe
        }
    }
}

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
    int getStock() { return stock; }
    void setPrecio(double precio) { this.precio = precio; }
    void setStock(int stock) { this.stock = stock; }

    @Override
    public String toString() {
        return nombre + " (" + precio + " €, " + stock + " uds.)";
    }
}
```

Fíjate en la **modificación**: no hay ningún método «guardar». El objeto `p` está **gestionado** por el `EntityManager`, y al confirmar la transacción Hibernate detecta qué ha cambiado y genera el `UPDATE` él solo. Es la persistencia transparente de la que hablaba la lección anterior.

`find` devuelve **`null`** si no existe ningún objeto con ese id.

## El contexto de persistencia

El `EntityManager` mantiene en memoria los objetos con los que trabaja: es el **contexto de persistencia**. Tiene dos consecuencias importantes:

- **Un objeto por fila**: si haces dos veces `find` del mismo id con el mismo `EntityManager`, obtienes **el mismo objeto** (`==` es `true`), y la segunda vez no se consulta la base de datos.
- **Detección de cambios**: los objetos gestionados se vigilan, y sus cambios se escriben en la base de datos al hacer `commit` (o `flush`).

`em.clear()` vacía el contexto: a partir de ahí, `find` vuelve a leer de la base de datos.

## Estados de una entidad

Un objeto entidad pasa por varios estados, que conviene tener claros:

```text
               new                    persist()
   (nada) ──────────► NUEVO ───────────────────────► GESTIONADO ──── remove() ───► BORRADO
                     (transient)                     (managed)
                                                       │   ▲
                         clear(), close(),             │   │  merge()
                         o el objeto viene de fuera    ▼   │
                                                     SEPARADO
                                                    (detached)
```

| Estado | Qué significa |
| --- | --- |
| **Nuevo** | Creado con `new`; JPA no lo conoce y no está en la base de datos |
| **Gestionado** | Asociado al `EntityManager`: sus cambios se guardarán solos |
| **Separado** | Está en la base de datos, pero el `EntityManager` ya no lo vigila (se cerró o se limpió). Sus cambios **no** se guardan |
| **Borrado** | Marcado para eliminarse al confirmar la transacción |

Para guardar los cambios de un objeto separado (por ejemplo, uno que vuelve modificado de un formulario), se usa **`merge`**, que devuelve la versión gestionada:

```java
Producto gestionado = em.merge(productoQueVieneDeFuera);
```

## Atajos de JPA 3.2

Para no repetir `begin` y `commit`, JPA 3.2 añade dos métodos a la factoría que abren un `EntityManager` y una transacción, ejecutan el código y confirman (o deshacen si hay una excepción):

```java
emf.runInTransaction(em -> em.persist(new Producto("Webcam", 45, 8)));

long total = emf.callInTransaction(em ->
        em.createQuery("SELECT COUNT(p) FROM Producto p", Long.class).getSingleResult());
```

> **Ojo:** Los cambios en un objeto **separado** no se guardan, y no hay ningún error que te avise. Si modificas un objeto después de cerrar su `EntityManager` o de un `clear()`, necesitas `merge`.

> **Moka:** Con JPA no le dices a la base de datos qué hacer: cambias tus objetos dentro de una transacción, y JPA averigua qué SQL hace falta.
