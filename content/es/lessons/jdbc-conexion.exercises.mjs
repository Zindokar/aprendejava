import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jdbc-conexion-1',
    type: 'code',
    title: 'Tu primera conexión',
    prompt:
      'Abre una conexión a la base de datos en memoria `jdbc:h2:mem:aula` con `DriverManager.getConnection`, dentro de un **try-with-resources**, y muestra el nombre del gestor (`getMetaData().getDatabaseProductName()`) y si la conexión es válida (`isValid(2)`). Si se produce una `SQLException`, muestra `Error: ` y el mensaje.\n\nLa salida es:\n\n```text\nGestor: H2\nVálida: true\n```',
    starter: java`
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: '`try (Connection con = DriverManager.getConnection("jdbc:h2:mem:aula")) { ... } catch (SQLException e) { ... }`',
    solution: java`
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:aula")) {
            System.out.println("Gestor: " + con.getMetaData().getDatabaseProductName());
            System.out.println("Válida: " + con.isValid(2));
        } catch (SQLException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
`,
    require: [
      { pattern: 'DriverManager\\s*\\.\\s*getConnection\\s*\\(', message: 'Abre la conexión con `DriverManager.getConnection`.' },
      { pattern: 'try\\s*\\(\\s*Connection\\b', message: 'Abre la conexión en un try-with-resources.' },
    ],
    tests: [{ name: 'Conecta con H2', expected: 'Gestor: H2\nVálida: true\n' }],
  },
  {
    id: 'jdbc-conexion-2',
    type: 'code',
    title: 'Crear una tabla',
    prompt:
      'Con un `Statement`, crea la tabla `modulo (codigo VARCHAR(4) PRIMARY KEY, nombre VARCHAR(40), horas INT)` e inserta los módulos que se leen por la entrada (una línea por módulo: código, horas y nombre, que puede tener espacios). Después, el programa (ya escrito) cuenta las filas y suma las horas.\n\nPara la entrada:\n\n```text\n0485 256 Programación\n0487 96 Entornos de Desarrollo\n```\n\nLa salida es:\n\n```text\n2 módulos, 352 horas\n```\n\n(En este ejercicio puedes construir el `INSERT` concatenando texto; en la lección 3 verás por qué no se debe hacer así con datos de usuarios.)',
    starter: java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:aula");
             Statement st = con.createStatement()) {

            // Crea la tabla e inserta los módulos

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(horas) FROM modulo")) {
                rs.next();
                System.out.println(rs.getInt(1) + " módulos, " + rs.getInt(2) + " horas");
            }
        }
    }
}
`,
    hint: '`st.execute("CREATE TABLE ...")` y, para cada línea, `String codigo = teclado.next(); int horas = teclado.nextInt(); String nombre = teclado.nextLine().trim();` y `st.executeUpdate("INSERT INTO modulo VALUES (\'" + codigo + "\', \'" + nombre + "\', " + horas + ")");`',
    solution: java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:aula");
             Statement st = con.createStatement()) {

            st.execute("CREATE TABLE modulo (codigo VARCHAR(4) PRIMARY KEY, nombre VARCHAR(40), horas INT)");
            while (teclado.hasNext()) {
                String codigo = teclado.next();
                int horas = teclado.nextInt();
                String nombre = teclado.nextLine().trim();
                st.executeUpdate("INSERT INTO modulo VALUES ('" + codigo + "', '" + nombre + "', " + horas + ")");
            }

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(horas) FROM modulo")) {
                rs.next();
                System.out.println(rs.getInt(1) + " módulos, " + rs.getInt(2) + " horas");
            }
        }
    }
}
`,
    require: [{ pattern: 'CREATE\\s+TABLE\\s+modulo', message: 'Crea la tabla `modulo` con `CREATE TABLE`.' }],
    tests: [
      { name: 'Dos módulos', stdin: '0485 256 Programación\n0487 96 Entornos de Desarrollo\n', expected: '2 módulos, 352 horas\n' },
      { name: 'Uno', stdin: '0373 128 Lenguajes de marcas\n', expected: '1 módulos, 128 horas\n' },
    ],
  },
  {
    id: 'jdbc-conexion-3',
    type: 'quiz',
    title: 'Qué es un driver',
    prompt: '¿Qué papel tiene el driver JDBC de un gestor (por ejemplo, MySQL)?',
    options: [
      'Es la base de datos en sí',
      'Implementa las interfaces de `java.sql` para comunicarse con ese gestor concreto',
      'Es un programa para diseñar tablas',
      'Traduce SQL a Java',
    ],
    answer: 1,
    explanation: 'Tu código usa las interfaces estándar; el driver las implementa para cada gestor.',
  },
  {
    id: 'jdbc-conexion-4',
    type: 'quiz',
    title: 'La URL',
    prompt: '¿Qué indica la URL `jdbc:mysql://localhost:3306/instituto`?',
    options: [
      'Una página web',
      'El driver (MySQL), el servidor (localhost), el puerto (3306) y la base de datos (instituto)',
      'El usuario y la contraseña',
      'El nombre de la tabla',
    ],
    answer: 1,
    explanation: 'El usuario y la contraseña se pasan aparte, como argumentos de `getConnection`.',
  },
  {
    id: 'jdbc-conexion-5',
    type: 'quiz',
    title: 'Cerrar la conexión',
    prompt: '¿Por qué se abre la `Connection` en un try-with-resources?',
    options: [
      'Porque si no, no compila',
      'Porque es un recurso que ocupa memoria y una conexión en el servidor, y debe cerrarse siempre, incluso si hay errores',
      'Para que las consultas sean más rápidas',
      'Para que no se lance `SQLException`',
    ],
    answer: 1,
    explanation: 'Las conexiones que no se cierran se acumulan hasta que el servidor deja de aceptar más.',
  },
  {
    id: 'jdbc-conexion-6',
    type: 'quiz',
    title: 'SQLException',
    prompt: '¿Qué tipo de excepción es `SQLException`?',
    options: ['Unchecked: hereda de `RuntimeException`', 'Checked: hay que capturarla o declararla', 'Un `Error` de la JVM', 'No es una excepción'],
    answer: 1,
    explanation: 'Los fallos de la base de datos son problemas externos, como los de los ficheros (UT8).',
  },
];
