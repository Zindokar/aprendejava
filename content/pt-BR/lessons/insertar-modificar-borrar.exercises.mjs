import { java } from '../../_helpers.mjs';
import { CRIAR_LOJA } from '../../_loja.mjs';

const fim = '\n' + CRIAR_LOJA + '}\n';

const LISTAR = java`
    static void listar(Connection con) throws SQLException {
        try (Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT id, nome, preco, estoque FROM produto ORDER BY id")) {
            while (rs.next()) {
                System.out.printf("%d %s %.2f %d%n", rs.getInt(1), rs.getString(2), rs.getDouble(3), rs.getInt(4));
            }
        }
    }
`;

const LISTA_ORIGINAL = '1 Teclado 30,00 12\n2 Mouse 15,50 40\n3 Monitor 189,99 5\n4 Notebook 899,00 3\n5 Cabo HDMI 7,25 0\n6 Webcam 45,00 8\n';

export default [
  {
    id: 'modificar-1',
    type: 'code',
    title: 'Cadastrar um produto',
    prompt:
      'Complete o método `inserir`, que cadastra um produto com um `INSERT` e um `PreparedStatement`, e devolve o número de linhas inseridas. O `main` lê o produto (id, preço, estoque e nome, que pode ter espaços), o insere e lista a tabela.\n\nPara a entrada `7 12,5 20 Mousepad XL`:\n\n```text\nInseridas: 1\n...\n7 Mousepad XL 12,50 20\n```\n\n(Antes do novo aparecem os seis produtos da loja.)',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        int id = teclado.nextInt();
        double preco = teclado.nextDouble();
        int estoque = teclado.nextInt();
        String nome = teclado.nextLine().trim();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            System.out.println("Inseridas: " + inserir(con, id, nome, preco, estoque));
            listar(con);
        }
    }

    static int inserir(Connection con, int id, String nome, double preco, int estoque) throws SQLException {
        // Complete: a categoria do produto novo é "acessórios"
        return 0;
    }
` + LISTAR + fim,
    hint: '`INSERT INTO produto (id, nome, categoria, preco, estoque) VALUES (?, ?, \'acessórios\', ?, ?)` e devolva `ps.executeUpdate()`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        int id = teclado.nextInt();
        double preco = teclado.nextDouble();
        int estoque = teclado.nextInt();
        String nome = teclado.nextLine().trim();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            System.out.println("Inseridas: " + inserir(con, id, nome, preco, estoque));
            listar(con);
        }
    }

    static int inserir(Connection con, int id, String nome, double preco, int estoque) throws SQLException {
        String sql = "INSERT INTO produto (id, nome, categoria, preco, estoque) VALUES (?, ?, 'acessórios', ?, ?)";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setInt(1, id);
            ps.setString(2, nome);
            ps.setDouble(3, preco);
            ps.setInt(4, estoque);
            return ps.executeUpdate();
        }
    }
` + LISTAR + fim,
    require: [{ pattern: 'INSERT\\s+INTO\\s+produto', message: 'Insira com `INSERT INTO produto ...`.' }],
    tests: [
      {
        name: 'Mousepad',
        stdin: '7 12,5 20 Mousepad XL\n',
        expected: 'Inseridas: 1\n' + LISTA_ORIGINAL + '7 Mousepad XL 12,50 20\n',
      },
    ],
  },
  {
    id: 'modificar-2',
    type: 'code',
    title: 'Aumentar os preços de uma categoria',
    prompt:
      'Complete o método `aumentarPrecos`, que aumenta em uma porcentagem o preço de todos os produtos de uma categoria com **um único `UPDATE`**, e devolve quantos produtos foram modificados. O `main` lê a categoria e a porcentagem e lista a tabela.\n\nPara a entrada `periféricos 10`:\n\n```text\nModificados: 3\n1 Teclado 33,00 12\n2 Mouse 17,05 40\n3 Monitor 189,99 5\n4 Notebook 899,00 3\n5 Cabo HDMI 7,25 0\n6 Webcam 49,50 8\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String categoria = teclado.next();
        double porcentagem = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            System.out.println("Modificados: " + aumentarPrecos(con, categoria, porcentagem));
            listar(con);
        }
    }

    static int aumentarPrecos(Connection con, String categoria, double porcentagem) throws SQLException {
        // Complete
        return 0;
    }
