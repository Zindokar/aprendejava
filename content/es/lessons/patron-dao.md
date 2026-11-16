Si el código JDBC se reparte por todo el programa, mezclado con la lógica de negocio y con la interfaz, cualquier cambio en la base de datos obliga a buscar consultas por todas partes, y es imposible probar la lógica sin una base de datos. El patrón **DAO** (*Data Access Object*) pone orden: **todo el acceso a los datos de una entidad se concentra en una clase**, y el resto del programa trabaja solo con objetos.

## La idea

```plantuml
allowmixing
rectangle "Interfaz de usuario\n(consola, ventana, web)" as UI
rectangle "Lógica de negocio\n(servicios: reglas, cálculos)" as LN
interface ProductoDao
class ProductoDaoJdbc
class ProductoDaoMemoria
database "Base de datos" as BD
UI --> LN
LN --> ProductoDao : usa objetos Producto\ny la interfaz
ProductoDao <|.. ProductoDaoJdbc
ProductoDao <|.. ProductoDaoMemoria
ProductoDaoJdbc --> BD : SQL (JDBC)
note bottom of ProductoDaoMemoria : para las pruebas
```

El patrón tiene tres piezas:

- **La entidad**: una clase o record con los datos de una fila (`Producto`). No sabe nada de SQL.
- **La interfaz DAO**: las operaciones disponibles, expresadas con objetos (`ProductoDao`).
- **La implementación**: la clase que hace el trabajo con JDBC (`ProductoDaoJdbc`). Es el **único** sitio donde hay SQL de productos.

Es el principio de **separación en capas** que viste con el modelo-vista-controlador de la UT10: cada capa solo conoce a la de abajo, y a través de una interfaz.

## La interfaz

Las operaciones típicas se conocen como **CRUD**: *Create*, *Read*, *Update*, *Delete*.

```java
public interface ProductoDao {
    Optional<Producto> buscarPorId(int id);
    List<Producto> listar();
    List<Producto> listarPorCategoria(String categoria);
    void insertar(Producto p);
    boolean actualizar(Producto p);
    boolean borrar(int id);
}
```

`buscarPorId` devuelve un **`Optional`** (UT9): así queda claro que el producto puede no existir, sin devolver `null`.

## La implementación con JDBC

```java-run
import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE producto (id INT PRIMARY KEY, nombre VARCHAR(40), precio DECIMAL(8,2), stock INT)");
            }

            ProductoDao dao = new ProductoDaoJdbc(con);        // el resto del programa solo ve la interfaz
            dao.insertar(new Producto(1, "Teclado", 30, 12));
            dao.insertar(new Producto(2, "Ratón", 15.5, 40));
            dao.actualizar(new Producto(2, "Ratón inalámbrico", 19.9, 40));

            System.out.println(dao.listar());
            System.out.println(dao.buscarPorId(2).map(Producto::nombre).orElse("no existe"));
            System.out.println(dao.buscarPorId(7).map(Producto::nombre).orElse("no existe"));
        }
    }
}

record Producto(int id, String nombre, double precio, int stock) { }

interface ProductoDao {
    Optional<Producto> buscarPorId(int id);
    List<Producto> listar();
    void insertar(Producto p);
    boolean actualizar(Producto p);
}

class ProductoDaoJdbc implements ProductoDao {
    private final Connection con;

    ProductoDaoJdbc(Connection con) {
        this.con = con;
    }

    // Convierte la fila actual del ResultSet en un objeto
    private Producto aProducto(ResultSet rs) throws SQLException {
        return new Producto(rs.getInt("id"), rs.getString("nombre"), rs.getDouble("precio"), rs.getInt("stock"));
    }

    @Override
    public Optional<Producto> buscarPorId(int id) {
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM producto WHERE id = ?")) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? Optional.of(aProducto(rs)) : Optional.empty();
            }
        } catch (SQLException e) {
            throw new RuntimeException("Error al buscar el producto " + id, e);
        }
    }

    @Override
    public List<Producto> listar() {
        List<Producto> lista = new ArrayList<>();
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT * FROM producto ORDER BY id")) {
            while (rs.next()) lista.add(aProducto(rs));
            return lista;
        } catch (SQLException e) {
            throw new RuntimeException("Error al listar los productos", e);
        }
    }

    @Override
    public void insertar(Producto p) {
        try (PreparedStatement ps = con.prepareStatement("INSERT INTO producto VALUES (?, ?, ?, ?)")) {
            ps.setInt(1, p.id());
            ps.setString(2, p.nombre());
            ps.setDouble(3, p.precio());
            ps.setInt(4, p.stock());
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Error al insertar " + p, e);
        }
    }

    @Override
    public boolean actualizar(Producto p) {
        try (PreparedStatement ps = con.prepareStatement("UPDATE producto SET nombre = ?, precio = ?, stock = ? WHERE id = ?")) {
            ps.setString(1, p.nombre());
            ps.setDouble(2, p.precio());
            ps.setInt(3, p.stock());
            ps.setInt(4, p.id());
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            throw new RuntimeException("Error al actualizar " + p, e);
        }
    }
}
```

