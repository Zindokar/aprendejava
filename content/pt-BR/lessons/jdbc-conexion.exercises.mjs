import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jdbc-conexion-1',
    type: 'code',
    title: 'A sua primeira conexão',
    prompt:
      'Abra uma conexão com o banco de dados na memória `jdbc:h2:mem:sala` com `DriverManager.getConnection`, dentro de um **try-with-resources**, e mostre o nome do gerenciador (`getMetaData().getDatabaseProductName()`) e se a conexão é válida (`isValid(2)`). Se ocorrer uma `SQLException`, mostre `Erro: ` e a mensagem.\n\nA saída é:\n\n```text\nGerenciador: H2\nVálida: true\n```',
    starter: java`
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: '`try (Connection con = DriverManager.getConnection("jdbc:h2:mem:sala")) { ... } catch (SQLException e) { ... }`',
    solution: java`
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:sala")) {
            System.out.println("Gerenciador: " + con.getMetaData().getDatabaseProductName());
            System.out.println("Válida: " + con.isValid(2));
        } catch (SQLException e) {
            System.out.println("Erro: " + e.getMessage());
        }
    }
}
`,
    require: [
      { pattern: 'DriverManager\\s*\\.\\s*getConnection\\s*\\(', message: 'Abra a conexão com `DriverManager.getConnection`.' },
      { pattern: 'try\\s*\\(\\s*Connection\\b', message: 'Abra a conexão em um try-with-resources.' },
    ],
    tests: [{ name: 'Conecta com H2', expected: 'Gerenciador: H2\nVálida: true\n' }],
  },
  {
    id: 'jdbc-conexion-2',
    type: 'code',
    title: 'Criar uma tabela',
    prompt:
      'Com um `Statement`, crie a tabela `modulo (codigo VARCHAR(4) PRIMARY KEY, nome VARCHAR(40), horas INT)` e insira os módulos lidos da entrada (uma linha por módulo: código, horas e nome, que pode ter espaços). Depois, o programa (já escrito) conta as linhas e soma as horas.\n\nPara a entrada:\n\n```text\n0485 256 Programação\n0487 96 Ambientes de Desenvolvimento\n```\n\nA saída é:\n\n```text\n2 módulos, 352 horas\n```\n\n(Neste exercício você pode construir o `INSERT` concatenando texto; na lição 3 você verá por que não se deve fazer assim com dados de usuários.)',
    starter: java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:sala");
             Statement st = con.createStatement()) {

            // Crie a tabela e insira os módulos

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(horas) FROM modulo")) {
                rs.next();
                System.out.println(rs.getInt(1) + " módulos, " + rs.getInt(2) + " horas");
            }
        }
    }
}
`,
    hint: '`st.execute("CREATE TABLE ...")` e, para cada linha, `String codigo = teclado.next(); int horas = teclado.nextInt(); String nome = teclado.nextLine().trim();` e `st.executeUpdate("INSERT INTO modulo VALUES (\'" + codigo + "\', \'" + nome + "\', " + horas + ")");`',
    solution: java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:sala");
             Statement st = con.createStatement()) {

            st.execute("CREATE TABLE modulo (codigo VARCHAR(4) PRIMARY KEY, nome VARCHAR(40), horas INT)");
            while (teclado.hasNext()) {
                String codigo = teclado.next();
                int horas = teclado.nextInt();
                String nome = teclado.nextLine().trim();
                st.executeUpdate("INSERT INTO modulo VALUES ('" + codigo + "', '" + nome + "', " + horas + ")");
            }

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(horas) FROM modulo")) {
                rs.next();
                System.out.println(rs.getInt(1) + " módulos, " + rs.getInt(2) + " horas");
            }
        }
    }
}
`,
    require: [{ pattern: 'CREATE\\s+TABLE\\s+modulo', message: 'Crie a tabela `modulo` com `CREATE TABLE`.' }],
    tests: [
      { name: 'Dois módulos', stdin: '0485 256 Programação\n0487 96 Ambientes de Desenvolvimento\n', expected: '2 módulos, 352 horas\n' },
      { name: 'Um', stdin: '0373 128 Linguagens de marcação\n', expected: '1 módulos, 128 horas\n' },
    ],
  },
  {
    id: 'jdbc-conexion-3',
    type: 'quiz',
    title: 'O que é um driver',
    prompt: 'Qual é o papel do driver JDBC de um gerenciador (por exemplo, MySQL)?',
    options: [
      'É o banco de dados em si',
      'Implementa as interfaces de `java.sql` para se comunicar com esse gerenciador específico',
      'É um programa para desenhar tabelas',
      'Traduz SQL para Java',
    ],
    answer: 1,
    explanation: 'O seu código usa as interfaces padrão; o driver as implementa para cada gerenciador.',
  },
  {
    id: 'jdbc-conexion-4',
    type: 'quiz',
    title: 'A URL',
    prompt: 'O que a URL `jdbc:mysql://localhost:3306/escola` indica?',
    options: [
      'Uma página web',
      'O driver (MySQL), o servidor (localhost), a porta (3306) e o banco de dados (escola)',
      'O usuário e a senha',
      'O nome da tabela',
    ],
    answer: 1,
    explanation: 'O usuário e a senha são passados à parte, como argumentos de `getConnection`.',
  },
  {
    id: 'jdbc-conexion-5',
    type: 'quiz',
    title: 'Fechar a conexão',
    prompt: 'Por que a `Connection` é aberta em um try-with-resources?',
    options: [
      'Porque senão não compila',
      'Porque é um recurso que ocupa memória e uma conexão no servidor, e deve ser sempre fechado, mesmo se houver erros',
      'Para que as consultas sejam mais rápidas',
      'Para que não seja lançada `SQLException`',
    ],
    answer: 1,
    explanation: 'As conexões que não são fechadas se acumulam até que o servidor deixe de aceitar mais.',
  },
  {
    id: 'jdbc-conexion-6',
    type: 'quiz',
    title: 'SQLException',
    prompt: 'Que tipo de exceção é `SQLException`?',
    options: ['Unchecked: herda de `RuntimeException`', 'Checked: é preciso capturá-la ou declará-la', 'Um `Error` da JVM', 'Não é uma exceção'],
    answer: 1,
    explanation: 'As falhas do banco de dados são problemas externos, como os dos arquivos (UT8).',
  },
];
