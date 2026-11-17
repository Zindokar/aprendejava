Se o código JDBC estiver espalhado por todo o programa, misturado com a lógica de negócio e com a interface, qualquer mudança no banco de dados obriga a procurar consultas por toda parte, e é impossível testar a lógica sem um banco de dados. O padrão **DAO** (*Data Access Object*) põe ordem: **todo o acesso aos dados de uma entidade fica concentrado em uma classe**, e o resto do programa trabalha só com objetos.

## A ideia

```plantuml
allowmixing
rectangle "Interface do usuário\n(console, janela, web)" as UI
rectangle "Lógica de negócio\n(serviços: regras, cálculos)" as LN
interface ProdutoDao
class ProdutoDaoJdbc
class ProdutoDaoMemoria
database "Banco de dados" as BD
UI --> LN
LN --> ProdutoDao : usa objetos Produto\ne a interface
ProdutoDao <|.. ProdutoDaoJdbc
ProdutoDao <|.. ProdutoDaoMemoria
ProdutoDaoJdbc --> BD : SQL (JDBC)
note bottom of ProdutoDaoMemoria : para os testes
```

O padrão tem três peças:

- **A entidade**: uma classe ou record com os dados de uma linha (`Produto`). Não sabe nada de SQL.
- **A interface DAO**: as operações disponíveis, expressas com objetos (`ProdutoDao`).
- **A implementação**: a classe que faz o trabalho com JDBC (`ProdutoDaoJdbc`). É o **único** lugar onde há SQL de produtos.

É o princípio da **separação em camadas** que você viu com o modelo-visão-controlador da UT10: cada camada só conhece a de baixo, e por meio de uma interface.

## A interface

As operações típicas são conhecidas como **CRUD**: *Create*, *Read*, *Update*, *Delete*.

```java
public interface ProdutoDao {
    Optional<Produto> buscarPorId(int id);
    List<Produto> listar();
    List<Produto> listarPorCategoria(String categoria);
    void inserir(Produto p);
    boolean atualizar(Produto p);
    boolean apagar(int id);
}
```

`buscarPorId` devolve um **`Optional`** (UT9): assim fica claro que o produto pode não existir, sem devolver `null`.

## A implementação com JDBC

```java-run
import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE produto (id INT PRIMARY KEY, nome VARCHAR(40), preco DECIMAL(8,2), estoque INT)");
            }

            ProdutoDao dao = new ProdutoDaoJdbc(con);         // o resto do programa só vê a interface
            dao.inserir(new Produto(1, "Teclado", 30, 12));
            dao.inserir(new Produto(2, "Mouse", 15.5, 40));
            dao.atualizar(new Produto(2, "Mouse sem fio", 19.9, 40));

            System.out.println(dao.listar());
            System.out.println(dao.buscarPorId(2).map(Produto::nome).orElse("não existe"));
            System.out.println(dao.buscarPorId(7).map(Produto::nome).orElse("não existe"));
        }
    }
}

record Produto(int id, String nome, double preco, int estoque) { }

interface ProdutoDao {
    Optional<Produto> buscarPorId(int id);
    List<Produto> listar();
    void inserir(Produto p);
    boolean atualizar(Produto p);
}

class ProdutoDaoJdbc implements ProdutoDao {
    private final Connection con;

    ProdutoDaoJdbc(Connection con) {
        this.con = con;
    }

    // Converte a linha atual do ResultSet em um objeto
    private Produto paraProduto(ResultSet rs) throws SQLException {
        return new Produto(rs.getInt("id"), rs.getString("nome"), rs.getDouble("preco"), rs.getInt("estoque"));
    }

    @Override
    public Optional<Produto> buscarPorId(int id) {
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM produto WHERE id = ?")) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? Optional.of(paraProduto(rs)) : Optional.empty();
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erro ao buscar o produto " + id, e);
        }
    }

    @Override
    public List<Produto> listar() {
        List<Produto> lista = new ArrayList<>();
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT * FROM produto ORDER BY id")) {
            while (rs.next()) lista.add(paraProduto(rs));
            return lista;
        } catch (SQLException e) {
            throw new RuntimeException("Erro ao listar os produtos", e);
        }
    }

    @Override
    public void inserir(Produto p) {
        try (PreparedStatement ps = con.prepareStatement("INSERT INTO produto VALUES (?, ?, ?, ?)")) {
            ps.setInt(1, p.id());
            ps.setString(2, p.nome());
            ps.setDouble(3, p.preco());
            ps.setInt(4, p.estoque());
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Erro ao inserir " + p, e);
        }
    }

    @Override
    public boolean atualizar(Produto p) {
        try (PreparedStatement ps = con.prepareStatement("UPDATE produto SET nome = ?, preco = ?, estoque = ? WHERE id = ?")) {
            ps.setString(1, p.nome());
            ps.setDouble(2, p.preco());
            ps.setInt(3, p.estoque());
            ps.setInt(4, p.id());
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            throw new RuntimeException("Erro ao atualizar " + p, e);
        }
    }
}
```

Repare em duas decisões de design:

- O método privado **`paraProduto`** converte uma linha em objeto: a correspondência entre colunas e atributos fica em um único lugar.
- As `SQLException` são **envolvidas** em uma exceção unchecked com uma mensagem clara (encadeando a original como causa, UT8). Assim, quem usa o DAO não é obrigado a saber nada de SQL. Outra opção comum é criar uma exceção própria, `DadosException`.

## As vantagens

- **Um único lugar para o SQL** de cada entidade: se a tabela mudar, muda-se o DAO e nada mais.
- **A lógica não depende do banco de dados**: um serviço que calcula um desconto recebe um `ProdutoDao` e não sabe se por trás há MySQL, H2 ou uma lista na memória.
- **É possível testar sem banco de dados**: nos testes unitários (UT3 de Ambientes), passa-se ao serviço uma implementação do DAO na memória.
- **É possível trocar de tecnologia**: o DAO com JDBC pode ser substituído por outro com JPA (a próxima unidade) sem mexer no resto do programa.

```java
class ProdutoDaoMemoria implements ProdutoDao {
    private final Map<Integer, Produto> dados = new TreeMap<>();

    public Optional<Produto> buscarPorId(int id) { return Optional.ofNullable(dados.get(id)); }
    public List<Produto> listar() { return new ArrayList<>(dados.values()); }
    public void inserir(Produto p) { dados.put(p.id(), p); }
    public boolean atualizar(Produto p) { return dados.replace(p.id(), p) != null; }
}
```

## O serviço

Acima do DAO, uma classe de **serviço** contém as regras de negócio e usa um ou vários DAO. É ela que a interface do usuário chamaria:

```java
class LojaServico {
    private final ProdutoDao produtos;

    LojaServico(ProdutoDao produtos) {            // recebe a interface, não a implementação
        this.produtos = produtos;
    }

    boolean repor(int id, int unidades) {
        return produtos.buscarPorId(id)
                .map(p -> produtos.atualizar(new Produto(p.id(), p.nome(), p.preco(), p.estoque() + unidades)))
                .orElse(false);
    }
}
```

Receber o DAO no construtor em vez de criá-lo dentro se chama **injeção de dependências**, e é a base de frameworks como o Spring, que você usará no segundo ano.

> **Atenção:** Um DAO não deveria conter regras de negócio («não se pode vender se o cliente estiver devendo»): só guardar e recuperar dados. As regras vão no serviço. Se você misturar as duas coisas, perde metade das vantagens do padrão.

> **Moka:** O resto do programa deveria poder viver sem saber que o SQL existe. Se em uma classe da interface do usuário você vir um `ResultSet`, está faltando um DAO.
