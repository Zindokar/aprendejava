Os objetos de um programa se relacionam: um pedido pertence a um cliente, um cliente tem muitos pedidos, um endereço faz parte de um cliente. São as associações e composições que você desenhou nos diagramas de classes de Ambientes de Desenvolvimento. O JPA permite guardar esses relacionamentos tal como são, com anotações, e cuida das chaves estrangeiras e dos `JOIN`.

## Muitos para um: @ManyToOne

Muitos pedidos pertencem a um mesmo cliente. No Java, o `Pedido` tem um atributo `Cliente`; no banco de dados, a tabela `pedido` tem uma coluna `cliente_id` com uma chave estrangeira:

```java
@Entity
class Pedido {
    @Id @GeneratedValue private Long id;
    private String produto;
    private double valor;

    @ManyToOne
    private Cliente cliente;          // na tabela: coluna cliente_id
}
```

Ao guardar um `Pedido`, o JPA escreve em `cliente_id` o id do seu cliente; ao recuperá-lo, `pedido.getCliente()` devolve o objeto `Cliente`, sem que você escreva nenhum `JOIN`.

## Um para muitos: @OneToMany

No outro sentido, um cliente tem uma **coleção** de pedidos:

```java
@Entity
class Cliente {
    @Id @GeneratedValue private Long id;
    private String nome;

    @OneToMany(mappedBy = "cliente", cascade = CascadeType.ALL)
    private List<Pedido> pedidos = new ArrayList<>();

    void adicionar(Pedido p) {        // mantém os dois lados sincronizados
        pedidos.add(p);
        p.setCliente(this);
    }
}
```

- **`mappedBy = "cliente"`** indica que o relacionamento já está definido no atributo `cliente` de `Pedido`: é o **mesmo** relacionamento visto do outro lado, e a chave estrangeira continua na tabela `pedido`. Sem `mappedBy`, o JPA criaria uma tabela intermediária desnecessária.
- No Java, os dois lados são atributos diferentes e é preciso mantê-los coerentes: por isso o método `adicionar` atualiza a lista **e** o cliente do pedido.

## Cascata

**`cascade`** indica quais operações se propagam do objeto para os seus relacionados. Com `CascadeType.ALL`, ao fazer `persist` de um cliente os seus pedidos também são guardados, e ao fazer `remove`, são apagados:

| Valor | Propaga |
| --- | --- |
| `PERSIST` | Guardar |
| `MERGE` | Mesclar |
| `REMOVE` | Apagar |
| `ALL` | Todas |

É a **composição** da UML: as partes vivem e morrem com o todo. Para uma simples associação (um pedido e o seu produto), não se usa cascata: apagar um pedido não deve apagar o produto.

## Carregamento preguiçoso

Quando você recupera um cliente, é preciso trazer do banco de dados todos os seus pedidos? Depende. O JPA permite escolher:

| Modo | Quando os relacionados são carregados | Padrão em |
| --- | --- | --- |
| `FetchType.EAGER` (ansioso) | Imediatamente, com o objeto | `@ManyToOne`, `@OneToOne` |
| `FetchType.LAZY` (preguiçoso) | Na primeira vez que são acessados | `@OneToMany`, `@ManyToMany` |

Com carregamento preguiçoso, `cliente.getPedidos()` devolve uma coleção que é preenchida no momento em que você a percorre, com uma consulta extra. Isso só funciona enquanto o `EntityManager` está aberto: se você acessar depois de fechá-lo, é lançada `LazyInitializationException`, um dos erros mais típicos do JPA.

## Muitos para muitos: @ManyToMany

Um aluno se matricula em muitos módulos e um módulo tem muitos alunos. No banco de dados é preciso uma **tabela intermediária**, que o JPA cria e mantém sozinho:

```java
@ManyToMany
private Set<Modulo> modulos = new HashSet<>();     // tabela intermediária aluno_modulos
```

Se o relacionamento tiver dados próprios (a nota do aluno no módulo), `@ManyToMany` não serve: cria-se uma entidade para o relacionamento, `Matricula`, com dois `@ManyToOne`. É a **classe de associação** da UML.

