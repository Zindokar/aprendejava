import { java } from '../../_helpers.mjs';
import { CREAR_TIENDA } from '../../_tienda.mjs';

const fin = '\n' + CREAR_TIENDA + '}\n';

const ACCESO_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:acceso")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE usuario (login VARCHAR(20), clave VARCHAR(30))");
                st.execute("INSERT INTO usuario VALUES ('ada', 'clave-secreta'), ('alan', 'enigma')");
            }
            while (teclado.hasNextLine()) {
                String[] datos = teclado.nextLine().split(" ", 2);
                System.out.println(datos[0] + ": " + (acceso(con, datos[0], datos[1]) ? "acceso concedido" : "acceso denegado"));
            }
        }
    }
`;

export default [
  {
    id: 'prepared-1',
    type: 'code',
    title: 'Cerrar la puerta a la inyección',
    prompt:
      'El método `acceso` construye el SQL concatenando el usuario y la contraseña, y cualquiera puede entrar con la contraseña `\' OR \'1\'=\'1`. Reescríbelo con un **`PreparedStatement`** y marcadores `?`.\n\nCada línea de la entrada tiene un usuario y, tras el primer espacio, la contraseña (que puede tener espacios).\n\nPara la entrada:\n\n```text\nada clave-secreta\nada 1234\nada \' OR \'1\'=\'1\n```\n\nLa salida es:\n\n```text\nada: acceso concedido\nada: acceso denegado\nada: acceso denegado\n```',
    starter:
      ACCESO_MAIN +
      java`
    static boolean acceso(Connection con, String login, String clave) throws SQLException {
        String sql = "SELECT COUNT(*) FROM usuario WHERE login = '" + login + "' AND clave = '" + clave + "'";
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            rs.next();
            return rs.getInt(1) > 0;
        }
    }
}
`,
    hint: '`String sql = "SELECT COUNT(*) FROM usuario WHERE login = ? AND clave = ?";`, `con.prepareStatement(sql)`, `ps.setString(1, login)`, `ps.setString(2, clave)` y `ps.executeQuery()`.',
    solution:
      ACCESO_MAIN +
      java`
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
`,
    require: [{ pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Usa `con.prepareStatement(...)`.' }],
    forbid: [{ pattern: '"\\s*\\+\\s*(login|clave)\\b|\\b(login|clave)\\s*\\+\\s*"', message: 'No concatenes los datos en el SQL: usa marcadores `?`.' }],
    tests: [
      { name: 'Contraseña correcta, falsa e inyección', stdin: "ada clave-secreta\nada 1234\nada ' OR '1'='1\n", expected: 'ada: acceso concedido\nada: acceso denegado\nada: acceso denegado\n' },
      { name: 'Inyección en el usuario', stdin: "alan enigma\nx' OR 1=1 -- nada\n", expected: "alan: acceso concedido\nx': acceso denegado\n" },
    ],
  },
  {
    id: 'prepared-2',
    type: 'code',
    title: 'Buscar por categoría y precio',
    prompt:
      'Lee una categoría y un precio máximo, y muestra los productos de esa categoría que cuestan **como mucho** ese precio, ordenados de más barato a más caro, con su precio. Usa un `PreparedStatement` con dos marcadores. Si no hay ninguno, muestra `Ningún producto`.\n\nPara la entrada `periféricos 40`:\n\n```text\nRatón 15,50 €\nTeclado 30,00 €\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String categoria = teclado.next();
        double maximo = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

        }
    }
