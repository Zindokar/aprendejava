import { java } from '../../_helpers.mjs';
import { CRIAR_LOJA } from '../../_loja.mjs';

const fim = '\n' + CRIAR_LOJA + '}\n';

const COMUM = java`
record Cliente(int id, String nome, String cidade) { }

interface ClienteDao {
    Optional<Cliente> buscarPorId(int id);
    List<Cliente> listarPorCidade(String cidade);
    void inserir(Cliente c);
    boolean apagar(int id);
}
`;

const MAIN_DAO = java`
import java.sql.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);
            ClienteDao dao = new ClienteDaoJdbc(con);

            while (teclado.hasNext()) {
                String ordem = teclado.next();
                switch (ordem) {
                    case "buscar" -> System.out.println(dao.buscarPorId(teclado.nextInt()).map(Cliente::nome).orElse("não existe"));
                    case "cidade" -> System.out.println(dao.listarPorCidade(teclado.next()).stream().map(Cliente::nome).toList());
                    case "cadastrar" -> {
                        dao.inserir(new Cliente(teclado.nextInt(), teclado.next(), teclado.next()));
                        System.out.println("cadastro feito");
                    }
                    case "excluir" -> System.out.println(dao.apagar(teclado.nextInt()) ? "exclusão feita" : "não é possível excluir");
                    default -> System.out.println("ordem desconhecida");
                }
            }
        }
    }
`;

const MAIN_MEMORIA = java`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ClienteDao dao = new ClienteDaoMemoria();
        while (teclado.hasNextInt()) {
            dao.inserir(new Cliente(teclado.nextInt(), teclado.next(), teclado.next()));
        }
        Fidelizacao servico = new Fidelizacao(dao);

        System.out.println("Salvador: " + dao.listarPorCidade("Salvador").stream().map(Cliente::nome).toList());
        System.out.println("Cartão para Grace: " + servico.podeTerCartao(3));
        System.out.println("Cartão para Linus: " + servico.podeTerCartao(4));
        System.out.println("Apagado 2: " + dao.apagar(2));
        System.out.println("Recife: " + dao.listarPorCidade("Recife").stream().map(Cliente::nome).toList());
    }
}
`;

