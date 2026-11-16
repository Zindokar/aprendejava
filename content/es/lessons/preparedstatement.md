Casi todas las consultas de una aplicación dependen de datos que llegan de fuera: lo que el usuario escribe en un buscador, el usuario y la contraseña de un formulario, el identificador de un producto. La tentación es construir el SQL **concatenando** esos datos. Es el origen de una de las vulnerabilidades más graves y frecuentes de la historia del software: la **inyección SQL**. La solución es **`PreparedStatement`**.

## El problema: concatenar

Un programa de acceso comprueba el usuario y la contraseña así:

```java
String sql = "SELECT COUNT(*) FROM usuario WHERE login = '" + login + "' AND clave = '" + clave + "'";
```

Con datos normales funciona: `login = ada`, `clave = 1234` genera

```sql
SELECT COUNT(*) FROM usuario WHERE login = 'ada' AND clave = '1234'
```

Pero ¿qué pasa si alguien escribe como contraseña `' OR '1'='1`?

```sql
SELECT COUNT(*) FROM usuario WHERE login = 'ada' AND clave = '' OR '1'='1'
```

La condición `'1'='1'` siempre es cierta: **entra sin conocer la contraseña**. El texto del usuario ha dejado de ser un dato y se ha convertido en **parte del código SQL**. Con otras entradas se podrían leer tablas enteras o incluso borrarlas.

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:acceso")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE usuario (login VARCHAR(20), clave VARCHAR(20))");
                st.execute("INSERT INTO usuario VALUES ('ada', 'clave-secreta')");
            }
            System.out.println("Con la clave correcta: " + accesoInseguro(con, "ada", "clave-secreta"));
            System.out.println("Con una clave falsa: " + accesoInseguro(con, "ada", "1234"));
            System.out.println("Con una inyección: " + accesoInseguro(con, "ada", "' OR '1'='1"));
        }
    }

    // ¡NO HAGAS ESTO! Concatenar datos del usuario en el SQL
    static boolean accesoInseguro(Connection con, String login, String clave) throws SQLException {
        String sql = "SELECT COUNT(*) FROM usuario WHERE login = '" + login + "' AND clave = '" + clave + "'";
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            rs.next();
            return rs.getInt(1) > 0;
        }
    }
}
```

## La solución: PreparedStatement

Un **`PreparedStatement`** separa el **SQL** de los **datos**. La sentencia se escribe con marcadores **`?`** en el lugar de cada dato, y los valores se asignan después con métodos `setXxx`:

```java
String sql = "SELECT COUNT(*) FROM usuario WHERE login = ? AND clave = ?";
try (PreparedStatement ps = con.prepareStatement(sql)) {
    ps.setString(1, login);     // primer ?
    ps.setString(2, clave);     // segundo ?
    try (ResultSet rs = ps.executeQuery()) {
        rs.next();
        return rs.getInt(1) > 0;
    }
}
```

El gestor recibe la sentencia y los datos **por separado**: lo que va en un `?` siempre se trata como un valor, nunca como código. Con `' OR '1'='1` simplemente busca un usuario cuya contraseña sea, literalmente, ese texto extraño, y no lo encuentra.

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:acceso")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE usuario (login VARCHAR(20), clave VARCHAR(20))");
                st.execute("INSERT INTO usuario VALUES ('ada', 'clave-secreta')");
            }
            System.out.println("Con la clave correcta: " + acceso(con, "ada", "clave-secreta"));
            System.out.println("Con una clave falsa: " + acceso(con, "ada", "1234"));
            System.out.println("Con una inyección: " + acceso(con, "ada", "' OR '1'='1"));
        }
    }

    static boolean acceso(Connection con, String login, String clave) throws SQLException {
        String sql = "SELECT COUNT(*) FROM usuario WHERE login = ? AND clave = ?";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, login);
            ps.setString(2, clave);
            try (ResultSet rs = ps.executeQuery()) {
                rs.next();
                return rs.getInt(1) > 0;
            }
        }
    }
}
```

## Los métodos set

Los marcadores se numeran **desde 1**, en el orden en que aparecen en el SQL:

| Método | Para |
| --- | --- |
| `setInt(n, valor)`, `setLong`, `setDouble` | Números |
| `setString(n, texto)` | Textos |
| `setBigDecimal(n, valor)` | Importes exactos |
| `setBoolean(n, valor)` | Booleanos |
| `setObject(n, LocalDate.of(...))` | Fechas y horas |
| `setNull(n, Types.VARCHAR)` | Un valor nulo |

Un `?` sustituye siempre a un **valor**, nunca a un nombre de tabla o columna ni a una palabra de SQL: `ORDER BY ?` o `FROM ?` no funcionan como esperarías. Si tienes que elegir la columna de ordenación según lo que pide el usuario, compara su elección con una **lista cerrada** de columnas permitidas.

Con `LIKE`, el comodín va en el valor, no en el SQL:

```java
PreparedStatement ps = con.prepareStatement("SELECT nombre FROM producto WHERE nombre LIKE ?");
ps.setString(1, "%" + texto + "%");
```

## Más ventajas

Además de la seguridad, `PreparedStatement`:

- **Convierte los tipos** correctamente: no hay que pensar en comillas, en el punto decimal ni en el formato de las fechas.
- Es **más eficiente** si la misma sentencia se ejecuta muchas veces con distintos valores: el gestor la analiza una vez.
- Hace el código **más legible**: el SQL se lee entero, sin concatenaciones.

```java
try (PreparedStatement ps = con.prepareStatement("SELECT nombre FROM producto WHERE categoria = ?")) {
    for (String categoria : List.of("periféricos", "pantallas")) {
        ps.setString(1, categoria);              // misma sentencia, otro valor
        try (ResultSet rs = ps.executeQuery()) {
            while (rs.next()) System.out.println(categoria + ": " + rs.getString(1));
        }
    }
}
```

## La regla

**Nunca concatenes datos en una sentencia SQL.** Ni del usuario, ni de un fichero, ni de otra parte del programa que «ya se ha comprobado». Siempre `PreparedStatement` con `?`. Es una de las primeras cosas que mira cualquier auditoría de seguridad, y los analizadores de código de la UT4 de Entornos la detectan.

> **Ojo:** Validar o «limpiar» la entrada (quitar comillas, por ejemplo) **no** es una protección suficiente: siempre hay formas de saltárselo. La única defensa fiable es separar el código de los datos con `PreparedStatement`.

> **Moka:** En un `?` pon cualquier cosa, que será siempre un dato. En el texto del SQL, nunca pongas nada que venga de fuera.
