import { java } from '../../_helpers.mjs';
import { CRIAR_LOJA } from '../../_loja.mjs';

const fim = '\n' + CRIAR_LOJA + '}\n';

const BANCO = java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:banco")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE conta (id INT PRIMARY KEY, titular VARCHAR(20), saldo DECIMAL(10,2) CHECK (saldo >= 0))");
                st.execute("INSERT INTO conta VALUES (1, 'Ada', 100), (2, 'Alan', 50), (3, 'Grace', 0)");
            }
            while (teclado.hasNextInt()) {
                int origem = teclado.nextInt(), destino = teclado.nextInt();
                double quantia = teclado.nextDouble();
                System.out.println(transferir(con, origem, destino, quantia) ? "feita" : "cancelada");
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT titular, saldo FROM conta ORDER BY id")) {
                while (rs.next()) System.out.printf("%s: %.2f%n", rs.getString(1), rs.getDouble(2));
            }
        }
    }
`;

const SERVIR_MAIN = java`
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
                int[][] itens = new int[p.length / 2][2];
                for (int i = 0; i < itens.length; i++) {
                    itens[i][0] = Integer.parseInt(p[2 * i]);
                    itens[i][1] = Integer.parseInt(p[2 * i + 1]);
                }
                System.out.println("Pedido " + n++ + ": " + (atender(con, itens) ? "atendido" : "sem estoque"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT id, estoque FROM produto WHERE id <= 4 ORDER BY id")) {
                StringBuilder sb = new StringBuilder("Estoque:");
                while (rs.next()) sb.append(' ').append(rs.getInt(1)).append('=').append(rs.getInt(2));
                System.out.println(sb);
            }
        }
    }