## Tipos estruturados: @Embeddable

Nem todo objeto precisa da sua própria tabela. Um `Endereco` faz parte de um cliente e não tem sentido por si só: é um **tipo estruturado** (ou *value object*). Ele é marcado com **`@Embeddable`** e incorporado na entidade com **`@Embedded`**: os seus atributos se tornam colunas da tabela do cliente.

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
                Cliente ada = new Cliente("Ada", new Endereco("Rua Chile 1", "Salvador"));
                ada.adicionar(new Pedido("Teclado", 30));
                ada.adicionar(new Pedido("Monitor", 189.99));
                em.persist(ada);                  // a cascata guarda também os pedidos
            });

            try (EntityManager em = emf.createEntityManager()) {
                Cliente c = em.find(Cliente.class, 1L);
                System.out.println(c.getNome() + " mora em " + c.getEndereco().cidade());
                for (Pedido p : c.getPedidos()) {           // carregamento preguiçoso: aqui são consultados
                    System.out.println("  " + p.getProduto() + " · R$ " + p.getValor() + " · cliente " + p.getCliente().getNome());
                }
            }
        }
    }
}

@Embeddable
record Endereco(String rua, String cidade) { }

@Entity
class Cliente {
    @Id @GeneratedValue private Long id;
    private String nome;

    @Embedded
    private Endereco endereco;                // colunas rua e cidade na tabela Cliente

    @OneToMany(mappedBy = "cliente", cascade = CascadeType.ALL)
    private List<Pedido> pedidos = new ArrayList<>();

    protected Cliente() { }

    Cliente(String nome, Endereco endereco) {
        this.nome = nome;
        this.endereco = endereco;
    }

    void adicionar(Pedido p) {
        pedidos.add(p);
        p.setCliente(this);
    }

    String getNome() { return nome; }
    Endereco getEndereco() { return endereco; }
    List<Pedido> getPedidos() { return pedidos; }
}

@Entity
class Pedido {
    @Id @GeneratedValue private Long id;
    private String produto;
    private double valor;

    @ManyToOne
    private Cliente cliente;                  // coluna cliente_id

    protected Pedido() { }

    Pedido(String produto, double valor) {
        this.produto = produto;
        this.valor = valor;
    }

    void setCliente(Cliente cliente) { this.cliente = cliente; }
    String getProduto() { return produto; }
    double getValor() { return valor; }
    Cliente getCliente() { return cliente; }
}
```

Um `record` é perfeito como `@Embeddable`: é imutável e o seu `equals` compara os valores, que é exatamente o que se espera de um tipo estruturado.

## Coleções de valores

Para guardar uma coleção de valores simples ou de tipos estruturados (os telefones de um cliente), sem criar uma entidade, usa-se **`@ElementCollection`**. O JPA cria uma tabela à parte, ligada ao dono:

```java
@ElementCollection
private List<String> telefones = new ArrayList<>();     // tabela Cliente_telefones
```

## Resumo

| Relacionamento (UML) | Anotação | No banco de dados |
| --- | --- | --- |
| Muitos para um | `@ManyToOne` | Chave estrangeira nesta tabela |
| Um para muitos | `@OneToMany(mappedBy = ...)` | Chave estrangeira na outra tabela |
| Muitos para muitos | `@ManyToMany` | Tabela intermediária |
| Composição | `cascade = CascadeType.ALL` | As partes são guardadas e apagadas com o todo |
| Tipo estruturado | `@Embeddable` + `@Embedded` | Colunas na mesma tabela |
| Coleção de valores | `@ElementCollection` | Tabela à parte sem entidade |

> **Atenção:** Em um relacionamento bidirecional, **os dois lados** precisam ser atualizados no Java. Se você só acrescentar o pedido à lista do cliente e não atribuir o cliente ao pedido, o JPA vai guardar o pedido com `cliente_id` vazio: o lado que manda é o do `@ManyToOne`.

> **Moka:** Desenhe primeiro o diagrama de classes. Cada linha entre duas classes é uma anotação de relacionamento, e cada losango preto, uma cascata.
