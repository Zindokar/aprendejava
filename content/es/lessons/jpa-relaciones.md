Los objetos de un programa se relacionan: un pedido pertenece a un cliente, un cliente tiene muchos pedidos, una dirección forma parte de un cliente. Son las asociaciones y composiciones que dibujaste en los diagramas de clases de Entornos de Desarrollo. JPA permite guardar esas relaciones tal cual, con anotaciones, y se encarga de las claves ajenas y de los `JOIN`.

## Muchos a uno: @ManyToOne

Muchos pedidos pertenecen a un mismo cliente. En Java, el `Pedido` tiene un atributo `Cliente`; en la base de datos, la tabla `pedido` tiene una columna `cliente_id` con una clave ajena:

```java
@Entity
class Pedido {
    @Id @GeneratedValue private Long id;
    private String producto;
    private double importe;

    @ManyToOne
    private Cliente cliente;          // en la tabla: columna cliente_id
}
```

Al guardar un `Pedido`, JPA escribe en `cliente_id` el id de su cliente; al recuperarlo, `pedido.getCliente()` devuelve el objeto `Cliente`, sin que escribas ningún `JOIN`.

## Uno a muchos: @OneToMany

En el otro sentido, un cliente tiene una **colección** de pedidos:

```java
@Entity
class Cliente {
    @Id @GeneratedValue private Long id;
    private String nombre;

    @OneToMany(mappedBy = "cliente", cascade = CascadeType.ALL)
    private List<Pedido> pedidos = new ArrayList<>();

    void anadir(Pedido p) {           // mantiene los dos lados sincronizados
        pedidos.add(p);
        p.setCliente(this);
    }
}
```

- **`mappedBy = "cliente"`** indica que la relación ya está definida en el atributo `cliente` de `Pedido`: es la **misma** relación vista desde el otro lado, y la clave ajena sigue estando en la tabla `pedido`. Sin `mappedBy`, JPA crearía una tabla intermedia innecesaria.
- En Java, los dos lados son atributos distintos y hay que mantenerlos coherentes: por eso el método `anadir` actualiza la lista **y** el cliente del pedido.

## Cascada

**`cascade`** indica qué operaciones se propagan del objeto a sus relacionados. Con `CascadeType.ALL`, al hacer `persist` de un cliente se guardan también sus pedidos, y al hacer `remove`, se borran:

| Valor | Propaga |
| --- | --- |
| `PERSIST` | Guardar |
| `MERGE` | Fusionar |
| `REMOVE` | Borrar |
| `ALL` | Todas |

Es la **composición** de UML: las partes viven y mueren con el todo. Para una simple asociación (un pedido y su producto), no se usa cascada: borrar un pedido no debe borrar el producto.

## Carga diferida

Cuando recuperas un cliente, ¿hace falta traer de la base de datos todos sus pedidos? Depende. JPA permite elegir:

| Modo | Cuándo se cargan los relacionados | Por defecto en |
| --- | --- | --- |
| `FetchType.EAGER` (impaciente) | Inmediatamente, con el objeto | `@ManyToOne`, `@OneToOne` |
| `FetchType.LAZY` (diferida) | La primera vez que se accede a ellos | `@OneToMany`, `@ManyToMany` |

Con carga diferida, `cliente.getPedidos()` devuelve una colección que se llena en el momento en que la recorres, con una consulta extra. Solo funciona mientras el `EntityManager` está abierto: si accedes después de cerrarlo, se lanza `LazyInitializationException`, uno de los errores más típicos de JPA.

## Muchos a muchos: @ManyToMany

Un alumno se matricula en muchos módulos y un módulo tiene muchos alumnos. En la base de datos hace falta una **tabla intermedia**, que JPA crea y mantiene sola:

```java
@ManyToMany
private Set<Modulo> modulos = new HashSet<>();     // tabla intermedia alumno_modulos
```

Si la relación tiene datos propios (la nota del alumno en el módulo), no sirve `@ManyToMany`: se crea una entidad para la relación, `Matricula`, con dos `@ManyToOne`. Es la **clase de asociación** de UML.

