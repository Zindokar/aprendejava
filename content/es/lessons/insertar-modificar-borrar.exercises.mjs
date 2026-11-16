import { java } from '../../_helpers.mjs';
import { CREAR_TIENDA } from '../../_tienda.mjs';

const fin = '\n' + CREAR_TIENDA + '}\n';

const LISTAR = java`
    static void listar(Connection con) throws SQLException {
        try (Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT id, nombre, precio, stock FROM producto ORDER BY id")) {
            while (rs.next()) {
                System.out.printf("%d %s %.2f %d%n", rs.getInt(1), rs.getString(2), rs.getDouble(3), rs.getInt(4));
            }
        }
    }
`;

export default [
  {
    id: 'modificar-1',
    type: 'code',
    title: 'Dar de alta un producto',
    prompt:
      'Completa el método `insertar`, que da de alta un producto con un `INSERT` y un `PreparedStatement`, y devuelve el número de filas insertadas. El `main` lee el producto (id, precio, stock y nombre, que puede tener espacios), lo inserta y lista la tabla.\n\nPara la entrada `7 12,5 20 Alfombrilla XL`:\n\n```text\nInsertadas: 1\n...\n7 Alfombrilla XL 12,50 20\n```\n\n(Antes del nuevo aparecen los seis productos de la tienda.)',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        int id = teclado.nextInt();
        double precio = teclado.nextDouble();
        int stock = teclado.nextInt();
        String nombre = teclado.nextLine().trim();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            System.out.println("Insertadas: " + insertar(con, id, nombre, precio, stock));
            listar(con);
        }
    }

    static int insertar(Connection con, int id, String nombre, double precio, int stock) throws SQLException {
        // Completa: la categoría del producto nuevo es "accesorios"
        return 0;
    }
` + LISTAR + fin,
    hint: '`INSERT INTO producto (id, nombre, categoria, precio, stock) VALUES (?, ?, \'accesorios\', ?, ?)` y devuelve `ps.executeUpdate()`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        int id = teclado.nextInt();
        double precio = teclado.nextDouble();
        int stock = teclado.nextInt();
        String nombre = teclado.nextLine().trim();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            System.out.println("Insertadas: " + insertar(con, id, nombre, precio, stock));
            listar(con);
        }
    }

    static int insertar(Connection con, int id, String nombre, double precio, int stock) throws SQLException {
        String sql = "INSERT INTO producto (id, nombre, categoria, precio, stock) VALUES (?, ?, 'accesorios', ?, ?)";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.setString(2, nombre);
            ps.setDouble(3, precio);
            ps.setInt(4, stock);
            return ps.executeUpdate();
        }
    }
` + LISTAR + fin,
    require: [{ pattern: 'INSERT\\s+INTO\\s+producto', message: 'Inserta con `INSERT INTO producto ...`.' }],
    tests: [
      {
        name: 'Alfombrilla',
        stdin: '7 12,5 20 Alfombrilla XL\n',
        expected: 'Insertadas: 1\n1 Teclado 30,00 12\n2 Ratón 15,50 40\n3 Monitor 189,99 5\n4 Portátil 899,00 3\n5 Cable HDMI 7,25 0\n6 Webcam 45,00 8\n7 Alfombrilla XL 12,50 20\n',
      },
    ],
  },
  {
    id: 'modificar-2',
    type: 'code',
    title: 'Subir los precios de una categoría',
    prompt:
      'Completa el método `subirPrecios`, que sube un porcentaje el precio de todos los productos de una categoría con **un solo `UPDATE`**, y devuelve cuántos productos se han modificado. El `main` lee la categoría y el porcentaje y lista la tabla.\n\nPara la entrada `periféricos 10`:\n\n```text\nModificados: 3\n1 Teclado 33,00 12\n2 Ratón 17,05 40\n3 Monitor 189,99 5\n4 Portátil 899,00 3\n5 Cable HDMI 7,25 0\n6 Webcam 49,50 8\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String categoria = teclado.next();
        double porcentaje = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            System.out.println("Modificados: " + subirPrecios(con, categoria, porcentaje));
            listar(con);
        }
    }

    static int subirPrecios(Connection con, String categoria, double porcentaje) throws SQLException {
        // Completa
        return 0;
    }