` + LISTAR + fim,
    hint: '`UPDATE produto SET preco = preco * ? WHERE categoria = ?`, com `ps.setDouble(1, 1 + porcentagem / 100)`.',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        String categoria = teclado.next();
        double porcentagem = teclado.nextDouble();
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            System.out.println("Modificados: " + aumentarPrecos(con, categoria, porcentagem));
            listar(con);
        }
    }

    static int aumentarPrecos(Connection con, String categoria, double porcentagem) throws SQLException {
        try (PreparedStatement ps = con.prepareStatement("UPDATE produto SET preco = preco * ? WHERE categoria = ?")) {
            ps.setDouble(1, 1 + porcentagem / 100);
            ps.setString(2, categoria);
            return ps.executeUpdate();
        }
    }
` + LISTAR + fim,
    require: [{ pattern: 'UPDATE\\s+produto\\s+SET', message: 'Modifique com um `UPDATE produto SET ...`.' }],
    forbid: [{ pattern: 'while\\s*\\([^)]*next\\s*\\(\\s*\\)\\s*\\)[\\s\\S]*UPDATE', message: 'Faça isso com um único `UPDATE`, sem percorrer as linhas.' }],
    tests: [
      { name: 'Periféricos +10 %', stdin: 'periféricos 10\n', expected: 'Modificados: 3\n1 Teclado 33,00 12\n2 Mouse 17,05 40\n3 Monitor 189,99 5\n4 Notebook 899,00 3\n5 Cabo HDMI 7,25 0\n6 Webcam 49,50 8\n' },
      { name: 'Categoria inexistente', stdin: 'brinquedos 50\n', expected: 'Modificados: 0\n' + LISTA_ORIGINAL },
    ],
  },
  {
    id: 'modificar-3',
    type: 'code',
    title: 'Um pedido novo e o seu id',
    prompt:
      'Complete `criarPedido`: insira um pedido (cliente, produto e unidades) e devolva o **id atribuído pelo banco de dados** (a coluna `id` de `pedido` é `AUTO_INCREMENT`). Use `Statement.RETURN_GENERATED_KEYS` e `getGeneratedKeys()`. Se o cliente ou o produto não existirem, o banco de dados lançará uma exceção por causa da chave estrangeira: capture-a no `main`, que já faz isso.\n\nA loja já tem 5 pedidos. Para a entrada `2 4 1 9 1 1` (dois pedidos: cliente 2, produto 4, 1 unidade; e cliente 9, que não existe):\n\n```text\nPedido 6 criado\nNão foi possível criar o pedido\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            while (teclado.hasNextInt()) {
                int cliente = teclado.nextInt(), produto = teclado.nextInt(), unidades = teclado.nextInt();
                try {
                    System.out.println("Pedido " + criarPedido(con, cliente, produto, unidades) + " criado");
                } catch (SQLException e) {
                    System.out.println("Não foi possível criar o pedido");
                }
            }
        }
    }

    static int criarPedido(Connection con, int cliente, int produto, int unidades) throws SQLException {
        // Complete
        return 0;
    }
