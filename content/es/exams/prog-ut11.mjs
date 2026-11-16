import { java } from '../../_helpers.mjs';
import { CREAR_TIENDA } from '../../_tienda.mjs';

const fin = '\n' + CREAR_TIENDA + '}\n';

const INFORME_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        double minimo = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            informe(con, minimo);
        }
    }
`;

const VENTAS_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            int n = 1;
            while (teclado.hasNextLine()) {
                String linea = teclado.nextLine().trim();
                if (linea.isEmpty()) continue;
                String[] p = linea.split(" ");
                int cliente = Integer.parseInt(p[0]);
                int[][] lineas = new int[(p.length - 1) / 2][2];
                for (int i = 0; i < lineas.length; i++) {
                    lineas[i][0] = Integer.parseInt(p[1 + 2 * i]);
                    lineas[i][1] = Integer.parseInt(p[2 + 2 * i]);
                }
                boolean ok = vender(con, cliente, lineas);
                System.out.println("Venta " + n++ + ": " + (ok ? "aceptada (" + lineas.length + " líneas)" : "rechazada"));
            }
            try (Statement st = con.createStatement()) {
                try (ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM pedido")) {
                    rs.next();
                    System.out.println("Pedidos: " + rs.getInt(1));
                }
                try (ResultSet rs = st.executeQuery("SELECT id, stock FROM producto WHERE id <= 4 ORDER BY id")) {
                    StringBuilder sb = new StringBuilder("Stock:");
                    while (rs.next()) sb.append(' ').append(rs.getInt(1)).append('=').append(rs.getInt(2));
                    System.out.println(sb);
                }
            }
        }
    }
`;

