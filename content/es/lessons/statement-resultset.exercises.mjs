import { java } from '../../_helpers.mjs';
import { CREAR_TIENDA } from '../../_tienda.mjs';

const fin = '\n' + CREAR_TIENDA + '}\n';

export default [
  {
    id: 'resultset-1',
    type: 'code',
    title: 'El catálogo',
    prompt:
      'Consulta la tabla `producto` de la tienda y muestra todos los productos **ordenados por nombre**, con su precio con dos decimales, con el formato `nombre: precio €`.\n\nLa salida es:\n\n```text\nCable HDMI: 7,25 €\nMonitor: 189,99 €\nPortátil: 899,00 €\nRatón: 15,50 €\nTeclado: 30,00 €\nWebcam: 45,00 €\n```',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

            // Consulta los productos ordenados por nombre

        }
    }
` + fin,
    hint: '`try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT nombre, precio FROM producto ORDER BY nombre")) { while (rs.next()) { ... } }`',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT nombre, precio FROM producto ORDER BY nombre")) {
                while (rs.next()) {
                    System.out.printf("%s: %.2f €%n", rs.getString("nombre"), rs.getDouble("precio"));
                }
            }
        }
    }
` + fin,
    require: [
      { pattern: '\\.\\s*executeQuery\\s*\\(', message: 'Ejecuta la consulta con `executeQuery`.' },
      { pattern: 'ORDER\\s+BY', message: 'Ordena en SQL, con `ORDER BY`.' },
    ],
    tests: [{ name: 'Catálogo ordenado', expected: 'Cable HDMI: 7,25 €\nMonitor: 189,99 €\nPortátil: 899,00 €\nRatón: 15,50 €\nTeclado: 30,00 €\nWebcam: 45,00 €\n' }],
  },
  {
    id: 'resultset-2',
    type: 'code',
    title: 'Que calcule la base de datos',
    prompt:
      'Con **una sola consulta** que use funciones de agregado (`COUNT`, `SUM`, `AVG`), muestra cuántos productos hay, el valor total del almacén (precio × stock) y el precio medio.\n\nLa salida es:\n\n```text\nProductos: 6\nValor del almacén: 4.986,95 €\nPrecio medio: 197,79 €\n```\n\n(El separador de miles lo pone `%,.2f`.)',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

        }
    }
` + fin,
    hint: '`SELECT COUNT(*), SUM(precio * stock), AVG(precio) FROM producto` y, tras `rs.next()`, lee las columnas por posición: `rs.getInt(1)`, `rs.getDouble(2)`, `rs.getDouble(3)`.',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(precio * stock), AVG(precio) FROM producto")) {
                rs.next();
                System.out.println("Productos: " + rs.getInt(1));
                System.out.printf("Valor del almacén: %,.2f €%n", rs.getDouble(2));
                System.out.printf("Precio medio: %,.2f €%n", rs.getDouble(3));
            }
        }
    }
` + fin,
    require: [{ pattern: 'SUM\\s*\\(', message: 'Calcula el valor total en SQL, con `SUM`.' }],
    forbid: [{ pattern: 'while\\s*\\(\\s*rs\\s*\\.\\s*next', message: 'No recorras las filas: que la base de datos haga el cálculo en una sola fila de resultado.' }],
    tests: [{ name: 'Resumen', expected: 'Productos: 6\nValor del almacén: 4.986,95 €\nPrecio medio: 197,79 €\n' }],
  },
  {
    id: 'resultset-3',
    type: 'code',
    title: 'Pedidos con JOIN',
    prompt:
      'Muestra cada pedido con el **nombre del cliente**, el **nombre del producto**, las unidades y el importe (unidades × precio), ordenados por cliente y, a igualdad, por producto. Usa una consulta con `JOIN` y alias para las dos columnas `nombre`.\n\nLa salida es:\n\n```text\nAda · Monitor · 1 · 189,99 €\nAda · Teclado · 2 · 60,00 €\nAlan · Ratón · 3 · 46,50 €\nGrace · Portátil · 1 · 899,00 €\nGrace · Ratón · 1 · 15,50 €\n```',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

        }
    }
` + fin,
    hint: '`SELECT c.nombre AS cliente, p.nombre AS producto, pe.unidades, pe.unidades * p.precio AS importe FROM pedido pe JOIN cliente c ON c.id = pe.cliente_id JOIN producto p ON p.id = pe.producto_id ORDER BY cliente, producto`',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

            String sql = """
                    SELECT c.nombre AS cliente, p.nombre AS producto, pe.unidades, pe.unidades * p.precio AS importe
                    FROM pedido pe
                    JOIN cliente c ON c.id = pe.cliente_id
                    JOIN producto p ON p.id = pe.producto_id
                    ORDER BY cliente, producto
                    """;
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
                while (rs.next()) {
                    System.out.printf("%s · %s · %d · %.2f €%n", rs.getString("cliente"), rs.getString("producto"),
                            rs.getInt("unidades"), rs.getDouble("importe"));
                }
            }
        }
    }
