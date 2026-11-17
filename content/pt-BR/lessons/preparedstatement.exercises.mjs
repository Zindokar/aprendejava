import { java } from '../../_helpers.mjs';
import { CRIAR_LOJA } from '../../_loja.mjs';

const fim = '\n' + CRIAR_LOJA + '}\n';

const ACESSO_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:acesso")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE usuario (login VARCHAR(20), senha VARCHAR(30))");
                st.execute("INSERT INTO usuario VALUES ('ada', 'senha-secreta'), ('alan', 'enigma')");
            }
            while (teclado.hasNextLine()) {
                String[] dados = teclado.nextLine().split(" ", 2);
                System.out.println(dados[0] + ": " + (acesso(con, dados[0], dados[1]) ? "acesso concedido" : "acesso negado"));
            }
        }
    }
`;

export default [
  {
    id: 'prepared-1',
    type: 'code',
    title: 'Fechar a porta para a injeção',
    prompt:
      'O método `acesso` constrói o SQL concatenando o usuário e a senha, e qualquer um pode entrar com a senha `\' OR \'1\'=\'1`. Reescreva-o com um **`PreparedStatement`** e marcadores `?`.\n\nCada linha da entrada tem um usuário e, depois do primeiro espaço, a senha (que pode ter espaços).\n\nPara a entrada:\n\n```text\nada senha-secreta\nada 1234\nada \' OR \'1\'=\'1\n```\n\nA saída é:\n\n```text\nada: acesso concedido\nada: acesso negado\nada: acesso negado\n```',
    starter:
      ACESSO_MAIN +
      java`
    static boolean acesso(Connection con, String login, String senha) throws SQLException {
        String sql = "SELECT COUNT(*) FROM usuario WHERE login = '" + login + "' AND senha = '" + senha + "'";
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            rs.next();
            return rs.getInt(1) > 0;
        }
    }
}
`,
    hint: '`String sql = "SELECT COUNT(*) FROM usuario WHERE login = ? AND senha = ?";`, `con.prepareStatement(sql)`, `ps.setString(1, login)`, `ps.setString(2, senha)` e `ps.executeQuery()`.',
    solution:
      ACESSO_MAIN +
      java`
    static boolean acesso(Connection con, String login, String senha) throws SQLException {
        String sql = "SELECT COUNT(*) FROM usuario WHERE login = ? AND senha = ?";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, login);
            ps.setString(2, senha);
            try (ResultSet rs = ps.executeQuery()) {
                rs.next();
                return rs.getInt(1) > 0;
            }
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Use `con.prepareStatement(...)`.' }],
    forbid: [{ pattern: '"\\s*\\+\\s*(login|senha)\\b|\\b(login|senha)\\s*\\+\\s*"', message: 'Não concatene os dados no SQL: use marcadores `?`.' }],
    tests: [
      { name: 'Senha correta, falsa e injeção', stdin: "ada senha-secreta\nada 1234\nada ' OR '1'='1\n", expected: 'ada: acesso concedido\nada: acesso negado\nada: acesso negado\n' },
      { name: 'Injeção no usuário', stdin: "alan enigma\nx' OR 1=1 -- nada\n", expected: "alan: acesso concedido\nx': acesso negado\n" },
    ],
  },
  {
    id: 'prepared-2',
    type: 'code',
    title: 'Buscar por categoria e preço',
    prompt:
      'Leia uma categoria e um preço máximo, e mostre os produtos dessa categoria que custam **no máximo** esse preço, do mais barato para o mais caro, com o seu preço. Use um `PreparedStatement` com dois marcadores. Se não houver nenhum, mostre `Nenhum produto`.\n\nPara a entrada `periféricos 40`:\n\n```text\nMouse R$ 15,50\nTeclado R$ 30,00\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String categoria = teclado.next();
        double maximo = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

        }
    }
