import { java } from '../../_helpers.mjs';
import { CRIAR_LOJA } from '../../_loja.mjs';

const fim = '\n' + CRIAR_LOJA + '}\n';

export default [
  {
    id: 'resultset-1',
    type: 'code',
    title: 'O catálogo',
    prompt:
      'Consulte a tabela `produto` da loja e mostre todos os produtos **ordenados por nome**, com o preço com duas casas decimais, no formato `nome: R$ preço`.\n\nA saída é:\n\n```text\nCabo HDMI: R$ 7,25\nMonitor: R$ 189,99\nMouse: R$ 15,50\nNotebook: R$ 899,00\nTeclado: R$ 30,00\nWebcam: R$ 45,00\n```',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

            // Consulte os produtos ordenados por nome

        }
    }
` + fim,
    hint: '`try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT nome, preco FROM produto ORDER BY nome")) { while (rs.next()) { ... } }`',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT nome, preco FROM produto ORDER BY nome")) {
                while (rs.next()) {
                    System.out.printf("%s: R$ %.2f%n", rs.getString("nome"), rs.getDouble("preco"));
                }
            }
        }
    }
` + fim,
    require: [
      { pattern: '\\.\\s*executeQuery\\s*\\(', message: 'Execute a consulta com `executeQuery`.' },
      { pattern: 'ORDER\\s+BY', message: 'Ordene no SQL, com `ORDER BY`.' },
    ],
    tests: [{ name: 'Catálogo ordenado', expected: 'Cabo HDMI: R$ 7,25\nMonitor: R$ 189,99\nMouse: R$ 15,50\nNotebook: R$ 899,00\nTeclado: R$ 30,00\nWebcam: R$ 45,00\n' }],
  },
  {
    id: 'resultset-2',
    type: 'code',
    title: 'Deixe o banco de dados calcular',
    prompt:
      'Com **uma única consulta** que use funções de agregação (`COUNT`, `SUM`, `AVG`), mostre quantos produtos há, o valor total do estoque (preço × estoque) e o preço médio.\n\nA saída é:\n\n```text\nProdutos: 6\nValor do estoque: R$ 4.986,95\nPreço médio: R$ 197,79\n```\n\n(O separador de milhar é colocado por `%,.2f`.)',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

        }
    }
` + fim,
    hint: '`SELECT COUNT(*), SUM(preco * estoque), AVG(preco) FROM produto` e, depois de `rs.next()`, leia as colunas por posição: `rs.getInt(1)`, `rs.getDouble(2)`, `rs.getDouble(3)`.',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT COUNT(*), SUM(preco * estoque), AVG(preco) FROM produto")) {
                rs.next();
                System.out.println("Produtos: " + rs.getInt(1));
                System.out.printf("Valor do estoque: R$ %,.2f%n", rs.getDouble(2));
                System.out.printf("Preço médio: R$ %,.2f%n", rs.getDouble(3));
            }
        }
    }