` + fin,
    hint: '`WHERE categoria = ? AND precio <= ? ORDER BY precio`, con `ps.setString(1, categoria)` y `ps.setDouble(2, maximo)`. Lleva un contador para saber si ha salido alguno.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String categoria = teclado.next();
        double maximo = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

            String sql = "SELECT nombre, precio FROM producto WHERE categoria = ? AND precio <= ? ORDER BY precio";
            try (PreparedStatement ps = con.prepareStatement(sql)) {
                ps.setString(1, categoria);
                ps.setDouble(2, maximo);
                int encontrados = 0;
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        System.out.printf("%s %.2f €%n", rs.getString("nombre"), rs.getDouble("precio"));
                        encontrados++;
                    }
                }
                if (encontrados == 0) {
                    System.out.println("Ningún producto");
                }
            }
        }
    }
` + fin,
    require: [{ pattern: '\\.\\s*setDouble\\s*\\(', message: 'Asigna el precio máximo con `setDouble`.' }],
    forbid: [{ pattern: '"\\s*\\+\\s*(categoria|maximo)\\b', message: 'No concatenes los datos en el SQL: usa marcadores `?`.' }],
    tests: [
      { name: 'Periféricos baratos', stdin: 'periféricos 40\n', expected: 'Ratón 15,50 €\nTeclado 30,00 €\n' },
      { name: 'Todos los periféricos', stdin: 'periféricos 1000\n', expected: 'Ratón 15,50 €\nTeclado 30,00 €\nWebcam 45,00 €\n' },
      { name: 'Ninguno', stdin: 'pantallas 100\n', expected: 'Ningún producto\n' },
    ],
  },
  {
    id: 'prepared-3',
    type: 'code',
    title: 'Buscar por texto con LIKE',
    prompt:
      'Lee un texto y muestra los nombres de los clientes que lo **contienen** (sin distinguir mayúsculas), ordenados, con su ciudad. Usa `LIKE` con un marcador: el comodín `%` va en el valor, no en el SQL. Para no distinguir mayúsculas, compara `LOWER(nombre)` con el texto en minúsculas.\n\nPara la entrada `a`:\n\n```text\nAda (Sevilla)\nAlan (Cádiz)\nGrace (Sevilla)\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

        }
    }
` + fin,
    hint: '`SELECT nombre, ciudad FROM cliente WHERE LOWER(nombre) LIKE ? ORDER BY nombre` y `ps.setString(1, "%" + texto.toLowerCase() + "%")`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);

            try (PreparedStatement ps = con.prepareStatement("SELECT nombre, ciudad FROM cliente WHERE LOWER(nombre) LIKE ? ORDER BY nombre")) {
                ps.setString(1, "%" + texto.toLowerCase() + "%");
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        System.out.println(rs.getString("nombre") + " (" + rs.getString("ciudad") + ")");
                    }
                }
            }
        }
    }
` + fin,
    require: [{ pattern: 'LIKE\\s*\\?', message: 'Usa `LIKE ?` con un marcador.' }],
    tests: [
      { name: 'Con a', stdin: 'a\n', expected: 'Ada (Sevilla)\nAlan (Cádiz)\nGrace (Sevilla)\n' },
      { name: 'Mayúsculas', stdin: 'LIN\n', expected: 'Linus (Huelva)\n' },
      { name: 'Ninguno', stdin: 'zz\n', expected: '' },
    ],
  },
  {
    id: 'prepared-4',
    type: 'quiz',
    title: 'Inyección SQL',
    prompt: '¿Por qué un `PreparedStatement` protege contra la inyección SQL?',
    options: [
      'Porque cifra los datos',
      'Porque el SQL y los datos se envían por separado: lo que va en un `?` siempre es un valor, nunca código',
      'Porque elimina las comillas del texto',
      'Porque solo permite consultas `SELECT`',
    ],
    answer: 1,
    explanation: 'Quitar comillas a mano no es una defensa fiable; separar código y datos sí.',
  },
  {
    id: 'prepared-5',
    type: 'quiz',
    title: 'Los marcadores',
    prompt: 'En `"UPDATE producto SET precio = ? WHERE id = ?"`, ¿cómo se asigna el identificador?',
    options: ['`ps.setInt(0, id)`', '`ps.setInt(1, id)`', '`ps.setInt(2, id)`', '`ps.setInt("id", id)`'],
    answer: 2,
    explanation: 'Los marcadores se numeran desde 1, en el orden en que aparecen: el precio es el 1 y el id, el 2.',
  },
  {
    id: 'prepared-6',
    type: 'quiz',
    title: 'Qué no puede ir en un ?',
    prompt: '¿Cuál de estas sentencias **no** funciona como se espera con un `PreparedStatement`?',
    options: [
      '`SELECT * FROM cliente WHERE ciudad = ?`',
      '`SELECT * FROM producto ORDER BY ?`',
      '`DELETE FROM pedido WHERE id = ?`',
      '`INSERT INTO cliente VALUES (?, ?, ?)`',
    ],
    answer: 1,
    explanation: 'Un `?` solo puede ser un valor, no el nombre de una columna o tabla. Para elegir la columna, compara con una lista cerrada de opciones permitidas.',
  },
];