## Tipos estructurados: @Embeddable

No todo objeto necesita su propia tabla. Una `Direccion` forma parte de un cliente y no tiene sentido por sí sola: es un **tipo estructurado** (o *value object*). Se marca con **`@Embeddable`** y se incrusta en la entidad con **`@Embedded`**: sus atributos se convierten en columnas de la tabla del cliente.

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
                Cliente ada = new Cliente("Ada", new Direccion("Calle Mayor 1", "Sevilla"));
                ada.anadir(new Pedido("Teclado", 30));
                ada.anadir(new Pedido("Monitor", 189.99));
                em.persist(ada);                  // la cascada guarda también los pedidos
            });

            try (EntityManager em = emf.createEntityManager()) {
                Cliente c = em.find(Cliente.class, 1L);
                System.out.println(c.getNombre() + " vive en " + c.getDireccion().ciudad());
                for (Pedido p : c.getPedidos()) {           // carga diferida: aquí se consultan
                    System.out.println("  " + p.getProducto() + " · " + p.getImporte() + " € · cliente " + p.getCliente().getNombre());
                }
            }
        }
    }
}

@Embeddable
record Direccion(String calle, String ciudad) { }

@Entity
class Cliente {
    @Id @GeneratedValue private Long id;
    private String nombre;

    @Embedded
    private Direccion direccion;              // columnas calle y ciudad en la tabla Cliente

    @OneToMany(mappedBy = "cliente", cascade = CascadeType.ALL)
    private List<Pedido> pedidos = new ArrayList<>();

    protected Cliente() { }

    Cliente(String nombre, Direccion direccion) {
        this.nombre = nombre;
        this.direccion = direccion;
    }

    void anadir(Pedido p) {
        pedidos.add(p);
        p.setCliente(this);
    }

    String getNombre() { return nombre; }
    Direccion getDireccion() { return direccion; }
    List<Pedido> getPedidos() { return pedidos; }
}

@Entity
class Pedido {
    @Id @GeneratedValue private Long id;
    private String producto;
    private double importe;

    @ManyToOne
    private Cliente cliente;                  // columna cliente_id

    protected Pedido() { }

    Pedido(String producto, double importe) {
        this.producto = producto;
        this.importe = importe;
    }

    void setCliente(Cliente cliente) { this.cliente = cliente; }
    String getProducto() { return producto; }
    double getImporte() { return importe; }
    Cliente getCliente() { return cliente; }
}
```

Un `record` es perfecto como `@Embeddable`: es inmutable y su `equals` compara los valores, que es exactamente lo que se espera de un tipo estructurado.

## Colecciones de valores

Para guardar una colección de valores simples o de tipos estructurados (los teléfonos de un cliente), sin crear una entidad, se usa **`@ElementCollection`**. JPA crea una tabla aparte, ligada al dueño:

```java
@ElementCollection
private List<String> telefonos = new ArrayList<>();     // tabla Cliente_telefonos
```

## Resumen

| Relación (UML) | Anotación | En la base de datos |
| --- | --- | --- |
| Muchos a uno | `@ManyToOne` | Clave ajena en esta tabla |
| Uno a muchos | `@OneToMany(mappedBy = ...)` | Clave ajena en la otra tabla |
| Muchos a muchos | `@ManyToMany` | Tabla intermedia |
| Composición | `cascade = CascadeType.ALL` | Las partes se guardan y borran con el todo |
| Tipo estructurado | `@Embeddable` + `@Embedded` | Columnas en la misma tabla |
| Colección de valores | `@ElementCollection` | Tabla aparte sin entidad |

> **Ojo:** En una relación bidireccional, **los dos lados** se tienen que actualizar en Java. Si solo añades el pedido a la lista del cliente y no le pones el cliente al pedido, JPA guardará el pedido con `cliente_id` vacío: el lado que manda es el del `@ManyToOne`.

> **Moka:** Dibuja primero el diagrama de clases. Cada línea entre dos clases es una anotación de relación, y cada rombo negro, una cascada.
