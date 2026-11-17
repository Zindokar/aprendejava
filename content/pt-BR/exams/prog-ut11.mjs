import { java } from '../../_helpers.mjs';
import { CRIAR_LOJA } from '../../_loja.mjs';

const fim = '\n' + CRIAR_LOJA + '}\n';

const RELATORIO_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        double minimo = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            relatorio(con, minimo);
        }
    }
`;

const VENDAS_MAIN = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            int n = 1;
            while (teclado.hasNextLine()) {
                String linha = teclado.nextLine().trim();
                if (linha.isEmpty()) continue;
                String[] p = linha.split(" ");
                int cliente = Integer.parseInt(p[0]);
                int[][] itens = new int[(p.length - 1) / 2][2];
                for (int i = 0; i < itens.length; i++) {
                    itens[i][0] = Integer.parseInt(p[1 + 2 * i]);
                    itens[i][1] = Integer.parseInt(p[2 + 2 * i]);
                }
                boolean ok = vender(con, cliente, itens);
                System.out.println("Venda " + n++ + ": " + (ok ? "aceita (" + itens.length + " itens)" : "recusada"));
            }
            try (Statement st = con.createStatement()) {
                try (ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM pedido")) {
                    rs.next();
                    System.out.println("Pedidos: " + rs.getInt(1));
                }
                try (ResultSet rs = st.executeQuery("SELECT id, estoque FROM produto WHERE id <= 4 ORDER BY id")) {
                    StringBuilder sb = new StringBuilder("Estoque:");
                    while (rs.next()) sb.append(' ').append(rs.getInt(1)).append('=').append(rs.getInt(2));
                    System.out.println(sb);
                }
            }
        }
    }
`;

