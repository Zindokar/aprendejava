import { java } from '../../_helpers.mjs';

const CONFIG = java`
    static EntityManagerFactory criarFabrica() {
        PersistenceConfiguration cfg = new PersistenceConfiguration("loja")
                .managedClass(Produto.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:loja")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));
        return Persistence.createEntityManagerFactory(cfg);
    }
`;

const PRODUTO = java`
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
    String getNome() { return nome; }
    double getPreco() { return preco; }
    int getEstoque() { return estoque; }
    void setPreco(double preco) { this.preco = preco; }
    void setEstoque(int estoque) { this.estoque = estoque; }
}
`;

const MAIN_CRUD = java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = criarFabrica(); EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            em.persist(new Produto("Teclado", 30, 12));
            em.persist(new Produto("Mouse", 15.5, 40));
            em.persist(new Produto("Monitor", 189.99, 5));
            em.getTransaction().commit();

            while (teclado.hasNext()) {
                String ordem = teclado.next();
                long id = teclado.nextLong();
                String resultado = switch (ordem) {
                    case "vender" -> vender(em, id, teclado.nextInt());
                    case "baixar" -> baixarPreco(em, id, teclado.nextDouble());
                    case "retirar" -> retirar(em, id);
                    default -> "ordem desconhecida";
                };
                System.out.println(resultado);
            }

            em.clear();
            for (long id = 1; id <= 3; id++) {
                Produto p = em.find(Produto.class, id);
                System.out.println(id + ": " + (p == null ? "não existe" : String.format("%s %.2f %d", p.getNome(), p.getPreco(), p.getEstoque())));
            }
        }
    }
`;

const MAIN_MERGE_INICIO = java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double novoPreco = teclado.nextDouble();
        try (EntityManagerFactory emf = criarFabrica(); EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            Produto p = new Produto("Teclado", 30, 12);
            em.persist(p);
            em.getTransaction().commit();
`;