Fíjate en dos decisiones de diseño:

- El método privado **`aProducto`** convierte una fila en objeto: la correspondencia entre columnas y atributos está en un solo sitio.
- Las `SQLException` se **envuelven** en una excepción unchecked con un mensaje claro (encadenando la original como causa, UT8). Así quien usa el DAO no está obligado a saber nada de SQL. Otra opción habitual es crear una excepción propia, `DatosException`.

## Las ventajas

- **Un solo sitio para el SQL** de cada entidad: si cambia la tabla, se cambia el DAO y nada más.
- **La lógica no depende de la base de datos**: un servicio que calcula un descuento recibe un `ProductoDao` y no sabe si detrás hay MySQL, H2 o una lista en memoria.
- **Se puede probar sin base de datos**: en las pruebas unitarias (UT3 de Entornos) se le pasa al servicio una implementación en memoria del DAO.
- **Se puede cambiar de tecnología**: el DAO con JDBC se puede sustituir por otro con JPA (la próxima unidad) sin tocar el resto del programa.

```java
class ProductoDaoMemoria implements ProductoDao {
    private final Map<Integer, Producto> datos = new TreeMap<>();

    public Optional<Producto> buscarPorId(int id) { return Optional.ofNullable(datos.get(id)); }
    public List<Producto> listar() { return new ArrayList<>(datos.values()); }
    public void insertar(Producto p) { datos.put(p.id(), p); }
    public boolean actualizar(Producto p) { return datos.replace(p.id(), p) != null; }
}
```

## El servicio

Por encima del DAO, una clase de **servicio** contiene las reglas de negocio y usa uno o varios DAO. Es lo que llamaría la interfaz de usuario:

```java
class TiendaServicio {
    private final ProductoDao productos;

    TiendaServicio(ProductoDao productos) {        // recibe la interfaz, no la implementación
        this.productos = productos;
    }

    boolean reponer(int id, int unidades) {
        return productos.buscarPorId(id)
                .map(p -> productos.actualizar(new Producto(p.id(), p.nombre(), p.precio(), p.stock() + unidades)))
                .orElse(false);
    }
}
```

Recibir el DAO en el constructor en lugar de crearlo dentro se llama **inyección de dependencias**, y es la base de frameworks como Spring, que usarás en segundo.

> **Ojo:** Un DAO no debería contener reglas de negocio («no se puede vender si el cliente debe dinero»): solo guardar y recuperar datos. Las reglas van en el servicio. Si mezclas las dos cosas, pierdes la mitad de las ventajas del patrón.

> **Moka:** El resto del programa debería poder vivir sin saber que existe SQL. Si en una clase de la interfaz de usuario ves un `ResultSet`, falta un DAO.