` + fim,
    hint: '`con.prepareStatement("INSERT INTO pedido (cliente_id, produto_id, unidades) VALUES (?, ?, ?)", Statement.RETURN_GENERATED_KEYS)`; depois de `executeUpdate()`, `ResultSet chaves = ps.getGeneratedKeys(); chaves.next(); return chaves.getInt(1);`',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            while (teclado.hasNextInt()) {
                int cliente = teclado.nextInt(), produto = teclado.nextInt(), unidades = teclado.nextInt();
                try {
                    System.out.println("Pedido " + criarPedido(con, cliente, produto, unidades) + " criado");
                } catch (SQLException e) {
                    System.out.println("Não foi possível criar o pedido");
                }
            }
        }
    }

    static int criarPedido(Connection con, int cliente, int produto, int unidades) throws SQLException {
        String sql = "INSERT INTO pedido (cliente_id, produto_id, unidades) VALUES (?, ?, ?)";
        try (PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setInt(1, cliente);
            ps.setInt(2, produto);
            ps.setInt(3, unidades);
            ps.executeUpdate();
            try (ResultSet chaves = ps.getGeneratedKeys()) {
                chaves.next();
                return chaves.getInt(1);
            }
        }
    }
` + fim,
    require: [{ pattern: 'getGeneratedKeys\\s*\\(', message: 'Leia o id atribuído com `getGeneratedKeys()`.' }],
    tests: [
      { name: 'Um válido e outro não', stdin: '2 4 1 9 1 1\n', expected: 'Pedido 6 criado\nNão foi possível criar o pedido\n' },
      { name: 'Dois seguidos', stdin: '1 2 5 4 6 1\n', expected: 'Pedido 6 criado\nPedido 7 criado\n' },
    ],
  },
  {
    id: 'modificar-4',
    type: 'code',
    title: 'Apagar com cuidado',
    prompt:
      'Complete `apagarCliente`: apague o cliente com esse id e devolva `true` se ele foi apagado. Mas um cliente com pedidos não pode ser apagado (a chave estrangeira impede): nesse caso, capture a `SQLException` e devolva `false`. Se o id não existir, `executeUpdate` devolve 0: devolva também `false`.\n\nPara a entrada `4 1 99`:\n\n```text\nCliente 4: apagado\nCliente 1: não apagado\nCliente 99: não apagado\nRestam 3 clientes\n```',
    starter:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            while (teclado.hasNextInt()) {
                int id = teclado.nextInt();
                System.out.println("Cliente " + id + ": " + (apagarCliente(con, id) ? "apagado" : "não apagado"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM cliente")) {
                rs.next();
                System.out.println("Restam " + rs.getInt(1) + " clientes");
            }
        }
    }

    static boolean apagarCliente(Connection con, int id) {
        // Complete
        return false;
    }
` + fim,
    hint: '`try (PreparedStatement ps = con.prepareStatement("DELETE FROM cliente WHERE id = ?")) { ps.setInt(1, id); return ps.executeUpdate() > 0; } catch (SQLException e) { return false; }`',
    solution:
      java`
import java.sql.*;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            while (teclado.hasNextInt()) {
                int id = teclado.nextInt();
                System.out.println("Cliente " + id + ": " + (apagarCliente(con, id) ? "apagado" : "não apagado"));
            }
            try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM cliente")) {
                rs.next();
                System.out.println("Restam " + rs.getInt(1) + " clientes");
            }
        }
    }

    static boolean apagarCliente(Connection con, int id) {
        try (PreparedStatement ps = con.prepareStatement("DELETE FROM cliente WHERE id = ?")) {
            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            return false;
        }
    }
` + fim,
    require: [{ pattern: 'DELETE\\s+FROM\\s+cliente\\s+WHERE', message: 'Apague com `DELETE FROM cliente WHERE id = ?`.' }],
    tests: [
      { name: 'Sem pedidos, com pedidos e inexistente', stdin: '4 1 99\n', expected: 'Cliente 4: apagado\nCliente 1: não apagado\nCliente 99: não apagado\nRestam 3 clientes\n' },
      { name: 'Nada para apagar', stdin: '\n', expected: 'Restam 4 clientes\n' },
    ],
  },
  {
    id: 'modificar-5',
    type: 'quiz',
    title: 'O que executeUpdate devolve',
    prompt: 'O que `executeUpdate()` devolve depois de um `DELETE FROM produto WHERE estoque = 0`?',
    options: ['Um `ResultSet` com as linhas apagadas', 'O número de linhas apagadas', '`true` se deu certo', 'Nada: é `void`'],
    answer: 1,
    explanation: 'Se não havia nenhuma linha que cumprisse o `WHERE`, devolve 0.',
  },
  {
    id: 'modificar-6',
    type: 'quiz',
    title: 'Sem WHERE',
    prompt: 'O que `UPDATE produto SET estoque = 0` faz?',
    options: ['Não compila', 'Zera o estoque do primeiro produto', 'Zera o estoque de todos os produtos', 'Lança uma exceção por falta de WHERE'],
    answer: 2,
    explanation: 'Sem `WHERE`, `UPDATE` e `DELETE` afetam todas as linhas. É um erro clássico e muito perigoso.',
  },
];