`;

export default [
  {
    id: 'transaccion-1',
    type: 'code',
    title: 'Uma transferência atômica',
    prompt:
      'Complete `transferir` para que mova dinheiro entre duas contas em uma **transação**: primeiro soma ao destino e depois subtrai da origem. A tabela tem um `CHECK (saldo >= 0)`, então se a origem não tiver saldo suficiente a subtração lança `SQLException`: nesse caso, desfaça **tudo** (inclusive a soma) com `rollback()` e devolva `false`. Se tudo der certo, `commit()` e devolva `true`. No final, deixe o autocommit ativado.\n\nCada linha da entrada é uma transferência: origem, destino e quantia.\n\nPara a entrada:\n\n```text\n1 2 30\n2 3 500\n```\n\nA saída é:\n\n```text\nfeita\ncancelada\nAda: 70,00\nAlan: 80,00\nGrace: 0,00\n```',
    starter:
      BANCO +
      java`
    static boolean transferir(Connection con, int origem, int destino, double quantia) throws SQLException {
        try (PreparedStatement somar = con.prepareStatement("UPDATE conta SET saldo = saldo + ? WHERE id = ?");
             PreparedStatement subtrair = con.prepareStatement("UPDATE conta SET saldo = saldo - ? WHERE id = ?")) {
            somar.setDouble(1, quantia);
            somar.setInt(2, destino);
            somar.executeUpdate();
            subtrair.setDouble(1, quantia);
            subtrair.setInt(2, origem);
            subtrair.executeUpdate();
            return true;
        } catch (SQLException e) {
            return false;
        }
    }
}
`,
    hint: 'Coloque `con.setAutoCommit(false);` antes do `try`, `con.commit();` antes do `return true`, `con.rollback();` no `catch` e `con.setAutoCommit(true);` em um `finally`.',
    solution:
      BANCO +
      java`
    static boolean transferir(Connection con, int origem, int destino, double quantia) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement somar = con.prepareStatement("UPDATE conta SET saldo = saldo + ? WHERE id = ?");
             PreparedStatement subtrair = con.prepareStatement("UPDATE conta SET saldo = saldo - ? WHERE id = ?")) {
            somar.setDouble(1, quantia);
            somar.setInt(2, destino);
            somar.executeUpdate();
            subtrair.setDouble(1, quantia);
            subtrair.setInt(2, origem);
            subtrair.executeUpdate();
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
      { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Desative o autocommit para começar a transação.' },
      { pattern: '\\.\\s*commit\\s*\\(', message: 'Confirme com `commit()` se tudo der certo.' },
      { pattern: '\\.\\s*rollback\\s*\\(', message: 'Desfaça com `rollback()` se algo falhar.' },
    ],
    tests: [
      { name: 'Uma certa e outra sem saldo', stdin: '1 2 30\n2 3 500\n', expected: 'feita\ncancelada\nAda: 70,00\nAlan: 80,00\nGrace: 0,00\n' },
      { name: 'Esvaziar uma conta e depois falhar', stdin: '2 3 50\n2 1 0,01\n3 1 50\n', expected: 'feita\ncancelada\nfeita\nAda: 150,00\nAlan: 0,00\nGrace: 0,00\n' },
    ],
  },
  {
    id: 'transaccion-2',
    type: 'code',
    title: 'Atender um pedido completo',
    prompt:
      'Um pedido de vários produtos só é atendido se houver estoque de **todos**. Complete `atender`: em uma transação, para cada item (produto e unidades) subtraia o estoque com `UPDATE produto SET estoque = estoque - ? WHERE id = ? AND estoque >= ?`. Se alguma atualização não modificar nenhuma linha (`executeUpdate()` devolve 0, porque não há estoque suficiente), desfaça tudo e devolva `false`. Se todas derem certo, confirme e devolva `true`.\n\nCada linha da entrada é um pedido: pares de produto e unidades.\n\nPara a entrada:\n\n```text\n1 2 2 10\n3 1 4 5\n```\n\nA saída é:\n\n```text\nPedido 1: atendido\nPedido 2: sem estoque\nEstoque: 1=10 2=30 3=5 4=3\n```\n\n(O segundo pedido pede 5 notebooks e só há 3, então o monitor também não é subtraído.)',
    starter:
      SERVIR_MAIN +
      java`
    // Cada elemento de itens é { idProduto, unidades }
    static boolean atender(Connection con, int[][] itens) throws SQLException {
        // Complete
        return false;
    }
` + fim,
    hint: '`con.setAutoCommit(false)`; em um `try` com o `PreparedStatement`, percorra os itens e, se `ps.executeUpdate() == 0`, `con.rollback(); return false;`. Depois do laço, `con.commit(); return true;`. No `catch`, `rollback`; no `finally`, ative de novo o autocommit.',
    solution:
      SERVIR_MAIN +
      java`
    static boolean atender(Connection con, int[][] itens) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement ps = con.prepareStatement("UPDATE produto SET estoque = estoque - ? WHERE id = ? AND estoque >= ?")) {
            for (int[] item : itens) {
                ps.setInt(1, item[1]);
                ps.setInt(2, item[0]);
                ps.setInt(3, item[1]);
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
` + fim,
    require: [
      { pattern: 'setAutoCommit\\s*\\(\\s*false\\s*\\)', message: 'Agrupe as atualizações em uma transação.' },
      { pattern: '\\.\\s*rollback\\s*\\(', message: 'Desfaça com `rollback()` se faltar estoque de algum produto.' },
    ],
    tests: [
      { name: 'Um atendido e outro não', stdin: '1 2 2 10\n3 1 4 5\n', expected: 'Pedido 1: atendido\nPedido 2: sem estoque\nEstoque: 1=10 2=30 3=5 4=3\n' },
      { name: 'Esgotar na medida', stdin: '4 3\n4 1\n', expected: 'Pedido 1: atendido\nPedido 2: sem estoque\nEstoque: 1=12 2=40 3=5 4=0\n' },
    ],
  },
  {
    id: 'transaccion-3',
    type: 'quiz',
    title: 'Atomicidade',
    prompt: 'O que a **atomicidade** de uma transação garante?',
    options: [
      'Que ela é muito rápida',
      'Que todas as suas operações são feitas, ou nenhuma',
      'Que ninguém mais pode usar o banco de dados',
      'Que os dados são criptografados',
    ],
    answer: 1,
    explanation: 'Se uma operação falhar, o `rollback` desfaz as anteriores da mesma transação.',
  },
  {
    id: 'transaccion-4',
    type: 'quiz',
    title: 'Autocommit',
    prompt: 'Com o autocommit ativado (padrão), o que acontece depois de cada `executeUpdate`?',
    options: [
      'Nada até que se chame `commit()`',
      'A mudança é confirmada imediatamente',
      'A mudança é desfeita ao fechar a conexão',
      'Abre-se uma transação nova que precisa ser confirmada',
    ],
    answer: 1,
    explanation: 'Cada instrução é a sua própria transação. Para agrupar várias, ele é desativado com `setAutoCommit(false)`.',
  },
  {
    id: 'transaccion-5',
    type: 'quiz',
    title: 'Esquecer o commit',
    prompt: 'Um programa faz `setAutoCommit(false)`, executa três `INSERT` e fecha a conexão sem chamar `commit()`. O que acontece com os dados?',
    options: [
      'Os três são salvos',
      'Não são salvos: a transação não foi confirmada',
      'Só o último é salvo',
      'São salvos em um arquivo temporário',
    ],
    answer: 1,
    explanation: 'Sem `commit()` as mudanças não são definitivas; ao fechar, a transação pendente é desfeita.',
  },
  {
    id: 'transaccion-6',
    type: 'quiz',
    title: 'Isolamento',
    prompt: 'Qual nível de isolamento faz as transações simultâneas se comportarem como se fossem executadas uma de cada vez?',
    options: ['`READ_UNCOMMITTED`', '`READ_COMMITTED`', '`REPEATABLE_READ`', '`SERIALIZABLE`'],
    answer: 3,
    explanation: 'É o mais seguro e também o mais lento, porque obriga a esperar com mais frequência.',
  },
];
