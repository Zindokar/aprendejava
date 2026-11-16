import { java } from '../../_helpers.mjs';
import { CREAR_TIENDA } from '../../_tienda.mjs';

const fin = '\n' + CREAR_TIENDA + '}\n';

const BANCO = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:banco")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE cuenta (id INT PRIMARY KEY, titular VARCHAR(20), saldo DECIMAL(10,2) CHECK (saldo >= 0))");
                st.execute("INSERT INTO cuenta VALUES (1, 'Ada', 100), (2, 'Alan', 50), (3, 'Grace', 0)");
            }
            while (teclado.hasNextInt()) {
                int origen = teclado.nextInt(), destino = teclado.nextInt();
                double cantidad = teclado.nextDouble();
                System.out.println(transferir(con, origen, destino, cantidad) ? "hecha" : "cancelada");
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT titular, saldo FROM cuenta ORDER BY id")) {
                while (rs.next()) System.out.printf("%s: %.2f%n", rs.getString(1), rs.getDouble(2));
            }
        }
    }
`;

export default [
  {
    id: 'transaccion-1',
    type: 'code',
    title: 'Una transferencia atómica',
    prompt:
      'Completa `transferir` para que mueva dinero entre dos cuentas en una **transacción**: primero suma al destino y después resta del origen. La tabla tiene un `CHECK (saldo >= 0)`, así que si el origen no tiene saldo suficiente la resta lanza `SQLException`: en ese caso, deshaz **todo** (también la suma) con `rollback()` y devuelve `false`. Si todo va bien, `commit()` y devuelve `true`. Al final, deja el autocommit activado.\n\nCada línea de la entrada es una transferencia: origen, destino y cantidad.\n\nPara la entrada:\n\n```text\n1 2 30\n2 3 500\n```\n\nLa salida es:\n\n```text\nhecha\ncancelada\nAda: 70,00\nAlan: 80,00\nGrace: 0,00\n```',
    starter:
      BANCO +
      java`
    static boolean transferir(Connection con, int origen, int destino, double cantidad) throws SQLException {
        try (PreparedStatement sumar = con.prepareStatement("UPDATE cuenta SET saldo = saldo + ? WHERE id = ?");
             PreparedStatement restar = con.prepareStatement("UPDATE cuenta SET saldo = saldo - ? WHERE id = ?")) {
            sumar.setDouble(1, cantidad);
            sumar.setInt(2, destino);
            sumar.executeUpdate();
            restar.setDouble(1, cantidad);
            restar.setInt(2, origen);
            restar.executeUpdate();
            return true;
        } catch (SQLException e) {
            return false;
        }
    }
}
`,
    hint: 'Pon `con.setAutoCommit(false);` antes del `try`, `con.commit();` antes del `return true`, `con.rollback();` en el `catch` y `con.setAutoCommit(true);` en un `finally`.',
    solution:
      BANCO +
      java`
    static boolean transferir(Connection con, int origen, int destino, double cantidad) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement sumar = con.prepareStatement("UPDATE cuenta SET saldo = saldo + ? WHERE id = ?");
             PreparedStatement restar = con.prepareStatement("UPDATE cuenta SET saldo = saldo - ? WHERE id = ?")) {
            sumar.setDouble(1, cantidad);
            sumar.setInt(2, destino);
            sumar.executeUpdate();
            restar.setDouble(1, cantidad);
            restar.setInt(2, origen);
            restar.executeUpdate();
            con.commit();
            return true;
        } catch (SQLException e) {
            con.rollback();
            return false;
        } finally {
            con.setAutoCommit(true);
        }
    }
}
`,
    require: [
      { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Desactiva el autocommit para empezar la transacción.' },
      { pattern: '\\.\\s*commit\\s*\\(', message: 'Confirma con `commit()` si todo va bien.' },
      { pattern: '\\.\\s*rollback\\s*\\(', message: 'Deshaz con `rollback()` si algo falla.' },
    ],
    tests: [
      { name: 'Una bien y otra sin saldo', stdin: '1 2 30\n2 3 500\n', expected: 'hecha\ncancelada\nAda: 70,00\nAlan: 80,00\nGrace: 0,00\n' },
      { name: 'Vaciar una cuenta y luego fallar', stdin: '2 3 50\n2 1 0,01\n3 1 50\n', expected: 'hecha\ncancelada\nhecha\nAda: 150,00\nAlan: 0,00\nGrace: 0,00\n' },
    ],
  },
  {
    id: 'transaccion-2',
    type: 'code',
    title: 'Servir un pedido completo',
    prompt:
      'Un pedido de varios productos solo se sirve si hay stock de **todos**. Completa `servir`: en una transacción, para cada línea (producto y unidades) resta el stock con `UPDATE producto SET stock = stock - ? WHERE id = ? AND stock >= ?`. Si alguna actualización no modifica ninguna fila (`executeUpdate()` devuelve 0, porque no hay stock suficiente), deshaz todo y devuelve `false`. Si todas van bien, confirma y devuelve `true`.\n\nCada línea de la entrada es un pedido: pares de producto y unidades.\n\nPara la entrada:\n\n```text\n1 2 2 10\n3 1 4 5\n```\n\nLa salida es:\n\n```text\nPedido 1: servido\nPedido 2: sin stock\nStock: 1=10 2=30 3=5 4=3\n```\n\n(El segundo pedido pide 5 portátiles y solo hay 3, así que tampoco se resta el monitor.)',
    starter:
      java`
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
                int[][] lineas = new int[p.length / 2][2];
                for (int i = 0; i < lineas.length; i++) {
                    lineas[i][0] = Integer.parseInt(p[2 * i]);
                    lineas[i][1] = Integer.parseInt(p[2 * i + 1]);
                }
                System.out.println("Pedido " + n++ + ": " + (servir(con, lineas) ? "servido" : "sin stock"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT id, stock FROM producto WHERE id <= 4 ORDER BY id")) {
                StringBuilder sb = new StringBuilder("Stock:");
                while (rs.next()) sb.append(' ').append(rs.getInt(1)).append('=').append(rs.getInt(2));
                System.out.println(sb);
            }
        }
    }

    // Cada elemento de lineas es { idProducto, unidades }
    static boolean servir(Connection con, int[][] lineas) throws SQLException {
        // Completa
        return false;
    }