export default [
  {
    id: 'jpa-crud-1',
    type: 'code',
    title: 'Vender, baixar o preço e retirar',
    prompt:
      'Complete os três métodos, cada um com a sua própria **transação** e usando `em.find` para obter o produto (se ele não existir, devolva `não existe`):\n\n- `vender(em, id, unidades)`: se houver estoque suficiente, subtraia-o e devolva `vendido`; senão, devolva `sem estoque` sem mudar nada.\n- `baixarPreco(em, id, porcentagem)`: reduza o preço nessa porcentagem e devolva `preço baixado`.\n- `retirar(em, id)`: apague o produto com `em.remove` e devolva `retirado`.\n\nLembre-se: para modificar basta mudar o objeto gerenciado dentro da transação. O `main` cria três produtos (1 Teclado, 2 Mouse, 3 Monitor), executa as ordens da entrada e mostra como ficou o banco de dados.\n\nPara a entrada:\n\n```text\nvender 1 5\nvender 3 9\nbaixar 2 20\nretirar 3\nretirar 7\n```\n\nA saída é:\n\n```text\nvendido\nsem estoque\npreço baixado\nretirado\nnão existe\n1: Teclado 30,00 7\n2: Mouse 12,40 40\n3: não existe\n```',
    starter:
      MAIN_CRUD +
      java`
    static String vender(EntityManager em, long id, int unidades) {
        return "";
    }

    static String baixarPreco(EntityManager em, long id, double porcentagem) {
        return "";
    }

    static String retirar(EntityManager em, long id) {
        return "";
    }
` + CONFIG + '}\n\n' + PRODUTO,
    hint: 'Estrutura de cada método: `em.getTransaction().begin(); Produto p = em.find(Produto.class, id); if (p == null) { em.getTransaction().rollback(); return "não existe"; } ... em.getTransaction().commit();`',
    solution:
      MAIN_CRUD +
      java`
    static String vender(EntityManager em, long id, int unidades) {
        em.getTransaction().begin();
        Produto p = em.find(Produto.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "não existe";
        }
        if (p.getEstoque() < unidades) {
            em.getTransaction().rollback();
            return "sem estoque";
        }
        p.setEstoque(p.getEstoque() - unidades);
        em.getTransaction().commit();
        return "vendido";
    }

    static String baixarPreco(EntityManager em, long id, double porcentagem) {
        em.getTransaction().begin();
        Produto p = em.find(Produto.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "não existe";
        }
        p.setPreco(p.getPreco() * (1 - porcentagem / 100));
        em.getTransaction().commit();
        return "preço baixado";
    }

    static String retirar(EntityManager em, long id) {
        em.getTransaction().begin();
        Produto p = em.find(Produto.class, id);
        if (p == null) {
            em.getTransaction().rollback();
            return "não existe";
        }
        em.remove(p);
        em.getTransaction().commit();
        return "retirado";
    }
` + CONFIG + '}\n\n' + PRODUTO,
    require: [
      { pattern: 'em\\s*\\.\\s*find\\s*\\(\\s*Produto\\.class', message: 'Recupere o produto com `em.find(Produto.class, id)`.' },
      { pattern: 'em\\s*\\.\\s*remove\\s*\\(', message: 'Apague com `em.remove`.' },
    ],
    forbid: [{ pattern: 'createQuery|createNativeQuery|UPDATE\\s|DELETE\\s', message: 'Faça isso com as operações do `EntityManager`, sem consultas.' }],
    tests: [
      { name: 'Todas as operações', stdin: 'vender 1 5\nvender 3 9\nbaixar 2 20\nretirar 3\nretirar 7\n', expected: 'vendido\nsem estoque\npreço baixado\nretirado\nnão existe\n1: Teclado 30,00 7\n2: Mouse 12,40 40\n3: não existe\n' },
    ],
  },
  {
    id: 'jpa-crud-2',
    type: 'code',
    title: 'Uma mudança que não é salva',
    prompt:
      'Este programa muda o preço de um produto, mas a mudança **não chega ao banco de dados**: o produto está **desanexado** (`clear()` esvazia o contexto de persistência) quando é modificado. Corrija-o **sem tirar o `clear()`**: use `merge` dentro de uma transação para salvar o objeto modificado.\n\nPara a entrada `25`:\n\n```text\nPreço no banco de dados: 25,00\n```',
    starter:
      MAIN_MERGE_INICIO +
      java`
            em.clear();                       // p fica desanexado
            p.setPreco(novoPreco);            // ninguém vigia esta mudança

            em.clear();
            System.out.printf("Preço no banco de dados: %.2f%n", em.find(Produto.class, p.getId()).getPreco());
        }
    }
` + CONFIG + '}\n\n' + PRODUTO,
    hint: 'Depois de `p.setPreco(...)`: `em.getTransaction().begin(); em.merge(p); em.getTransaction().commit();`',
    solution:
      MAIN_MERGE_INICIO +
      java`
            em.clear();
            p.setPreco(novoPreco);

            em.getTransaction().begin();
            em.merge(p);
            em.getTransaction().commit();

            em.clear();
            System.out.printf("Preço no banco de dados: %.2f%n", em.find(Produto.class, p.getId()).getPreco());
        }
    }
` + CONFIG + '}\n\n' + PRODUTO,
    require: [
      { pattern: '\\.\\s*merge\\s*\\(', message: 'Salve o objeto desanexado com `merge`.' },
      { pattern: 'em\\s*\\.\\s*clear\\s*\\(\\s*\\)\\s*;\\s*(//[^\\n]*\\s*)?p\\s*\\.\\s*setPreco', message: 'Não tire o `clear()` que desanexa o objeto antes de modificá-lo.' },
    ],
    tests: [{ name: 'Novo preço', stdin: '25\n', expected: 'Preço no banco de dados: 25,00\n' }],
  },
  {
    id: 'jpa-crud-3',
    type: 'quiz',
    title: 'Modificar',
    prompt: 'Dentro de uma transação, você faz `Produto p = em.find(Produto.class, 1L); p.setPreco(20);` e `commit()`. O que acontece?',
    options: [
      'Nada: falta chamar `em.update(p)`',
      'O Hibernate detecta a mudança no objeto gerenciado e gera o `UPDATE` ao confirmar',
      'É lançada uma exceção',
      'É criado um produto novo',
    ],
    answer: 1,
    explanation: 'Os objetos gerenciados são vigiados: as suas mudanças são escritas sozinhas ao confirmar. O JPA não tem um método `update`.',
  },
  {
    id: 'jpa-crud-4',
    type: 'quiz',
    title: 'find de algo que não existe',
    prompt: 'O que `em.find(Produto.class, 99L)` devolve se não houver nenhum produto com id 99?',
    options: ['Lança `EntityNotFoundException`', '`null`', 'Um produto vazio', '`Optional.empty()`'],
    answer: 1,
    explanation: 'Por isso convém verificar o resultado antes de usá-lo.',
  },
  {
    id: 'jpa-crud-5',
    type: 'quiz',
    title: 'Contexto de persistência',
    prompt: 'Com o mesmo `EntityManager`, `a = em.find(Produto.class, 1L)` e depois `b = em.find(Produto.class, 1L)`. Quanto vale `a == b`?',
    options: ['`false`: são duas consultas diferentes', '`true`: o contexto de persistência devolve o mesmo objeto', 'Depende do preço', 'Não compila'],
    answer: 1,
    explanation: 'Há um único objeto por linha em cada contexto de persistência; na segunda vez o banco de dados nem é consultado.',
  },
  {
    id: 'jpa-crud-6',
    type: 'quiz',
    title: 'Objetos desanexados',
    prompt: 'O que é preciso fazer para salvar as mudanças de um objeto desanexado (que nenhum `EntityManager` gerencia mais)?',
    options: ['`em.persist(objeto)`', '`em.merge(objeto)` dentro de uma transação', 'Nada: são salvas sozinhas', '`em.find(objeto)`'],
    answer: 1,
    explanation: '`persist` é para objetos novos; com um que já existe no banco de dados ele falharia ou o duplicaria.',
  },
];