` + fim,
    require: [{ pattern: 'SUM\\s*\\(', message: 'Calcule o valor total no SQL, com `SUM`.' }],
    forbid: [{ pattern: 'while\\s*\\(\\s*rs\\s*\\.\\s*next', message: 'Não percorra as linhas: deixe o banco de dados fazer o cálculo em uma única linha de resultado.' }],
    tests: [{ name: 'Resumo', expected: 'Produtos: 6\nValor do estoque: R$ 4.986,95\nPreço médio: R$ 197,79\n' }],
  },
  {
    id: 'resultset-3',
    type: 'code',
    title: 'Pedidos com JOIN',
    prompt:
      'Mostre cada pedido com o **nome do cliente**, o **nome do produto**, as unidades e o valor (unidades × preço), ordenados por cliente e, em caso de empate, por produto. Use uma consulta com `JOIN` e aliases para as duas colunas `nome`.\n\nA saída é:\n\n```text\nAda · Monitor · 1 · R$ 189,99\nAda · Teclado · 2 · R$ 60,00\nAlan · Mouse · 3 · R$ 46,50\nGrace · Mouse · 1 · R$ 15,50\nGrace · Notebook · 1 · R$ 899,00\n```',
    starter:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

        }
    }
` + fim,
    hint: '`SELECT c.nome AS cliente, p.nome AS produto, pe.unidades, pe.unidades * p.preco AS valor FROM pedido pe JOIN cliente c ON c.id = pe.cliente_id JOIN produto p ON p.id = pe.produto_id ORDER BY cliente, produto`',
    solution:
      java`
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

            String sql = """
                    SELECT c.nome AS cliente, p.nome AS produto, pe.unidades, pe.unidades * p.preco AS valor
                    FROM pedido pe
                    JOIN cliente c ON c.id = pe.cliente_id
                    JOIN produto p ON p.id = pe.produto_id
                    ORDER BY cliente, produto
                    """;
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
                while (rs.next()) {
                    System.out.printf("%s · %s · %d · R$ %.2f%n", rs.getString("cliente"), rs.getString("produto"),
                            rs.getInt("unidades"), rs.getDouble("valor"));
                }
            }
        }
    }
` + fim,
    require: [{ pattern: '\\bJOIN\\b', message: 'Combine as tabelas com `JOIN`.' }],
    tests: [{ name: 'Pedidos', expected: 'Ada · Monitor · 1 · R$ 189,99\nAda · Teclado · 2 · R$ 60,00\nAlan · Mouse · 3 · R$ 46,50\nGrace · Mouse · 1 · R$ 15,50\nGrace · Notebook · 1 · R$ 899,00\n' }],
  },
  {
    id: 'resultset-4',
    type: 'code',
    title: 'De linhas a objetos',
    prompt:
      'Complete o método `listarProdutos(Connection con)`: ele deve consultar todos os produtos e devolver uma `List<Produto>` (um record) com um objeto por linha, em ordem de `id`. O `main` (já escrito) usa a lista sem saber nada de SQL: mostra os produtos **sem estoque** e o mais caro.\n\nA saída é:\n\n```text\nSem estoque: [Cabo HDMI]\nO mais caro: Notebook\n```',
    starter:
      java`
import java.sql.*;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            List<Produto> produtos = listarProdutos(con);

            System.out.println("Sem estoque: " + produtos.stream().filter(p -> p.estoque() == 0).map(Produto::nome).toList());
            System.out.println("O mais caro: " + produtos.stream().max(Comparator.comparingDouble(Produto::preco)).get().nome());
        }
    }

    static List<Produto> listarProdutos(Connection con) throws SQLException {
        List<Produto> lista = new ArrayList<>();
        // Complete
        return lista;
    }
` + fim + java`
record Produto(int id, String nome, double preco, int estoque) { }
`,
    hint: 'Percorra `SELECT id, nome, preco, estoque FROM produto ORDER BY id` e, em cada linha, `lista.add(new Produto(rs.getInt("id"), rs.getString("nome"), rs.getDouble("preco"), rs.getInt("estoque")));`',
    solution:
      java`
import java.sql.*;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            List<Produto> produtos = listarProdutos(con);

            System.out.println("Sem estoque: " + produtos.stream().filter(p -> p.estoque() == 0).map(Produto::nome).toList());
            System.out.println("O mais caro: " + produtos.stream().max(Comparator.comparingDouble(Produto::preco)).get().nome());
        }
    }

    static List<Produto> listarProdutos(Connection con) throws SQLException {
        List<Produto> lista = new ArrayList<>();
        try (Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT id, nome, preco, estoque FROM produto ORDER BY id")) {
            while (rs.next()) {
                lista.add(new Produto(rs.getInt("id"), rs.getString("nome"), rs.getDouble("preco"), rs.getInt("estoque")));
            }
        }
        return lista;
    }
` + fim + java`
record Produto(int id, String nome, double preco, int estoque) { }
`,
    require: [{ pattern: 'new\\s+Produto\\s*\\(', message: 'Crie um objeto `Produto` para cada linha.' }],
    tests: [{ name: 'Lista de objetos', expected: 'Sem estoque: [Cabo HDMI]\nO mais caro: Notebook\n' }],
  },
  {
    id: 'resultset-5',
    type: 'quiz',
    title: 'O cursor',
    prompt: 'Onde está posicionado um `ResultSet` recém-obtido com `executeQuery`?',
    options: ['Na primeira linha', 'Antes da primeira linha: é preciso chamar `next()`', 'Na última linha', 'Fora da tabela, e não pode ser movido'],
    answer: 1,
    explanation: 'Por isso o laço típico é `while (rs.next()) { ... }`.',
  },
  {
    id: 'resultset-6',
    type: 'quiz',
    title: 'Que método usar',
    prompt: 'Que método de `Statement` é usado para executar um `UPDATE`?',
    options: ['`executeQuery`', '`executeUpdate`, que devolve quantas linhas modificou', '`next`', '`getUpdate`'],
    answer: 1,
    explanation: '`executeQuery` é só para `SELECT`, porque devolve um `ResultSet`.',
  },
];