` + LISTAR + fin,
    hint: '`UPDATE producto SET precio = precio * ? WHERE categoria = ?`, con `ps.setDouble(1, 1 + porcentaje / 100)`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String categoria = teclado.next();
        double porcentaje = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            System.out.println("Modificados: " + subirPrecios(con, categoria, porcentaje));
            listar(con);
        }
    }

    static int subirPrecios(Connection con, String categoria, double porcentaje) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("UPDATE producto SET precio = precio * ? WHERE categoria = ?")) {
            ps.setDouble(1, 1 + porcentaje / 100);
            ps.setString(2, categoria);
            return ps.executeUpdate();
        }
    }
` + LISTAR + fin,
    require: [{ pattern: 'UPDATE\\s+producto\\s+SET', message: 'Modifica con un `UPDATE producto SET ...`.' }],
    forbid: [{ pattern: 'while\\s*\\([^)]*next\\s*\\(\\s*\\)\\s*\\)[\\s\\S]*UPDATE', message: 'Hazlo con un solo `UPDATE`, sin recorrer las filas.' }],
    tests: [
      { name: 'Periféricos +10 %', stdin: 'periféricos 10\n', expected: 'Modificados: 3\n1 Teclado 33,00 12\n2 Ratón 17,05 40\n3 Monitor 189,99 5\n4 Portátil 899,00 3\n5 Cable HDMI 7,25 0\n6 Webcam 49,50 8\n' },
      { name: 'Categoría inexistente', stdin: 'juguetes 50\n', expected: 'Modificados: 0\n1 Teclado 30,00 12\n2 Ratón 15,50 40\n3 Monitor 189,99 5\n4 Portátil 899,00 3\n5 Cable HDMI 7,25 0\n6 Webcam 45,00 8\n' },
    ],
  },
  {
    id: 'modificar-3',
    type: 'code',
    title: 'Un pedido nuevo y su id',
    prompt:
      'Completa `crearPedido`: inserta un pedido (cliente, producto y unidades) y devuelve el **id que le ha asignado la base de datos** (la columna `id` de `pedido` es `AUTO_INCREMENT`). Usa `Statement.RETURN_GENERATED_KEYS` y `getGeneratedKeys()`. Si el cliente o el producto no existen, la base de datos lanzará una excepción por la clave ajena: captúrala en el `main`, que ya lo hace.\n\nLa tienda ya tiene 5 pedidos. Para la entrada `2 4 1 9 1 1` (dos pedidos: cliente 2, producto 4, 1 unidad; y cliente 9, que no existe):\n\n```text\nPedido 6 creado\nNo se pudo crear el pedido\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            while (teclado.hasNextInt()) {
                int cliente = teclado.nextInt(), producto = teclado.nextInt(), unidades = teclado.nextInt();
                try {
                    System.out.println("Pedido " + crearPedido(con, cliente, producto, unidades) + " creado");
                } catch (SQLException e) {
                    System.out.println("No se pudo crear el pedido");
                }
            }
        }
    }

    static int crearPedido(Connection con, int cliente, int producto, int unidades) throws SQLException {
        // Completa
        return 0;
    }
