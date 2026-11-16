En la UT11 guardabas objetos en una base de datos relacional a mano: para cada `Producto`, un `INSERT` con sus atributos uno a uno; para leerlo, un `SELECT` y un `new Producto(rs.getInt(...), ...)`. Funciona, pero es mucho código repetitivo, y la traducción entre objetos y tablas se vuelve complicada en cuanto hay herencia, colecciones o relaciones. Esta unidad trata de cómo **persistir objetos directamente**.

## El desajuste entre objetos y tablas

Los programas orientados a objetos y las bases de datos relacionales organizan la información de formas distintas. A ese choque se le llama **desajuste de impedancia objeto-relacional** (*object-relational impedance mismatch*):

| En Java (objetos) | En una base de datos relacional |
| --- | --- |
| Objetos con identidad propia (`==`) | Filas identificadas por su clave primaria |
| Referencias entre objetos (`pedido.getCliente()`) | Claves ajenas y `JOIN` |
| Colecciones (`List<Pedido>`) | Una tabla aparte con una clave ajena hacia atrás |
| Herencia (`Comercial extends Empleado`) | No existe: hay que simularla |
| Tipos compuestos (`Direccion` dentro de `Cliente`) | Solo columnas de tipos simples |
| Se recorren las referencias | Se consulta con SQL |

Hay dos grandes formas de resolverlo.

## Bases de datos orientadas a objetos

Una **base de datos orientada a objetos** (BDOO) guarda **objetos directamente**, con sus atributos, sus referencias a otros objetos y sus colecciones, sin traducirlos a tablas. Sus características principales:

- **Identidad de objeto** (OID): cada objeto tiene un identificador único asignado por el sistema, independiente de sus valores.
- **Objetos complejos**: atributos que son otros objetos, colecciones, listas.
- **Herencia y polimorfismo**: se guardan jerarquías de clases y se puede consultar por la superclase.
- **Encapsulación**: algunas permiten guardar también el comportamiento (métodos).
- **Persistencia transparente**: el programa trabaja con objetos normales y el gestor se encarga de guardarlos.
- **Lenguajes de consulta de objetos**: el estándar ODMG definió **OQL**, parecido a SQL pero sobre objetos y sus atributos.

Ejemplos: **ObjectDB** (para Java, que usa la API de JPA), **db4o** (muy usada en la enseñanza, hoy abandonada), Versant, ObjectStore. Son muy eficientes con datos muy enlazados (CAD, sistemas de telecomunicaciones), pero nunca llegaron a sustituir a las relacionales, que dominan el mercado.

## Bases de datos objeto-relacionales

Un camino intermedio son las **bases de datos objeto-relacionales**: gestores relacionales que añaden características de objetos, como definidas en el estándar **SQL:1999**:

- **Tipos definidos por el usuario** (tipos estructurados): un tipo `direccion` con calle, ciudad y código postal, que se usa como el tipo de una columna.
- **Colecciones**: columnas de tipo array.
- **Herencia de tablas y de tipos**.
- **Referencias** entre filas.

PostgreSQL y Oracle son los ejemplos más conocidos:

```sql
-- PostgreSQL: un tipo estructurado y un array
CREATE TYPE direccion AS (calle VARCHAR(60), ciudad VARCHAR(30));
CREATE TABLE cliente (id SERIAL PRIMARY KEY, nombre VARCHAR(40), dir direccion, telefonos VARCHAR(15)[]);
```

## Mapeo objeto-relacional (ORM)

La solución más usada hoy no cambia la base de datos: pone entre el programa y la base de datos relacional una herramienta de **mapeo objeto-relacional** (ORM), que traduce automáticamente objetos a filas y filas a objetos. El programador trabaja con objetos y el ORM genera el SQL.

En Java, el estándar es **JPA** (*Jakarta Persistence*, antes *Java Persistence API*): un conjunto de interfaces y anotaciones del paquete `jakarta.persistence`. Como JDBC, es una especificación; las implementaciones se llaman **proveedores**:

| Proveedor | Notas |
| --- | --- |
| **Hibernate** | El más usado; el que trae Spring Boot por defecto. Es el de este playground |
| EclipseLink | La implementación de referencia |
| ObjectDB | Una BDOO que se usa con la API de JPA |

Por debajo, Hibernate habla **JDBC** con la base de datos: todo lo que viste en la UT11 sigue ahí, pero ya no lo escribes tú.

## Tu primera entidad

Una clase cuyos objetos se guardan en la base de datos se marca con **`@Entity`**, y su clave primaria con **`@Id`**:

```java-run
import jakarta.persistence.*;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("tienda")
                .managedClass(Producto.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:tienda")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.show_sql", "true")                               // muestra el SQL generado
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader())); // solo en el playground

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {

            em.getTransaction().begin();
            em.persist(new Producto("Teclado", 30));        // ni un INSERT escrito a mano
            em.persist(new Producto("Ratón", 15.5));
            em.getTransaction().commit();

            Producto p = em.find(Producto.class, 2L);       // ni un SELECT
            System.out.println("Recuperado: " + p.getNombre() + ", " + p.getPrecio() + " €");
        }
    }
}

@Entity
class Producto {
    @Id
    @GeneratedValue
    private Long id;

    private String nombre;
    private double precio;

    protected Producto() { }                  // JPA necesita un constructor sin parámetros

    Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    String getNombre() { return nombre; }
    double getPrecio() { return precio; }
}
```

En la salida verás el SQL que ha generado Hibernate por ti: la creación de la tabla `Producto` (y de una **secuencia** con la que numera los `id`) y los dos `insert`. A partir de la clase y sus anotaciones, Hibernate ha deducido la tabla, sus columnas y sus tipos.

¿Y el `select` del `find`? No aparece, porque Hibernate recuerda los objetos con los que está trabajando y el producto 2 ya estaba en memoria. Es el **contexto de persistencia**, que verás en la próxima lección.

## La configuración: aquí y en un proyecto real

En un proyecto real, la configuración va en el fichero **`META-INF/persistence.xml`**, que el IDE o Maven ponen en el classpath:

```xml
<persistence xmlns="https://jakarta.ee/xml/ns/persistence" version="3.2">
    <persistence-unit name="tienda">
        <class>es.aleprofe.tienda.Producto</class>
        <properties>
            <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/tienda"/>
            <property name="jakarta.persistence.jdbc.user" value="tienda"/>
            <property name="jakarta.persistence.jdbc.password" value="..."/>
            <property name="jakarta.persistence.schema-generation.database.action" value="update"/>
        </properties>
    </persistence-unit>
</persistence>
```

y se arranca con `Persistence.createEntityManagerFactory("tienda")`. Como el playground compila un único fichero, aquí se usa **`PersistenceConfiguration`**, la forma de configurar JPA desde código que añadió JPA 3.2: las mismas propiedades, escritas en Java. La única línea propia del playground es la de `hibernate.classLoaders`, que le dice a Hibernate dónde están tus clases compiladas.

> **Ojo:** Un ORM no te libra de saber SQL y diseño de bases de datos: cuando algo va lento o falla, tendrás que entender el SQL que genera. Activa `hibernate.show_sql` mientras aprendes.

> **Moka:** Con JDBC hablabas con la base de datos en su idioma, SQL. Con JPA hablas en el tuyo, objetos, y Hibernate hace de intérprete.