export default {
  title: 'Prova UT11 · Bancos de dados relacionais com JDBC',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas. Os dois usam o banco de dados da loja (`produto`, `cliente`, `pedido`), criado pelo método `criarLoja`.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'Em que pacote estão as interfaces do JDBC como `Connection`, `Statement` e `ResultSet`?',
      options: ['`java.io`', '`java.sql`', '`java.db`', '`javax.jdbc`'],
      answer: 1,
      explanation: 'Os drivers de cada gerenciador implementam essas interfaces.',
    },
    {
      id: 'q2',
      prompt: 'Que classe é usada normalmente para abrir uma conexão a partir de uma URL JDBC?',
      options: ['`Connection`', '`DriverManager`', '`ResultSet`', '`SQLConnector`'],
      answer: 1,
      explanation: '`DriverManager.getConnection(url, usuario, senha)` procura o driver que entende a URL.',
    },
    {
      id: 'q3',
      prompt: 'O que `rs.next()` faz em um `ResultSet`?',
      options: [
        'Devolve o número de linhas',
        'Avança para a linha seguinte e devolve `true`, ou `false` se não houver mais',
        'Executa a consulta seguinte',
        'Fecha o `ResultSet`',
      ],
      answer: 1,
      explanation: 'O cursor começa antes da primeira linha, por isso é preciso chamá-lo antes de ler.',
    },
    {
      id: 'q4',
      prompt: 'Que método de `Statement` ou `PreparedStatement` é usado com um `DELETE`?',
      options: ['`executeQuery`', '`executeUpdate`', '`executeDelete`', '`next`'],
      answer: 1,
      explanation: 'Devolve o número de linhas apagadas.',
    },
    {
      id: 'q5',
      prompt: 'Um programa constrói o SQL assim: `"SELECT * FROM usuario WHERE login = \'" + login + "\'"`. Que problema ele tem?',
      options: [
        'Nenhum',
        'É vulnerável à injeção de SQL: o texto do usuário pode alterar a consulta',
        'É mais lento, mas seguro',
        'Não compila',
      ],
      answer: 1,
      explanation: 'A solução é um `PreparedStatement` com marcadores `?`.',
    },
    {
      id: 'q6',
      prompt: 'Em `con.prepareStatement("SELECT * FROM produto WHERE categoria = ? AND preco < ?")`, como se atribui o preço?',
      options: ['`ps.setDouble(0, preco)`', '`ps.setDouble(1, preco)`', '`ps.setDouble(2, preco)`', '`ps.setDouble("preco", preco)`'],
      answer: 2,
      explanation: 'Os marcadores são numerados a partir de 1: a categoria é o 1 e o preço, o 2.',
    },
    {
      id: 'q7',
      prompt: 'Como se obtém o identificador que o banco de dados atribuiu a uma linha recém-inserida com chave `AUTO_INCREMENT`?',
      options: [
        'Com `SELECT MAX(id)`',
        'Preparando a instrução com `Statement.RETURN_GENERATED_KEYS` e lendo `getGeneratedKeys()`',
        'Com o valor devolvido por `executeUpdate()`',
        'Não é possível saber',
      ],
      answer: 1,
      explanation: '`SELECT MAX(id)` pode devolver o id de outra inserção simultânea.',
    },
    {
      id: 'q8',
      prompt: 'O que acontece com as mudanças de uma transação se `rollback()` for chamado?',
      options: ['São confirmadas', 'Todas as feitas desde o início da transação são desfeitas', 'Só a última é desfeita', 'São salvas em um arquivo'],
      answer: 1,
      explanation: 'É o que garante a atomicidade: tudo ou nada.',
    },
    {
      id: 'q9',
      prompt: 'O que é preciso fazer para que várias instruções formem uma única transação?',
      options: [
        'Nada: elas sempre formam',
        'Desativar o autocommit com `setAutoCommit(false)` e terminar com `commit()` ou `rollback()`',
        'Executá-las com `executeBatch()`',
        'Abrir uma conexão por instrução',
      ],
      answer: 1,
      explanation: 'Com o autocommit ativado, cada instrução é confirmada separadamente.',
    },
    {
      id: 'q10',
      prompt: 'No padrão DAO, onde deve ficar o código SQL dos produtos?',
      options: [
        'Espalhado pelas classes que precisarem dele',
        'Na interface do usuário',
        'Só na implementação do DAO de produtos',
        'Na classe `Produto`',
      ],
      answer: 2,
      explanation: 'O resto do programa trabalha com objetos e com a interface do DAO.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut11-p1',
      type: 'code',
      title: 'Relatório por categorias',
      prompt:
        'Complete o método `relatorio`: com o preço mínimo que ele recebe, mostre, para cada **categoria**, quantos produtos ela tem com preço **maior ou igual** a esse mínimo e o **valor do seu estoque** (soma de preço × estoque), em ordem alfabética. As categorias sem nenhum produto que cumpra a condição não aparecem. Se não aparecer nenhuma, mostre `Sem resultados`.\n\nUse **uma única consulta** com `GROUP BY` e um **`PreparedStatement`** para o mínimo.\n\nPara a entrada `20`:\n\n```text\ncomputadores: 1 produtos, R$ 2697,00\nperiféricos: 2 produtos, R$ 720,00\ntelas: 1 produtos, R$ 949,95\n```',
      starter:
        RELATORIO_MAIN +
        java`
    static void relatorio(Connection con, double minimo) throws SQLException {
        // Complete
    }
` + fim,
      hint: '`SELECT categoria, COUNT(*), SUM(preco * estoque) FROM produto WHERE preco >= ? GROUP BY categoria ORDER BY categoria`',
      solution:
        RELATORIO_MAIN +
        java`
    static void relatorio(Connection con, double minimo) throws SQLException {
        String sql = "SELECT categoria, COUNT(*), SUM(preco * estoque) FROM produto WHERE preco >= ? GROUP BY categoria ORDER BY categoria";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setDouble(1, minimo);
            int linhas = 0;
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    System.out.printf("%s: %d produtos, R$ %.2f%n", rs.getString(1), rs.getInt(2), rs.getDouble(3));
                    linhas++;
                }
            }
            if (linhas == 0) {
                System.out.println("Sem resultados");
            }
        }
    }
` + fim,
      require: [
        { pattern: 'GROUP\\s+BY', message: 'Agrupe no SQL com `GROUP BY`.' },
        { pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Use um `PreparedStatement` para o preço mínimo.' },
      ],
      forbid: [{ pattern: '"\\s*\\+\\s*minimo\\b', message: 'Não concatene o mínimo no SQL.' }],
      tests: [
        { name: 'Mínimo 20', stdin: '20\n', expected: 'computadores: 1 produtos, R$ 2697,00\nperiféricos: 2 produtos, R$ 720,00\ntelas: 1 produtos, R$ 949,95\n' },
        { name: 'Todos', stdin: '0\n', expected: 'acessórios: 1 produtos, R$ 0,00\ncomputadores: 1 produtos, R$ 2697,00\nperiféricos: 3 produtos, R$ 1340,00\ntelas: 1 produtos, R$ 949,95\n' },
        { name: 'Nenhum', stdin: '1000\n', expected: 'Sem resultados\n' },
      ],
    },
    {
      id: 'exam-prog-ut11-p2',
      type: 'code',
      title: 'Vendas de tudo ou nada',
      prompt:
        'Complete o método `vender`, que registra uma venda de vários produtos para um cliente em uma **transação**. Para cada item (produto e unidades):\n\n1. Subtraia o estoque com `UPDATE produto SET estoque = estoque - ? WHERE id = ? AND estoque >= ?`. Se não modificar nenhuma linha (não há estoque suficiente), a venda inteira é **recusada**.\n2. Insira um pedido na tabela `pedido` (`cliente_id`, `produto_id`, `unidades`). Se o cliente não existir, a chave estrangeira lançará uma `SQLException`, e a venda também é recusada.\n\nSe for recusada, **nada** da venda deve ficar no banco de dados: devolva `false`. Se tudo der certo, confirme e devolva `true`. Deixe o autocommit ativado ao terminar.\n\nCada linha da entrada é uma venda: o cliente e depois pares de produto e unidades. A loja começa com 5 pedidos.\n\nPara a entrada:\n\n```text\n1 1 2 2 5\n2 3 1 4 9\n9 1 1\n```\n\nA saída é:\n\n```text\nVenda 1: aceita (2 itens)\nVenda 2: recusada\nVenda 3: recusada\nPedidos: 7\nEstoque: 1=10 2=35 3=5 4=3\n```',
      starter:
        VENDAS_MAIN +
        java`
    // Cada elemento de itens é { idProduto, unidades }
    static boolean vender(Connection con, int cliente, int[][] itens) throws SQLException {
        // Complete
        return false;
    }
` + fim,
      hint: 'Prepare as duas instruções dentro do `try`. No laço, se o `UPDATE` devolver 0, `rollback` e `return false`. Capture a `SQLException` para fazer `rollback` e devolver `false`. Ative de novo o autocommit no `finally`.',
      solution:
        VENDAS_MAIN +
        java`
    static boolean vender(Connection con, int cliente, int[][] itens) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement estoque = con.prepareStatement("UPDATE produto SET estoque = estoque - ? WHERE id = ? AND estoque >= ?");
             PreparedStatement pedido = con.prepareStatement("INSERT INTO pedido (cliente_id, produto_id, unidades) VALUES (?, ?, ?)")) {
            for (int[] item : itens) {
                estoque.setInt(1, item[1]);
                estoque.setInt(2, item[0]);
                estoque.setInt(3, item[1]);
                if (estoque.executeUpdate() == 0) {
                    con.rollback();
                    return false;
                }
                pedido.setInt(1, cliente);
                pedido.setInt(2, item[0]);
                pedido.setInt(3, item[1]);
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
` + fim,
      require: [
        { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Agrupe a venda em uma transação.' },
        { pattern: '\\.\\s*rollback\\s*\\(', message: 'Desfaça a venda com `rollback()` se algo falhar.' },
      ],
      tests: [
        { name: 'Aceita, sem estoque e cliente inexistente', stdin: '1 1 2 2 5\n2 3 1 4 9\n9 1 1\n', expected: 'Venda 1: aceita (2 itens)\nVenda 2: recusada\nVenda 3: recusada\nPedidos: 7\nEstoque: 1=10 2=35 3=5 4=3\n' },
        { name: 'Duas aceitas', stdin: '4 4 3\n3 3 5 1 12\n', expected: 'Venda 1: aceita (1 itens)\nVenda 2: aceita (2 itens)\nPedidos: 8\nEstoque: 1=0 2=40 3=0 4=0\n' },
      ],
    },
  ],
};
