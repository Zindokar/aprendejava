Con la conexión abierta, lo más habitual es **consultar**: pedir a la base de datos unas filas y recorrerlas desde Java. Para eso se usan dos interfaces: **`Statement`**, que envía la sentencia SQL, y **`ResultSet`**, que contiene las filas del resultado.

## Statement

Un `Statement` se crea a partir de la conexión y tiene tres métodos para ejecutar SQL:

| Método | Para | Devuelve |
| --- | --- | --- |
| `executeQuery(sql)` | `SELECT` | Un `ResultSet` con las filas |
| `executeUpdate(sql)` | `INSERT`, `UPDATE`, `DELETE` (y `CREATE`, `DROP`…) | Un `int`: cuántas filas se han modificado |
| `execute(sql)` | Cualquier sentencia | `true` si el resultado es un `ResultSet` |

## Recorrer un ResultSet

Un **`ResultSet`** funciona como un **cursor**: empieza situado **antes** de la primera fila, y cada llamada a **`next()`** avanza a la siguiente y devuelve `true`, o `false` cuando ya no quedan. En cada fila se leen las columnas con los métodos `getXxx`:

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT id, nombre, precio, stock FROM producto ORDER BY precio DESC")) {
                while (rs.next()) {
                    int id = rs.getInt("id");
                    String nombre = rs.getString("nombre");
                    double precio = rs.getDouble("precio");
                    int stock = rs.getInt("stock");
                    System.out.printf("%d %-12s %8.2f € (%d en stock)%n", id, nombre, precio, stock);
                }
            }
        }
    }

    static void crearTienda(Connection con) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.execute("CREATE TABLE producto (id INT PRIMARY KEY, nombre VARCHAR(40), categoria VARCHAR(20), precio DECIMAL(8,2), stock INT)");
            st.execute("INSERT INTO producto VALUES (1, 'Teclado', 'periféricos', 30.00, 12), (2, 'Ratón', 'periféricos', 15.50, 40), "
                    + "(3, 'Monitor', 'pantallas', 189.99, 5), (4, 'Portátil', 'ordenadores', 899.00, 3), "
                    + "(5, 'Cable HDMI', 'accesorios', 7.25, 0), (6, 'Webcam', 'periféricos', 45.00, 8)");
        }
    }
}
```

El bucle `while (rs.next())` es el patrón básico de JDBC, igual que `while ((linea = in.readLine()) != null)` lo era de los ficheros.

## Leer las columnas

| Tipo SQL | Método | Tipo Java |
| --- | --- | --- |
| `INT`, `INTEGER` | `getInt` | `int` |
| `BIGINT` | `getLong` | `long` |
| `DECIMAL`, `NUMERIC` | `getDouble` o `getBigDecimal` | `double` o `BigDecimal` |
| `VARCHAR`, `CHAR`, `TEXT` | `getString` | `String` |
| `BOOLEAN` | `getBoolean` | `boolean` |
| `DATE` | `getDate` o `getObject(col, LocalDate.class)` | `java.sql.Date` o `LocalDate` |
| `TIMESTAMP` | `getTimestamp` o `getObject(col, LocalDateTime.class)` | `LocalDateTime` |

Las columnas se pueden indicar por **nombre** (`rs.getString("nombre")`, más claro) o por **posición**, empezando en **1** (`rs.getString(2)`), que es lo que se usa con columnas calculadas como `COUNT(*)`.

Para importes de dinero, en una aplicación real se usa `BigDecimal` en lugar de `double`, para evitar los errores de redondeo de los decimales (lo viste en la UT4).

### Valores nulos

Si una columna es `NULL`, `getString` devuelve `null`, pero `getInt` y `getDouble` devuelven **`0`**. Para distinguir un 0 de verdad de un valor nulo, se pregunta después con `rs.wasNull()`.

## Consultas con cálculos

El trabajo pesado (filtrar, ordenar, agrupar, sumar) conviene hacerlo **en SQL**, que es para lo que está pensado el gestor, y no trayendo todas las filas a Java para calcular allí:

```java
// Mal: traer todo y sumar en Java
ResultSet rs = st.executeQuery("SELECT precio, stock FROM producto");
double total = 0;
while (rs.next()) total += rs.getDouble(1) * rs.getInt(2);

// Bien: que lo calcule la base de datos
ResultSet rs = st.executeQuery("SELECT SUM(precio * stock) FROM producto");
rs.next();
double total = rs.getDouble(1);
```

Con una tabla de diez filas da igual; con diez millones, la diferencia es enorme.

## Consultas con JOIN

Las consultas pueden combinar tablas, exactamente igual que en el módulo de Bases de Datos. Desde Java solo cambia el texto del SQL:

```java
String sql = """
        SELECT c.nombre, p.nombre AS producto, pe.unidades
        FROM pedido pe
        JOIN cliente c ON c.id = pe.cliente_id
        JOIN producto p ON p.id = pe.producto_id
        ORDER BY c.nombre
        """;
```

Cuando dos columnas se llaman igual en tablas distintas (`c.nombre` y `p.nombre`), se les da un **alias** con `AS` para leerlas por nombre sin ambigüedad.

## Convertir filas en objetos

En un programa orientado a objetos, cada fila suele convertirse en un **objeto** (un record es perfecto para eso), y el resto del programa trabaja con la lista de objetos, sin saber nada de SQL:

```java
record Producto(int id, String nombre, double precio, int stock) { }

List<Producto> productos = new ArrayList<>();
while (rs.next()) {
    productos.add(new Producto(rs.getInt("id"), rs.getString("nombre"),
                               rs.getDouble("precio"), rs.getInt("stock")));
}
```

Es el primer paso hacia el patrón DAO de la última lección de la unidad.

> **Ojo:** No olvides llamar a `next()` antes de leer la primera fila: el cursor empieza **antes** de ella. Si llamas a `getInt` sin `next()`, se lanza una `SQLException`.

> **Moka:** Deja que la base de datos haga lo que mejor sabe hacer: filtrar, ordenar y resumir. A Java tráele solo las filas que de verdad necesitas.