export default [
  {
    id: 'dao-1',
    type: 'code',
    title: 'Um DAO de clientes',
    prompt:
      'Complete a classe `ClienteDaoJdbc`, que implementa a interface `ClienteDao` com JDBC:\n\n- `buscarPorId`: um `Optional` com o cliente, ou vazio se ele não existir.\n- `listarPorCidade`: os clientes dessa cidade, ordenados por nome.\n- `inserir`: cadastra o cliente.\n- `apagar`: apaga-o e devolve `true`; se ele não existir ou tiver pedidos (a chave estrangeira impede), devolve `false`.\n\nUse sempre `PreparedStatement`. Para não repetir código, escreva um método privado que converta a linha atual do `ResultSet` em um `Cliente`. Envolva as `SQLException` de `buscarPorId`, `listarPorCidade` e `inserir` em uma `RuntimeException`.\n\nO `main` (já escrito) executa as ordens da entrada.\n\nPara a entrada:\n\n```text\nbuscar 2\nbuscar 9\ncidade Salvador\ncadastrar 5 Margaret Salvador\ncidade Salvador\nexcluir 1\nexcluir 5\n```\n\nA saída é:\n\n```text\nAlan\nnão existe\n[Ada, Grace]\ncadastro feito\n[Ada, Grace, Margaret]\nnão é possível excluir\nexclusão feita\n```',
    starter:
      MAIN_DAO + fim + COMUM +
      java`
class ClienteDaoJdbc implements ClienteDao {
    private final Connection con;

    ClienteDaoJdbc(Connection con) {
        this.con = con;
    }

    @Override
    public Optional<Cliente> buscarPorId(int id) {
        return Optional.empty();
    }

    @Override
    public List<Cliente> listarPorCidade(String cidade) {
        return new ArrayList<>();
    }

    @Override
    public void inserir(Cliente c) {
    }

    @Override
    public boolean apagar(int id) {
        return false;
    }
}
`,
    hint: 'O método auxiliar: `private Cliente paraCliente(ResultSet rs) throws SQLException { return new Cliente(rs.getInt("id"), rs.getString("nome"), rs.getString("cidade")); }`. Em `buscarPorId`: `return rs.next() ? Optional.of(paraCliente(rs)) : Optional.empty();`',
    solution:
      MAIN_DAO + fim + COMUM +
      java`
class ClienteDaoJdbc implements ClienteDao {
    private final Connection con;

    ClienteDaoJdbc(Connection con) {
        this.con = con;
    }

    private Cliente paraCliente(ResultSet rs) throws SQLException {
        return new Cliente(rs.getInt("id"), rs.getString("nome"), rs.getString("cidade"));
    }

    @Override
    public Optional<Cliente> buscarPorId(int id) {
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM cliente WHERE id = ?")) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? Optional.of(paraCliente(rs)) : Optional.empty();
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erro ao buscar o cliente " + id, e);
        }
    }

    @Override
    public List<Cliente> listarPorCidade(String cidade) {
        List<Cliente> lista = new ArrayList<>();
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM cliente WHERE cidade = ? ORDER BY nome")) {
            ps.setString(1, cidade);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) lista.add(paraCliente(rs));
            }
            return lista;
        } catch (SQLException e) {
            throw new RuntimeException("Erro ao listar os clientes de " + cidade, e);
        }
    }

    @Override
    public void inserir(Cliente c) {
        try (PreparedStatement ps = con.prepareStatement("INSERT INTO cliente VALUES (?, ?, ?)")) {
            ps.setInt(1, c.id());
            ps.setString(2, c.nome());
            ps.setString(3, c.cidade());
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Erro ao inserir " + c, e);
        }
    }

    @Override
    public boolean apagar(int id) {
        try (PreparedStatement ps = con.prepareStatement("DELETE FROM cliente WHERE id = ?")) {
            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            return false;
        }
    }
}
`,
    require: [
      { pattern: 'private\\s+Cliente\\s+\\w+\\s*\\(\\s*ResultSet\\s+\\w+\\s*\\)', message: 'Escreva um método privado que converta uma linha do `ResultSet` em um `Cliente`.' },
      { pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Use `PreparedStatement`.' },
    ],
    tests: [
      {
        name: 'Todas as operações',
        stdin: 'buscar 2\nbuscar 9\ncidade Salvador\ncadastrar 5 Margaret Salvador\ncidade Salvador\nexcluir 1\nexcluir 5\n',
        expected: 'Alan\nnão existe\n[Ada, Grace]\ncadastro feito\n[Ada, Grace, Margaret]\nnão é possível excluir\nexclusão feita\n',
      },
      { name: 'Cidade sem clientes e exclusão inexistente', stdin: 'cidade Manaus\nexcluir 42\nbuscar 4\n', expected: '[]\nnão é possível excluir\nLinus\n' },
    ],
  },
  {
    id: 'dao-2',
    type: 'code',
    title: 'O mesmo programa, sem banco de dados',
    prompt:
      'A grande vantagem do DAO é que a lógica não depende do banco de dados. Escreva `ClienteDaoMemoria`, outra implementação de `ClienteDao` que guarda os clientes em um `Map<Integer, Cliente>` (um `TreeMap`), sem SQL. O serviço `Fidelizacao` (já escrito) só conhece a interface, e o `main` o usa com o seu DAO na memória.\n\n`apagar` devolve `true` se o cliente existia. `listarPorCidade` os devolve ordenados por nome.\n\nPara a entrada:\n\n```text\n1 Ada Salvador\n2 Alan Recife\n3 Grace Salvador\n```\n\nA saída é:\n\n```text\nSalvador: [Ada, Grace]\nCartão para Grace: sim\nCartão para Linus: não existe\nApagado 2: true\nRecife: []\n```',
    starter:
      MAIN_MEMORIA +
      java`
// Lógica de negócio: não sabe nada de como os clientes são guardados
class Fidelizacao {
    private final ClienteDao clientes;

    Fidelizacao(ClienteDao clientes) {
        this.clientes = clientes;
    }

    String podeTerCartao(int id) {
        return clientes.buscarPorId(id)
                .map(c -> c.cidade().equals("Salvador") ? "sim" : "não")
                .orElse("não existe");
    }
}
` + COMUM + java`
// Escreva aqui ClienteDaoMemoria
`,
    hint: '`private final Map<Integer, Cliente> dados = new TreeMap<>();`. `buscarPorId`: `Optional.ofNullable(dados.get(id))`. `apagar`: `dados.remove(id) != null`. `listarPorCidade`: um stream com `filter` e `sorted(Comparator.comparing(Cliente::nome))`.',
    solution:
      MAIN_MEMORIA +
      java`
class Fidelizacao {
    private final ClienteDao clientes;

    Fidelizacao(ClienteDao clientes) {
        this.clientes = clientes;
    }

    String podeTerCartao(int id) {
        return clientes.buscarPorId(id)
                .map(c -> c.cidade().equals("Salvador") ? "sim" : "não")
                .orElse("não existe");
    }
}
` + COMUM + java`
class ClienteDaoMemoria implements ClienteDao {
    private final Map<Integer, Cliente> dados = new TreeMap<>();

    @Override
    public Optional<Cliente> buscarPorId(int id) {
        return Optional.ofNullable(dados.get(id));
    }

    @Override
    public List<Cliente> listarPorCidade(String cidade) {
        return dados.values().stream()
                .filter(c -> c.cidade().equals(cidade))
                .sorted(Comparator.comparing(Cliente::nome))
                .toList();
    }

    @Override
    public void inserir(Cliente c) {
        dados.put(c.id(), c);
    }

    @Override
    public boolean apagar(int id) {
        return dados.remove(id) != null;
    }
}
`,
    require: [{ pattern: 'class\\s+ClienteDaoMemoria\\s+implements\\s+ClienteDao', message: '`ClienteDaoMemoria` deve implementar `ClienteDao`.' }],
    forbid: [{ pattern: 'java\\.sql|Connection|ResultSet', message: 'Esta implementação não usa banco de dados.' }],
    tests: [
      { name: 'Três clientes', stdin: '1 Ada Salvador\n2 Alan Recife\n3 Grace Salvador\n', expected: 'Salvador: [Ada, Grace]\nCartão para Grace: sim\nCartão para Linus: não existe\nApagado 2: true\nRecife: []\n' },
      { name: 'Outros dados', stdin: '3 Zoe Recife\n2 Alan Recife\n', expected: 'Salvador: []\nCartão para Grace: não\nCartão para Linus: não existe\nApagado 2: true\nRecife: [Zoe]\n' },
    ],
  },
  {
    id: 'dao-3',
    type: 'quiz',
    title: 'O que é um DAO',
    prompt: 'Qual é a responsabilidade de um DAO?',
    options: [
      'Mostrar os dados ao usuário',
      'Concentrar todo o acesso aos dados de uma entidade, escondendo o SQL do resto do programa',
      'Aplicar as regras de negócio',
      'Criar as tabelas do banco de dados',
    ],
    answer: 1,
    explanation: 'As regras de negócio vão no serviço; a apresentação, na interface.',
  },
  {
    id: 'dao-4',
    type: 'quiz',
    title: 'Por que uma interface',
    prompt: 'Por que o serviço recebe um `ProdutoDao` (interface) e não um `ProdutoDaoJdbc`?',
    options: [
      'Porque as interfaces são mais rápidas',
      'Para poder trocar a implementação (JDBC, JPA, memória para os testes) sem modificar o serviço',
      'Porque Java não permite usar classes como parâmetros',
      'Para que o DAO não tenha atributos',
    ],
    answer: 1,
    explanation: 'É o polimorfismo da UT7 aplicado ao design em camadas.',
  },
  {
    id: 'dao-5',
    type: 'quiz',
    title: 'CRUD',
    prompt: 'O que significa a sigla CRUD?',
    options: ['Copiar, Recuperar, Unir, Duplicar', 'Criar, Ler, Atualizar, Apagar', 'Conectar, Revisar, Usar, Desconectar', 'Cliente, Recurso, Usuário, Dado'],
    answer: 1,
    explanation: '*Create*, *Read*, *Update*, *Delete*: as quatro operações básicas sobre os dados.',
  },
  {
    id: 'dao-6',
    type: 'quiz',
    title: 'Optional',
    prompt: 'Por que `buscarPorId` devolve `Optional<Produto>` em vez de `Produto`?',
    options: [
      'Porque é obrigatório no JDBC',
      'Para deixar explícito que o produto pode não existir, em vez de devolver `null`',
      'Para que a consulta seja mais rápida',
      'Porque records não podem ser devolvidos',
    ],
    answer: 1,
    explanation: 'Quem chama é obrigado a pensar no caso vazio, com `orElse`, `map`, `isPresent`…',
  },
];