` + fin,
    hint: '`con.setAutoCommit(false)`; en un `try` con el `PreparedStatement`, recorre las líneas y, si `ps.executeUpdate() == 0`, `con.rollback(); return false;`. Tras el bucle, `con.commit(); return true;`. En el `catch`, `rollback`; en el `finally`, vuelve a activar el autocommit.',
    solution:
      java`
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
                int[][] lineas = new int[p.length / 2][2];
                for (int i = 0; i < lineas.length; i++) {
                    lineas[i][0] = Integer.parseInt(p[2 * i]);
                    lineas[i][1] = Integer.parseInt(p[2 * i + 1]);
                }
                System.out.println("Pedido " + n++ + ": " + (servir(con, lineas) ? "servido" : "sin stock"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT id, stock FROM producto WHERE id <= 4 ORDER BY id")) {
                StringBuilder sb = new StringBuilder("Stock:");
                while (rs.next()) sb.append(' ').append(rs.getInt(1)).append('=').append(rs.getInt(2));
                System.out.println(sb);
            }
        }
    }

    static boolean servir(Connection con, int[][] lineas) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement ps = con.prepareStatement("UPDATE producto SET stock = stock - ? WHERE id = ? AND stock >= ?")) {
            for (int[] l : lineas) {
                ps.setInt(1, l[1]);
                ps.setInt(2, l[0]);
                ps.setInt(3, l[1]);
                if (ps.executeUpdate() == 0) {
                    con.rollback();
                    return false;
                }
            }
            con.commit();
            return true;
        } catch (SQLException e) {
            con.rollback();
            throw e;
        } finally {
            con.setAutoCommit(true);
        }
    }
` + fin,
    require: [
      { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Agrupa las actualizaciones en una transacción.' },
      { pattern: '\\.\\s*rollback\\s*\\(', message: 'Deshaz con `rollback()` si falta stock de algún producto.' },
    ],
    tests: [
      { name: 'Uno servido y otro no', stdin: '1 2 2 10\n3 1 4 5\n', expected: 'Pedido 1: servido\nPedido 2: sin stock\nStock: 1=10 2=30 3=5 4=3\n' },
      { name: 'Agotar justo', stdin: '4 3\n4 1\n', expected: 'Pedido 1: servido\nPedido 2: sin stock\nStock: 1=12 2=40 3=5 4=0\n' },
    ],
  },
  {
    id: 'transaccion-3',
    type: 'quiz',
    title: 'Atomicidad',
    prompt: '¿Qué garantiza la **atomicidad** de una transacción?',
    options: [
      'Que es muy rápida',
      'Que se hacen todas sus operaciones o ninguna',
      'Que nadie más puede usar la base de datos',
      'Que los datos se cifran',
    ],
    answer: 1,
    explanation: 'Si una operación falla, el `rollback` deshace las anteriores de la misma transacción.',
  },
  {
    id: 'transaccion-4',
    type: 'quiz',
    title: 'Autocommit',
    prompt: 'Con el autocommit activado (por defecto), ¿qué ocurre tras cada `executeUpdate`?',
    options: [
      'Nada hasta que se llame a `commit()`',
      'El cambio se confirma inmediatamente',
      'El cambio se deshace al cerrar la conexión',
      'Se abre una transacción nueva que hay que confirmar',
    ],
    answer: 1,
    explanation: 'Cada sentencia es su propia transacción. Para agrupar varias, se desactiva con `setAutoCommit(false)`.',
  },
  {
    id: 'transaccion-5',
    type: 'quiz',
    title: 'Olvidar el commit',
    prompt: 'Un programa hace `setAutoCommit(false)`, ejecuta tres `INSERT` y cierra la conexión sin llamar a `commit()`. ¿Qué pasa con los datos?',
    options: [
      'Se guardan los tres',
      'No se guardan: la transacción no se ha confirmado',
      'Se guarda solo el último',
      'Se guardan en un fichero temporal',
    ],
    answer: 1,
    explanation: 'Sin `commit()` los cambios no son definitivos; al cerrar, la transacción pendiente se deshace.',
  },
  {
    id: 'transaccion-6',
    type: 'quiz',
    title: 'Aislamiento',
    prompt: '¿Qué nivel de aislamiento hace que las transacciones simultáneas se comporten como si se ejecutaran de una en una?',
    options: ['`READ_UNCOMMITTED`', '`READ_COMMITTED`', '`REPEATABLE_READ`', '`SERIALIZABLE`'],
    answer: 3,
    explanation: 'Es el más seguro y también el más lento, porque obliga a esperar más a menudo.',
  },
];