` + fim,
    hint: '`WHERE categoria = ? AND preco <= ? ORDER BY preco`, com `ps.setString(1, categoria)` e `ps.setDouble(2, maximo)`. Use um contador para saber se apareceu algum.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String categoria = teclado.next();
        double maximo = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

            String sql = "SELECT nome, preco FROM produto WHERE categoria = ? AND preco <= ? ORDER BY preco";
            try (PreparedStatement ps = con.prepareStatement(sql)) {
                ps.setString(1, categoria);
                ps.setDouble(2, maximo);
                int encontrados = 0;
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        System.out.printf("%s R$ %.2f%n", rs.getString("nome"), rs.getDouble("preco"));
                        encontrados++;
                    }
                }
                if (encontrados == 0) {
                    System.out.println("Nenhum produto");
                }
            }
        }
    }
` + fim,
    require: [{ pattern: '\\.\\s*setDouble\\s*\\(', message: 'Atribua o preço máximo com `setDouble`.' }],
    forbid: [{ pattern: '"\\s*\\+\\s*(categoria|maximo)\\b', message: 'Não concatene os dados no SQL: use marcadores `?`.' }],
    tests: [
      { name: 'Periféricos baratos', stdin: 'periféricos 40\n', expected: 'Mouse R$ 15,50\nTeclado R$ 30,00\n' },
      { name: 'Todos os periféricos', stdin: 'periféricos 1000\n', expected: 'Mouse R$ 15,50\nTeclado R$ 30,00\nWebcam R$ 45,00\n' },
      { name: 'Nenhum', stdin: 'telas 100\n', expected: 'Nenhum produto\n' },
    ],
  },
  {
    id: 'prepared-3',
    type: 'code',
    title: 'Buscar por texto com LIKE',
    prompt:
      'Leia um texto e mostre os nomes dos clientes que o **contêm** (sem distinguir maiúsculas), ordenados, com a sua cidade. Use `LIKE` com um marcador: o curinga `%` vai no valor, não no SQL. Para não distinguir maiúsculas, compare `LOWER(nome)` com o texto em minúsculas.\n\nPara a entrada `a`:\n\n```text\nAda (Salvador)\nAlan (Recife)\nGrace (Salvador)\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

        }
    }
` + fim,
    hint: '`SELECT nome, cidade FROM cliente WHERE LOWER(nome) LIKE ? ORDER BY nome` e `ps.setString(1, "%" + texto.toLowerCase() + "%")`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String texto = teclado.next();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

            try (PreparedStatement ps = con.prepareStatement("SELECT nome, cidade FROM cliente WHERE LOWER(nome) LIKE ? ORDER BY nome")) {
                ps.setString(1, "%" + texto.toLowerCase() + "%");
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) {
                        System.out.println(rs.getString("nome") + " (" + rs.getString("cidade") + ")");
                    }
                }
            }
        }
    }
` + fim,
    require: [{ pattern: 'LIKE\\s*\\?', message: 'Use `LIKE ?` com um marcador.' }],
    tests: [
      { name: 'Com a', stdin: 'a\n', expected: 'Ada (Salvador)\nAlan (Recife)\nGrace (Salvador)\n' },
      { name: 'Maiúsculas', stdin: 'LIN\n', expected: 'Linus (Curitiba)\n' },
      { name: 'Nenhum', stdin: 'zz\n', expected: '' },
    ],
  },
  {
    id: 'prepared-4',
    type: 'quiz',
    title: 'Injeção de SQL',
    prompt: 'Por que um `PreparedStatement` protege contra a injeção de SQL?',
    options: [
      'Porque criptografa os dados',
      'Porque o SQL e os dados são enviados separadamente: o que vai em um `?` é sempre um valor, nunca código',
      'Porque elimina as aspas do texto',
      'Porque só permite consultas `SELECT`',
    ],
    answer: 1,
    explanation: 'Tirar aspas à mão não é uma defesa confiável; separar código e dados, sim.',
  },
  {
    id: 'prepared-5',
    type: 'quiz',
    title: 'Os marcadores',
    prompt: 'Em `"UPDATE produto SET preco = ? WHERE id = ?"`, como se atribui o identificador?',
    options: ['`ps.setInt(0, id)`', '`ps.setInt(1, id)`', '`ps.setInt(2, id)`', '`ps.setInt("id", id)`'],
    answer: 2,
    explanation: 'Os marcadores são numerados a partir de 1, na ordem em que aparecem: o preço é o 1 e o id, o 2.',
  },
  {
    id: 'prepared-6',
    type: 'quiz',
    title: 'O que não pode ir em um ?',
    prompt: 'Qual destas instruções **não** funciona como se espera com um `PreparedStatement`?',
    options: [
      '`SELECT * FROM cliente WHERE cidade = ?`',
      '`SELECT * FROM produto ORDER BY ?`',
      '`DELETE FROM pedido WHERE id = ?`',
      '`INSERT INTO cliente VALUES (?, ?, ?)`',
    ],
    answer: 1,
    explanation: 'Um `?` só pode ser um valor, não o nome de uma coluna ou tabela. Para escolher a coluna, compare com uma lista fechada de opções permitidas.',
  },
];
