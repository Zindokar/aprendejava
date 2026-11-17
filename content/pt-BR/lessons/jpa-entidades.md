Com as entidades definidas, o trabalho diário com JPA são quatro operações: **armazenar**, **recuperar**, **modificar** e **apagar** objetos. Todas passam por um objeto central, o **`EntityManager`**, e entendê-lo bem (em especial, o **contexto de persistência**) é a chave para não ter surpresas.

## EntityManagerFactory e EntityManager

| Objeto | O que é | Quantos |
| --- | --- | --- |
| `EntityManagerFactory` | A configuração já carregada: conhece as entidades e o banco de dados. É custoso de criar | **Um** por aplicação |
| `EntityManager` | Uma sessão de trabalho com o banco de dados: guarda, busca, apaga | Um por tarefa (uma requisição, uma operação do usuário) |
| `EntityTransaction` | A transação de um `EntityManager` (UT11) | `em.getTransaction()` |

As mudanças no banco de dados (guardar, modificar, apagar) são feitas sempre **dentro de uma transação**.

## As operações

| Operação | Método | SQL que gera |
| --- | --- | --- |
| Armazenar um objeto novo | `em.persist(objeto)` | `INSERT` |
| Recuperar pela chave primária | `em.find(Classe.class, id)` | `SELECT ... WHERE id = ?` (ou nada, se já estiver na memória) |
| Modificar | Mudar o objeto com os seus setters dentro da transação | `UPDATE` (automático) |
| Apagar | `em.remove(objeto)` | `DELETE` |
| Incorporar um objeto que estava fora | `em.merge(objeto)` | `SELECT` e, se mudar, `UPDATE` |

```java-run
import jakarta.persistence.*;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("loja")
                .managedClass(Produto.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:loja")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {

            // ARMAZENAR
            em.getTransaction().begin();
            Produto teclado = new Produto("Teclado", 30, 12);
            em.persist(teclado);
            em.persist(new Produto("Mouse", 15.5, 40));
            em.getTransaction().commit();
            System.out.println("Guardado com id " + teclado.getId());   // o id foi atribuído pelo JPA

            // MODIFICAR: basta mudar o objeto dentro de uma transação
            em.getTransaction().begin();
            Produto p = em.find(Produto.class, teclado.getId());
            p.setPreco(27.5);
            p.setEstoque(p.getEstoque() - 2);
            em.getTransaction().commit();                                 // aqui é feito o UPDATE

            // APAGAR
            em.getTransaction().begin();
            Produto mouse = em.find(Produto.class, 2L);
            em.remove(mouse);
            em.getTransaction().commit();

            // RECUPERAR a partir do banco de dados
            em.clear();
            System.out.println(em.find(Produto.class, 1L));
            System.out.println(em.find(Produto.class, 2L));               // null: não existe mais
        }
    }
}

@Entity
class Produto {
    @Id @GeneratedValue
    private Long id;
    private String nome;
    private double preco;
    private int estoque;

    protected Produto() { }

    Produto(String nome, double preco, int estoque) {
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    Long getId() { return id; }
    int getEstoque() { return estoque; }
    void setPreco(double preco) { this.preco = preco; }
    void setEstoque(int estoque) { this.estoque = estoque; }

    @Override
    public String toString() {
        return nome + " (R$ " + preco + ", " + estoque + " un.)";
    }
}
```

Repare na **modificação**: não há nenhum método «salvar». O objeto `p` está **gerenciado** pelo `EntityManager`, e ao confirmar a transação o Hibernate detecta o que mudou e gera o `UPDATE` sozinho. É a persistência transparente de que falava a lição anterior.

`find` devolve **`null`** se não existir nenhum objeto com esse id.

## O contexto de persistência

O `EntityManager` mantém na memória os objetos com que trabalha: é o **contexto de persistência**. Isso tem duas consequências importantes:

- **Um objeto por linha**: se você fizer duas vezes `find` do mesmo id com o mesmo `EntityManager`, obtém **o mesmo objeto** (`==` é `true`), e na segunda vez o banco de dados não é consultado.
- **Detecção de mudanças**: os objetos gerenciados são vigiados, e as suas mudanças são escritas no banco de dados ao fazer `commit` (ou `flush`).

`em.clear()` esvazia o contexto: a partir daí, `find` volta a ler do banco de dados.

## Estados de uma entidade

Um objeto entidade passa por vários estados, que convém ter claros:

```text
               new                    persist()
   (nada) ──────────► NOVO ────────────────────────► GERENCIADO ──── remove() ───► REMOVIDO
                     (transient)                     (managed)
                                                       │   ▲
                         clear(), close(),             │   │  merge()
                         ou o objeto vem de fora       ▼   │
                                                     DESANEXADO
                                                    (detached)
```

| Estado | O que significa |
| --- | --- |
| **Novo** | Criado com `new`; o JPA não o conhece e ele não está no banco de dados |
| **Gerenciado** | Associado ao `EntityManager`: as suas mudanças serão salvas sozinhas |
| **Desanexado** | Está no banco de dados, mas o `EntityManager` não o vigia mais (foi fechado ou limpo). As suas mudanças **não** são salvas |
| **Removido** | Marcado para ser eliminado ao confirmar a transação |

Para salvar as mudanças de um objeto desanexado (por exemplo, um que volta modificado de um formulário), usa-se **`merge`**, que devolve a versão gerenciada:

```java
Produto gerenciado = em.merge(produtoQueVemDeFora);
```

## Atalhos do JPA 3.2

Para não repetir `begin` e `commit`, o JPA 3.2 acrescenta à fábrica dois métodos que abrem um `EntityManager` e uma transação, executam o código e confirmam (ou desfazem se houver uma exceção):

```java
emf.runInTransaction(em -> em.persist(new Produto("Webcam", 45, 8)));

long total = emf.callInTransaction(em ->
        em.createQuery("SELECT COUNT(p) FROM Produto p", Long.class).getSingleResult());
```

> **Atenção:** As mudanças em um objeto **desanexado** não são salvas, e não há nenhum erro que avise você. Se você modificar um objeto depois de fechar o seu `EntityManager` ou de um `clear()`, precisa de `merge`.

> **Moka:** Com JPA você não diz ao banco de dados o que fazer: você muda os seus objetos dentro de uma transação, e o JPA descobre qual SQL é necessário.
