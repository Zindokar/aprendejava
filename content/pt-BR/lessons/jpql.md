`em.find` recupera um objeto pela sua chave primária, mas quase sempre é preciso buscar por outros critérios: os produtos de uma categoria, os clientes de uma cidade, o total de vendas de cada cliente. Para isso o JPA tem a sua própria linguagem de consultas, a **JPQL** (*Jakarta Persistence Query Language*): ela se parece muito com SQL, mas trabalha sobre **objetos e os seus atributos**, não sobre tabelas e colunas. É a herdeira da OQL dos bancos de dados orientados a objetos.

## SQL em comparação com JPQL

```sql
-- SQL: tabelas e colunas
SELECT p.* FROM produto p WHERE p.preco < 50 ORDER BY p.nome
```

```text
-- JPQL: entidades e atributos
SELECT p FROM Produto p WHERE p.preco < 50 ORDER BY p.nome
```

- Consulta-se a **entidade** (`Produto`, com o nome da classe) e os seus **atributos** (`p.preco`, como no Java).
- O resultado são **objetos** `Produto`, não linhas.
- O Hibernate traduz a consulta para o SQL do gerenciador usado: a mesma consulta serve para H2, MySQL ou Oracle.

## Executar uma consulta

```java
TypedQuery<Produto> q = em.createQuery(
        "SELECT p FROM Produto p WHERE p.categoria = :cat AND p.preco <= :max ORDER BY p.preco", Produto.class);
q.setParameter("cat", "periféricos");
q.setParameter("max", 40.0);
List<Produto> baratos = q.getResultList();
```

| Método | Devolve |
| --- | --- |
| `getResultList()` | Uma `List` com todos os resultados (vazia se não houver nenhum) |
| `getSingleResult()` | Um único resultado; lança exceção se não houver exatamente um |
| `getResultStream()` | Um `Stream` (UT9) |
| `setMaxResults(n)` / `setFirstResult(n)` | Limita os resultados (para paginar) |

Os **parâmetros com nome** (`:cat`) cumprem a mesma função que os `?` do `PreparedStatement`: separam os dados do código, e protegem igualmente contra a injeção. Nunca concatene dados em uma consulta JPQL.

## Navegar pelos relacionamentos

A grande vantagem da JPQL é que se **navega pelos atributos** como no Java, também por meio de relacionamentos e tipos estruturados:

```text
SELECT p FROM Pedido p WHERE p.cliente.endereco.cidade = 'Salvador'
```

O Hibernate gera os `JOIN` necessários. Para percorrer coleções (`cliente.pedidos`) usa-se `JOIN` explícito:

```text
SELECT c FROM Cliente c JOIN c.pedidos p WHERE p.valor > 100
SELECT DISTINCT c FROM Cliente c JOIN c.pedidos p
```

## Projeções e agregações

Não é preciso trazer objetos completos: é possível pedir atributos soltos ou cálculos, com as funções de sempre (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) e `GROUP BY` / `HAVING`:

```java-run
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("loja")
                .managedClass(Cliente.class)
                .managedClass(Pedido.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:loja")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                Cliente ada = new Cliente("Ada", "Salvador");
                ada.adicionar(new Pedido("Teclado", 30));
                ada.adicionar(new Pedido("Monitor", 189.99));
                Cliente alan = new Cliente("Alan", "Recife");
                alan.adicionar(new Pedido("Mouse", 15.5));
                em.persist(ada);
                em.persist(alan);
                em.persist(new Cliente("Grace", "Salvador"));     // sem pedidos
            });

            try (EntityManager em = emf.createEntityManager()) {
                // Objetos completos, com um parâmetro
                List<Cliente> deSalvador = em.createQuery(
                        "SELECT c FROM Cliente c WHERE c.cidade = :cidade ORDER BY c.nome", Cliente.class)
                        .setParameter("cidade", "Salvador")
                        .getResultList();
                System.out.println("De Salvador: " + deSalvador.stream().map(Cliente::getNome).toList());

                // Um único valor
                Double total = em.createQuery("SELECT SUM(p.valor) FROM Pedido p", Double.class).getSingleResult();
                System.out.println("Total vendido: " + total);

                // Agrupar: um record por linha com «constructor expression»
                List<Resumo> resumo = em.createQuery("""
                        SELECT new Resumo(c.nome, COUNT(p), SUM(p.valor))
                        FROM Cliente c JOIN c.pedidos p
                        GROUP BY c.nome
                        ORDER BY SUM(p.valor) DESC
                        """, Resumo.class).getResultList();
                resumo.forEach(System.out::println);

                // Clientes sem pedidos
                List<String> semPedidos = em.createQuery(
                        "SELECT c.nome FROM Cliente c WHERE c.pedidos IS EMPTY", String.class).getResultList();
                System.out.println("Sem pedidos: " + semPedidos);
            }
        }
    }
}

record Resumo(String cliente, long pedidos, double total) { }

@Entity
class Cliente {
    @Id @GeneratedValue private Long id;
    private String nome;
    private String cidade;
    @OneToMany(mappedBy = "cliente", cascade = CascadeType.ALL)
    private List<Pedido> pedidos = new ArrayList<>();

    protected Cliente() { }
    Cliente(String nome, String cidade) { this.nome = nome; this.cidade = cidade; }
    void adicionar(Pedido p) { pedidos.add(p); p.setCliente(this); }
    String getNome() { return nome; }
}

@Entity
class Pedido {
    @Id @GeneratedValue private Long id;
    private String produto;
    private double valor;
    @ManyToOne private Cliente cliente;

    protected Pedido() { }
    Pedido(String produto, double valor) { this.produto = produto; this.valor = valor; }
    void setCliente(Cliente cliente) { this.cliente = cliente; }
}
```

- **`SELECT new Resumo(...)`** cria um objeto por linha chamando o seu construtor: uma forma cômoda de recolher consultas com agregações. Com um record fica perfeito.
- **`IS EMPTY`** pergunta se uma coleção está vazia, algo que em SQL exige uma subconsulta ou um `LEFT JOIN`.

## Modificar e apagar em bloco

Para mudar ou apagar muitos objetos de uma vez, sem carregá-los um por um, a JPQL aceita `UPDATE` e `DELETE` (dentro de uma transação):

```java
int remarcados = em.createQuery("UPDATE Produto p SET p.preco = p.preco * 0.9 WHERE p.categoria = :cat")
        .setParameter("cat", "periféricos")
        .executeUpdate();
```

Atenção: essas operações vão direto para o banco de dados e **não atualizam** os objetos que já estiverem carregados no contexto de persistência. Convém fazer `em.clear()` depois.

## Outras formas de consultar

- **Consultas nomeadas** (`@NamedQuery`): consultas JPQL declaradas na própria entidade, que são verificadas ao iniciar.
- **API Criteria**: construir a consulta com objetos e métodos em vez de texto, útil quando os filtros dependem do que o usuário escolher.
- **SQL nativo** (`em.createNativeQuery`): para o que a JPQL não permite. Perde-se a independência do gerenciador.

> **Atenção:** Na JPQL usam-se os nomes da **classe e dos seus atributos**, com as suas maiúsculas: `Produto` e `p.preco`, não `produto` nem `p.PRECO`. Um erro de nome é detectado ao executar a consulta (`IllegalArgumentException`), não ao compilar.

> **Moka:** A JPQL deixa você perguntar ao banco de dados em termos dos seus objetos. Se você sabe percorrer as suas classes com pontos no Java, já sabe escrever metade de qualquer consulta.