export default {
  title: 'Examen UT11 · Bases de datos relacionales con JDBC',
  intro:
    'Diez preguntas de test (6 puntos) y dos problemas de programación (4 puntos). Se aprueba con un **5**. En los problemas, la salida debe coincidir exactamente con la pedida; se comprueban con varias entradas ocultas. Los dos usan la base de datos de la tienda (`producto`, `cliente`, `pedido`), que crea el método `crearTienda`.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: '¿En qué paquete están las interfaces de JDBC como `Connection`, `Statement` y `ResultSet`?',
      options: ['`java.io`', '`java.sql`', '`java.db`', '`javax.jdbc`'],
      answer: 1,
      explanation: 'Los drivers de cada gestor implementan esas interfaces.',
    },
    {
      id: 'q2',
      prompt: '¿Qué clase se usa normalmente para abrir una conexión a partir de una URL JDBC?',
      options: ['`Connection`', '`DriverManager`', '`ResultSet`', '`SQLConnector`'],
      answer: 1,
      explanation: '`DriverManager.getConnection(url, usuario, clave)` busca el driver que entiende la URL.',
    },
    {
      id: 'q3',
      prompt: '¿Qué hace `rs.next()` en un `ResultSet`?',
      options: [
        'Devuelve el número de filas',
        'Avanza a la siguiente fila y devuelve `true`, o `false` si no hay más',
        'Ejecuta la siguiente consulta',
        'Cierra el `ResultSet`',
      ],
      answer: 1,
      explanation: 'El cursor empieza antes de la primera fila, por eso hay que llamarlo antes de leer.',
    },
    {
      id: 'q4',
      prompt: '¿Qué método de `Statement` o `PreparedStatement` se usa con un `DELETE`?',
      options: ['`executeQuery`', '`executeUpdate`', '`executeDelete`', '`next`'],
      answer: 1,
      explanation: 'Devuelve el número de filas borradas.',
    },
    {
      id: 'q5',
      prompt: 'Un programa construye el SQL así: `"SELECT * FROM usuario WHERE login = \'" + login + "\'"`. ¿Qué problema tiene?',
      options: [
        'Ninguno',
        'Es vulnerable a la inyección SQL: el texto del usuario puede alterar la consulta',
        'Es más lento, pero seguro',
        'No compila',
      ],
      answer: 1,
      explanation: 'La solución es un `PreparedStatement` con marcadores `?`.',
    },
    {
      id: 'q6',
      prompt: 'En `con.prepareStatement("SELECT * FROM producto WHERE categoria = ? AND precio < ?")`, ¿cómo se asigna el precio?',
      options: ['`ps.setDouble(0, precio)`', '`ps.setDouble(1, precio)`', '`ps.setDouble(2, precio)`', '`ps.setDouble("precio", precio)`'],
      answer: 2,
      explanation: 'Los marcadores se numeran desde 1: la categoría es el 1 y el precio, el 2.',
    },
    {
      id: 'q7',
      prompt: '¿Cómo se obtiene el identificador que la base de datos ha asignado a una fila recién insertada con clave `AUTO_INCREMENT`?',
      options: [
        'Con `SELECT MAX(id)`',
        'Preparando la sentencia con `Statement.RETURN_GENERATED_KEYS` y leyendo `getGeneratedKeys()`',
        'Con el valor que devuelve `executeUpdate()`',
        'No se puede saber',
      ],
      answer: 1,
      explanation: '`SELECT MAX(id)` puede devolver el id de otra inserción simultánea.',
    },
    {
      id: 'q8',
      prompt: '¿Qué ocurre con los cambios de una transacción si se llama a `rollback()`?',
      options: ['Se confirman', 'Se deshacen todos los realizados desde el inicio de la transacción', 'Se deshace solo el último', 'Se guardan en un fichero'],
      answer: 1,
      explanation: 'Es lo que garantiza la atomicidad: todo o nada.',
    },
    {
      id: 'q9',
      prompt: '¿Qué hay que hacer para que varias sentencias formen una sola transacción?',
      options: [
        'Nada: siempre lo son',
        'Desactivar el autocommit con `setAutoCommit(false)` y terminar con `commit()` o `rollback()`',
        'Ejecutarlas con `executeBatch()`',
        'Abrir una conexión por sentencia',
      ],
      answer: 1,
      explanation: 'Con el autocommit activado, cada sentencia se confirma por separado.',
    },
    {
      id: 'q10',
      prompt: 'En el patrón DAO, ¿dónde debe estar el código SQL de los productos?',
      options: [
        'Repartido por las clases que lo necesiten',
        'En la interfaz de usuario',
        'Solo en la implementación del DAO de productos',
        'En la clase `Producto`',
      ],
      answer: 2,
      explanation: 'El resto del programa trabaja con objetos y con la interfaz del DAO.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut11-p1',
      type: 'code',
      title: 'Informe por categorías',
      prompt:
        'Completa el método `informe`: lee el precio mínimo que recibe y muestra, para cada **categoría**, cuántos productos tiene con precio **mayor o igual** que ese mínimo y el **valor de su stock** (suma de precio × stock), ordenadas alfabéticamente. Las categorías sin ningún producto que cumpla la condición no aparecen. Si no aparece ninguna, muestra `Sin resultados`.\n\nUsa **una sola consulta** con `GROUP BY` y un **`PreparedStatement`** para el mínimo.\n\nPara la entrada `20`:\n\n```text\nordenadores: 1 productos, 2697,00 €\npantallas: 1 productos, 949,95 €\nperiféricos: 2 productos, 720,00 €\n```',
      starter:
        INFORME_MAIN +
        java`
    static void informe(Connection con, double minimo) throws SQLException {
        // Completa
    }
` + fin,
      hint: '`SELECT categoria, COUNT(*), SUM(precio * stock) FROM producto WHERE precio >= ? GROUP BY categoria ORDER BY categoria`',
      solution:
        INFORME_MAIN +
        java`
    static void informe(Connection con, double minimo) throws SQLException {
        String sql = "SELECT categoria, COUNT(*), SUM(precio * stock) FROM producto WHERE precio >= ? GROUP BY categoria ORDER BY categoria";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setDouble(1, minimo);
            int filas = 0;
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    System.out.printf("%s: %d productos, %.2f €%n", rs.getString(1), rs.getInt(2), rs.getDouble(3));
                    filas++;
                }
            }
            if (filas == 0) {
                System.out.println("Sin resultados");
            }
        }
    }
` + fin,
      require: [
        { pattern: 'GROUP\\s+BY', message: 'Agrupa en SQL con `GROUP BY`.' },
        { pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Usa un `PreparedStatement` para el precio mínimo.' },
      ],
      forbid: [{ pattern: '"\\s*\\+\\s*minimo\\b', message: 'No concatenes el mínimo en el SQL.' }],
      tests: [
        { name: 'Mínimo 20', stdin: '20\n', expected: 'ordenadores: 1 productos, 2697,00 €\npantallas: 1 productos, 949,95 €\nperiféricos: 2 productos, 720,00 €\n' },
        { name: 'Todos', stdin: '0\n', expected: 'accesorios: 1 productos, 0,00 €\nordenadores: 1 productos, 2697,00 €\npantallas: 1 productos, 949,95 €\nperiféricos: 3 productos, 1340,00 €\n' },
        { name: 'Ninguno', stdin: '1000\n', expected: 'Sin resultados\n' },
      ],
    },
    {
      id: 'exam-prog-ut11-p2',
      type: 'code',
      title: 'Ventas de todo o nada',
      prompt:
        'Completa el método `vender`, que registra una venta de varios productos para un cliente en una **transacción**. Para cada línea (producto y unidades):\n\n1. Resta el stock con `UPDATE producto SET stock = stock - ? WHERE id = ? AND stock >= ?`. Si no modifica ninguna fila (no hay stock suficiente), la venta entera se **rechaza**.\n2. Inserta un pedido en la tabla `pedido` (`cliente_id`, `producto_id`, `unidades`). Si el cliente no existe, la clave ajena lanzará una `SQLException`, y la venta también se rechaza.\n\nSi se rechaza, **nada** de la venta debe quedar en la base de datos: devuelve `false`. Si todo va bien, confirma y devuelve `true`. Deja el autocommit activado al terminar.\n\nCada línea de la entrada es una venta: el cliente y después pares de producto y unidades. La tienda empieza con 5 pedidos.\n\nPara la entrada:\n\n```text\n1 1 2 2 5\n2 3 1 4 9\n9 1 1\n```\n\nLa salida es:\n\n```text\nVenta 1: aceptada (2 líneas)\nVenta 2: rechazada\nVenta 3: rechazada\nPedidos: 7\nStock: 1=10 2=35 3=5 4=3\n```',
      starter:
        VENTAS_MAIN +
        java`
    // Cada elemento de lineas es { idProducto, unidades }
    static boolean vender(Connection con, int cliente, int[][] lineas) throws SQLException {
        // Completa
        return false;
    }
` + fin,
      hint: 'Prepara las dos sentencias dentro del `try`. En el bucle, si el `UPDATE` devuelve 0, `rollback` y `return false`. Captura la `SQLException` para hacer `rollback` y devolver `false`. Activa de nuevo el autocommit en el `finally`.',
      solution:
        VENTAS_MAIN +
        java`
    static boolean vender(Connection con, int cliente, int[][] lineas) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement stock = con.prepareStatement("UPDATE producto SET stock = stock - ? WHERE id = ? AND stock >= ?");
             PreparedStatement pedido = con.prepareStatement("INSERT INTO pedido (cliente_id, producto_id, unidades) VALUES (?, ?, ?)")) {
            for (int[] l : lineas) {
                stock.setInt(1, l[1]);
                stock.setInt(2, l[0]);
                stock.setInt(3, l[1]);
                if (stock.executeUpdate() == 0) {
                    con.rollback();
                    return false;
                }
                pedido.setInt(1, cliente);
                pedido.setInt(2, l[0]);
                pedido.setInt(3, l[1]);
                pedido.executeUpdate();
            }
            con.commit();
            return true;
        } catch (SQLException e) {
            con.rollback();
            return false;
        } finally {
            con.setAutoCommit(true);
        }
    }
` + fin,
      require: [
        { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Agrupa la venta en una transacción.' },
        { pattern: '\\.\\s*rollback\\s*\\(', message: 'Deshaz la venta con `rollback()` si algo falla.' },
      ],
      tests: [
        { name: 'Aceptada, sin stock y cliente inexistente', stdin: '1 1 2 2 5\n2 3 1 4 9\n9 1 1\n', expected: 'Venta 1: aceptada (2 líneas)\nVenta 2: rechazada\nVenta 3: rechazada\nPedidos: 7\nStock: 1=10 2=35 3=5 4=3\n' },
        { name: 'Dos aceptadas', stdin: '4 4 3\n3 3 5 1 12\n', expected: 'Venta 1: aceptada (1 líneas)\nVenta 2: aceptada (2 líneas)\nPedidos: 8\nStock: 1=0 2=40 3=0 4=0\n' },
      ],
    },
  ],
};
