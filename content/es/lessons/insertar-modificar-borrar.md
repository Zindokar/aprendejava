Consultar es solo la mitad del trabajo: las aplicaciones también **guardan** datos nuevos, los **modifican** y los **borran**. En JDBC, las tres operaciones se hacen igual: un `PreparedStatement` con la sentencia `INSERT`, `UPDATE` o `DELETE` y el método **`executeUpdate()`**.

## executeUpdate

A diferencia de `executeQuery`, **`executeUpdate()`** no devuelve filas, sino un **`int`**: el **número de filas afectadas**. Es muy útil para comprobar que la operación ha hecho lo que se esperaba.

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE producto (id INT PRIMARY KEY, nombre VARCHAR(40), precio DECIMAL(8,2), stock INT)");
            }

            // INSERT
            try (PreparedStatement ps = con.prepareStatement("INSERT INTO producto VALUES (?, ?, ?, ?)")) {
                ps.setInt(1, 1);
                ps.setString(2, "Teclado");
                ps.setDouble(3, 30);
                ps.setInt(4, 12);
                System.out.println("Insertadas: " + ps.executeUpdate());
            }

            // UPDATE
            try (PreparedStatement ps = con.prepareStatement("UPDATE producto SET precio = precio * ? WHERE id = ?")) {
                ps.setDouble(1, 1.10);
                ps.setInt(2, 1);
                System.out.println("Modificadas: " + ps.executeUpdate());
            }

            // DELETE de un id que no existe
            try (PreparedStatement ps = con.prepareStatement("DELETE FROM producto WHERE id = ?")) {
                ps.setInt(1, 99);
                int borradas = ps.executeUpdate();
                System.out.println(borradas == 0 ? "No existía ese producto" : "Borradas: " + borradas);
            }
        }
    }
}
```

Un `UPDATE` o un `DELETE` sin `WHERE` afectan a **todas** las filas de la tabla. El número que devuelve `executeUpdate` te avisará, pero ya será tarde: revisa siempre el `WHERE`.

## Claves generadas automáticamente

Muchas tablas tienen una clave primaria que asigna la propia base de datos (`AUTO_INCREMENT` en MySQL y H2, `SERIAL` o `IDENTITY` en PostgreSQL). Al insertar, a menudo hace falta saber **qué identificador se ha asignado**, por ejemplo para crear después las líneas de un pedido. Se pide al preparar la sentencia y se lee con `getGeneratedKeys()`:

```java
String sql = "INSERT INTO pedido (cliente_id, producto_id, unidades) VALUES (?, ?, ?)";
try (PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
    ps.setInt(1, clienteId);
    ps.setInt(2, productoId);
    ps.setInt(3, unidades);
    ps.executeUpdate();
    try (ResultSet claves = ps.getGeneratedKeys()) {
        claves.next();
        int nuevoId = claves.getInt(1);
        System.out.println("Pedido creado con id " + nuevoId);
    }
}
```

## Errores de integridad

La base de datos protege sus **restricciones**: claves primarias únicas, claves ajenas que deben existir, columnas `NOT NULL`, `CHECK`… Si una operación las incumple, `executeUpdate` lanza una **`SQLException`** (en concreto, una subclase como `SQLIntegrityConstraintViolationException`), y la operación no se hace.

```java
try {
    ps.executeUpdate();
} catch (SQLIntegrityConstraintViolationException e) {
    System.out.println("Ya existe un producto con ese código");
}
```

Es mejor dejar que la base de datos haga cumplir las reglas (y capturar el error) que comprobarlo antes con una consulta: entre la comprobación y la inserción, otro usuario podría haber insertado el mismo dato.

## Muchas operaciones: lotes

Para insertar o modificar muchas filas, en lugar de ejecutar las sentencias de una en una se pueden agrupar en un **lote** (*batch*), que se envía de una vez:

```java
try (PreparedStatement ps = con.prepareStatement("INSERT INTO producto VALUES (?, ?, ?, ?)")) {
    for (Producto p : nuevos) {
        ps.setInt(1, p.id());
        ps.setString(2, p.nombre());
        ps.setDouble(3, p.precio());
        ps.setInt(4, p.stock());
        ps.addBatch();                       // se acumula
    }
    int[] resultados = ps.executeBatch();    // se envían todas juntas
}
```

Con miles de filas, la diferencia de tiempo es enorme, porque se reduce el número de viajes a la base de datos.

## Resumen

| Operación | SQL | Método | Devuelve |
| --- | --- | --- | --- |
| Consultar | `SELECT` | `executeQuery()` | `ResultSet` |
| Insertar | `INSERT` | `executeUpdate()` | Filas insertadas |
| Modificar | `UPDATE` | `executeUpdate()` | Filas modificadas |
| Borrar | `DELETE` | `executeUpdate()` | Filas borradas |
| Muchas a la vez | Cualquiera de las anteriores | `addBatch()` + `executeBatch()` | Un `int[]` |

> **Ojo:** Por defecto, en JDBC cada `executeUpdate` se **confirma inmediatamente** (*autocommit*): en cuanto termina, el cambio es definitivo. Si una operación está formada por varios pasos que deben hacerse todos o ninguno, necesitas una **transacción**, que es el tema de la próxima lección.

> **Moka:** Antes de ejecutar un `UPDATE` o un `DELETE`, léelo en voz alta con su `WHERE`. Si no tiene `WHERE`, pregúntate dos veces si de verdad quieres cambiar todas las filas.