` + fin,
    hint: '`con.prepareStatement("INSERT INTO pedido (cliente_id, producto_id, unidades) VALUES (?, ?, ?)", Statement.RETURN_GENERATED_KEYS)`; tras `executeUpdate()`, `ResultSet claves = ps.getGeneratedKeys(); claves.next(); return claves.getInt(1);`',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            while (teclado.hasNextInt()) {
                int cliente = teclado.nextInt(), producto = teclado.nextInt(), unidades = teclado.nextInt();
                try {
                    System.out.println("Pedido " + crearPedido(con, cliente, producto, unidades) + " creado");
                } catch (SQLException e) {
                    System.out.println("No se pudo crear el pedido");
                }
            }
        }
    }

    static int crearPedido(Connection con, int cliente, int producto, int unidades) throws SQLException {
        String sql = "INSERT INTO pedido (cliente_id, producto_id, unidades) VALUES (?, ?, ?)";
        try (PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setInt(1, cliente);
            ps.setInt(2, producto);
            ps.setInt(3, unidades);
            ps.executeUpdate();
            try (ResultSet claves = ps.getGeneratedKeys()) {
                claves.next();
                return claves.getInt(1);
            }
        }
    }
` + fin,
    require: [{ pattern: 'getGeneratedKeys\\s*\\(', message: 'Lee el id asignado con `getGeneratedKeys()`.' }],
    tests: [
      { name: 'Uno válido y otro no', stdin: '2 4 1 9 1 1\n', expected: 'Pedido 6 creado\nNo se pudo crear el pedido\n' },
      { name: 'Dos seguidos', stdin: '1 2 5 4 6 1\n', expected: 'Pedido 6 creado\nPedido 7 creado\n' },
    ],
  },
  {
    id: 'modificar-4',
    type: 'code',
    title: 'Borrar con cuidado',
    prompt:
      'Completa `borrarCliente`: borra el cliente con ese id y devuelve `true` si se ha borrado. Pero un cliente con pedidos no se puede borrar (la clave ajena lo impide): en ese caso, captura la `SQLException` y devuelve `false`. Si el id no existe, `executeUpdate` devuelve 0: devuelve también `false`.\n\nPara la entrada `4 1 99`:\n\n```text\nCliente 4: borrado\nCliente 1: no borrado\nCliente 99: no borrado\nQuedan 3 clientes\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            while (teclado.hasNextInt()) {
                int id = teclado.nextInt();
                System.out.println("Cliente " + id + ": " + (borrarCliente(con, id) ? "borrado" : "no borrado"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM cliente")) {
                rs.next();
                System.out.println("Quedan " + rs.getInt(1) + " clientes");
            }
        }
    }

    static boolean borrarCliente(Connection con, int id) {
        // Completa
        return false;
    }
` + fin,
    hint: '`try (PreparedStatement ps = con.prepareStatement("DELETE FROM cliente WHERE id = ?")) { ps.setInt(1, id); return ps.executeUpdate() > 0; } catch (SQLException e) { return false; }`',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            while (teclado.hasNextInt()) {
                int id = teclado.nextInt();
                System.out.println("Cliente " + id + ": " + (borrarCliente(con, id) ? "borrado" : "no borrado"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM cliente")) {
                rs.next();
                System.out.println("Quedan " + rs.getInt(1) + " clientes");
            }
        }
    }

    static boolean borrarCliente(Connection con, int id) {
        try (PreparedStatement ps = con.prepareStatement("DELETE FROM cliente WHERE id = ?")) {
            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            return false;
        }
    }
` + fin,
    require: [{ pattern: 'DELETE\\s+FROM\\s+cliente\\s+WHERE', message: 'Borra con `DELETE FROM cliente WHERE id = ?`.' }],
    tests: [
      { name: 'Sin pedidos, con pedidos e inexistente', stdin: '4 1 99\n', expected: 'Cliente 4: borrado\nCliente 1: no borrado\nCliente 99: no borrado\nQuedan 3 clientes\n' },
      { name: 'Nada que borrar', stdin: '\n', expected: 'Quedan 4 clientes\n' },
    ],
  },
  {
    id: 'modificar-5',
    type: 'quiz',
    title: 'Qué devuelve executeUpdate',
    prompt: '¿Qué devuelve `executeUpdate()` tras un `DELETE FROM producto WHERE stock = 0`?',
    options: ['Un `ResultSet` con las filas borradas', 'El número de filas borradas', '`true` si ha ido bien', 'Nada: es `void`'],
    answer: 1,
    explanation: 'Si no había ninguna fila que cumpliera el `WHERE`, devuelve 0.',
  },
  {
    id: 'modificar-6',
    type: 'quiz',
    title: 'Sin WHERE',
    prompt: '¿Qué hace `UPDATE producto SET stock = 0`?',
    options: ['No compila', 'Pone a 0 el stock del primer producto', 'Pone a 0 el stock de todos los productos', 'Lanza una excepción por falta de WHERE'],
    answer: 2,
    explanation: 'Sin `WHERE`, `UPDATE` y `DELETE` afectan a todas las filas. Es un error clásico y muy peligroso.',
  },
];