` + fin,
    require: [{ pattern: '\\bJOIN\\b', message: 'Combina las tablas con `JOIN`.' }],
    tests: [{ name: 'Pedidos', expected: 'Ada · Monitor · 1 · 189,99 €\nAda · Teclado · 2 · 60,00 €\nAlan · Ratón · 3 · 46,50 €\nGrace · Portátil · 1 · 899,00 €\nGrace · Ratón · 1 · 15,50 €\n' }],
  },
  {
    id: 'resultset-4',
    type: 'code',
    title: 'De filas a objetos',
    prompt:
      'Completa el método `listarProductos(Connection con)`: debe consultar todos los productos y devolver una `List<Producto>` (un record) con un objeto por fila, en orden de `id`. El `main` (ya escrito) usa la lista sin saber nada de SQL: muestra los productos **sin stock** y el más caro.\n\nLa salida es:\n\n```text\nSin stock: [Cable HDMI]\nEl más caro: Portátil\n```',
    starter:
      java`
import java.sql.*;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            List<Producto> productos = listarProductos(con);

            System.out.println("Sin stock: " + productos.stream().filter(p -> p.stock() == 0).map(Producto::nombre).toList());
            System.out.println("El más caro: " + productos.stream().max(Comparator.comparingDouble(Producto::precio)).get().nombre());
        }
    }

    static List<Producto> listarProductos(Connection con) throws SQLException {
        List<Producto> lista = new ArrayList<>();
        // Completa
        return lista;
    }
` + fin + java`
record Producto(int id, String nombre, double precio, int stock) { }
`,
    hint: 'Recorre `SELECT id, nombre, precio, stock FROM producto ORDER BY id` y, en cada fila, `lista.add(new Producto(rs.getInt("id"), rs.getString("nombre"), rs.getDouble("precio"), rs.getInt("stock")));`',
    solution:
      java`
import java.sql.*;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            List<Producto> productos = listarProductos(con);

            System.out.println("Sin stock: " + productos.stream().filter(p -> p.stock() == 0).map(Producto::nombre).toList());
            System.out.println("El más caro: " + productos.stream().max(Comparator.comparingDouble(Producto::precio)).get().nombre());
        }
    }

    static List<Producto> listarProductos(Connection con) throws SQLException {
        List<Producto> lista = new ArrayList<>();
        try (Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT id, nombre, precio, stock FROM producto ORDER BY id")) {
            while (rs.next()) {
                lista.add(new Producto(rs.getInt("id"), rs.getString("nombre"), rs.getDouble("precio"), rs.getInt("stock")));
            }
        }
        return lista;
    }
` + fin + java`
record Producto(int id, String nombre, double precio, int stock) { }
`,
    require: [{ pattern: 'new\\s+Producto\\s*\\(', message: 'Crea un objeto `Producto` por cada fila.' }],
    tests: [{ name: 'Lista de objetos', expected: 'Sin stock: [Cable HDMI]\nEl más caro: Portátil\n' }],
  },
  {
    id: 'resultset-5',
    type: 'quiz',
    title: 'El cursor',
    prompt: '¿Dónde está situado un `ResultSet` recién obtenido con `executeQuery`?',
    options: ['En la primera fila', 'Antes de la primera fila: hay que llamar a `next()`', 'En la última fila', 'Fuera de la tabla, y no se puede mover'],
    answer: 1,
    explanation: 'Por eso el bucle típico es `while (rs.next()) { ... }`.',
  },
  {
    id: 'resultset-6',
    type: 'quiz',
    title: 'Qué método usar',
    prompt: '¿Qué método de `Statement` se usa para ejecutar un `UPDATE`?',
    options: ['`executeQuery`', '`executeUpdate`, que devuelve cuántas filas ha modificado', '`next`', '`getUpdate`'],
    answer: 1,
    explanation: '`executeQuery` es solo para `SELECT`, porque devuelve un `ResultSet`.',
  },
];
