import { java } from '../../_helpers.mjs';

const MODELO = java`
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
    String getCidade() { return cidade; }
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
    String getProduto() { return produto; }
    double getValor() { return valor; }
    Cliente getCliente() { return cliente; }
}
`;

// Carrega os dados: cada linha da entrada é «cliente cidade [produto valor]...».
// A última linha (depois de uma linha "---") é o dado da consulta.
const CABECALHO = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("loja")
                .managedClass(Cliente.class)
                .managedClass(Pedido.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:loja")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            String dado = carregar(emf, teclado);
            try (EntityManager em = emf.createEntityManager()) {
                consultar(em, dado);
            }
        }
    }

    // Guarda os clientes e pedidos da entrada e devolve a linha que vem depois de "---"
    static String carregar(EntityManagerFactory emf, Scanner teclado) {
        return emf.callInTransaction(em -> {
            String linha;
            while (!(linha = teclado.nextLine().trim()).equals("---")) {
                String[] p = linha.split(" ");
                Cliente c = new Cliente(p[0], p[1]);
                for (int i = 2; i + 1 < p.length; i += 2) {
                    c.adicionar(new Pedido(p[i], Double.parseDouble(p[i + 1])));
                }
                em.persist(c);
            }
            return teclado.hasNextLine() ? teclado.nextLine().trim() : "";
        });
    }
`;

const DADOS = 'Ada Salvador Teclado 30 Monitor 189.99\nAlan Recife Mouse 15.5\nGrace Salvador Notebook 899\nLinus Curitiba\n---\n';

export default [
  {
    id: 'jpql-1',
    type: 'code',
    title: 'Pedidos caros',
    prompt:
      'Complete `consultar`: com uma consulta **JPQL** com um parâmetro com nome, mostre os pedidos cujo valor seja **maior ou igual** ao recebido (`dado`), do maior para o menor valor, no formato `produto (cliente): valor`. Navegue até o nome do cliente por meio do relacionamento.\n\nOs dados de teste são estes clientes e pedidos, e o valor mínimo vai na última linha:\n\n```text\nAda Salvador Teclado 30 Monitor 189.99\nAlan Recife Mouse 15.5\nGrace Salvador Notebook 899\nLinus Curitiba\n---\n30\n```\n\nA saída é:\n\n```text\nNotebook (Grace): 899,00\nMonitor (Ada): 189,99\nTeclado (Ada): 30,00\n```',
    starter:
      CABECALHO +
      java`
    static void consultar(EntityManager em, String dado) {
        double minimo = Double.parseDouble(dado);
        // Complete
    }
}
` + MODELO,
    hint: '`em.createQuery("SELECT p FROM Pedido p WHERE p.valor >= :min ORDER BY p.valor DESC", Pedido.class).setParameter("min", minimo).getResultList()` e, para cada pedido, `p.getCliente().getNome()`.',
    solution:
      CABECALHO +
      java`
    static void consultar(EntityManager em, String dado) {
        double minimo = Double.parseDouble(dado);
        List<Pedido> pedidos = em.createQuery(
                "SELECT p FROM Pedido p WHERE p.valor >= :min ORDER BY p.valor DESC", Pedido.class)
                .setParameter("min", minimo)
                .getResultList();
        for (Pedido p : pedidos) {
            System.out.printf("%s (%s): %.2f%n", p.getProduto(), p.getCliente().getNome(), p.getValor());
        }
    }
}
` + MODELO,
    require: [
      { pattern: 'createQuery\\s*\\(', message: 'Use uma consulta JPQL com `em.createQuery`.' },
      { pattern: ':\\w+', message: 'Use um parâmetro com nome, como `:min`.' },
    ],
    forbid: [{ pattern: '"\\s*\\+\\s*(minimo|dado)\\b', message: 'Não concatene dados na consulta: use um parâmetro.' }],
    tests: [{ name: 'Mínimo 30', stdin: DADOS + '30\n', expected: 'Notebook (Grace): 899,00\nMonitor (Ada): 189,99\nTeclado (Ada): 30,00\n' }],
  },
  {
    id: 'jpql-2',
    type: 'code',
    title: 'Resumo por cidade',
    prompt:
      'Complete `consultar` (aqui `dado` não é usado): com **uma única** consulta JPQL que agrupe por cidade, mostre para cada cidade com pedidos o **número de pedidos** e o **valor total**, em ordem alfabética. Recolha cada linha no record `Resumo` com uma expressão `SELECT new Resumo(...)`.\n\nCom os mesmos dados do exercício anterior (sem nada depois de `---`), a saída é:\n\n```text\nRecife: 1 pedidos, R$ 15,50\nSalvador: 3 pedidos, R$ 1118,99\n```\n\n(Curitiba não aparece porque Linus não tem pedidos.)',
    starter:
      CABECALHO +
      java`
    static void consultar(EntityManager em, String dado) {
        // Complete
    }
}

record Resumo(String cidade, long pedidos, double total) { }
` + MODELO,
    hint: '`SELECT new Resumo(c.cidade, COUNT(p), SUM(p.valor)) FROM Cliente c JOIN c.pedidos p GROUP BY c.cidade ORDER BY c.cidade`, com `Resumo.class` como tipo do resultado.',
    solution:
      CABECALHO +
      java`
    static void consultar(EntityManager em, String dado) {
        List<Resumo> linhas = em.createQuery("""
                SELECT new Resumo(c.cidade, COUNT(p), SUM(p.valor))
                FROM Cliente c JOIN c.pedidos p
                GROUP BY c.cidade
                ORDER BY c.cidade
                """, Resumo.class).getResultList();
        for (Resumo r : linhas) {
            System.out.printf("%s: %d pedidos, R$ %.2f%n", r.cidade(), r.pedidos(), r.total());
        }
    }
}

record Resumo(String cidade, long pedidos, double total) { }
` + MODELO,
    require: [
      { pattern: 'GROUP\\s+BY', message: 'Agrupe na consulta com `GROUP BY`.' },
      { pattern: 'SELECT\\s+new\\s+Resumo\\s*\\(', message: 'Crie os resultados com `SELECT new Resumo(...)`.' },
    ],
    tests: [{ name: 'Por cidade', stdin: DADOS, expected: 'Recife: 1 pedidos, R$ 15,50\nSalvador: 3 pedidos, R$ 1118,99\n' }],
  },
  {
    id: 'jpql-3',
    type: 'quiz',
    title: 'JPQL e SQL',
    prompt: 'Qual é a diferença principal entre JPQL e SQL?',
    options: [
      'A JPQL não permite filtrar',
      'A JPQL consulta entidades e os seus atributos (classes e objetos), e o SQL, tabelas e colunas',
      'A JPQL só funciona com H2',
      'Nenhuma: são a mesma linguagem',
    ],
    answer: 1,
    explanation: 'O Hibernate traduz cada consulta JPQL para o SQL do gerenciador usado.',
  },
  {
    id: 'jpql-4',
    type: 'quiz',
    title: 'Parâmetros',
    prompt: 'Qual é a forma correta de filtrar por um nome que o usuário escreve?',
    options: [
      '`"SELECT c FROM Cliente c WHERE c.nome = \'" + nome + "\'"`',
      '`createQuery("SELECT c FROM Cliente c WHERE c.nome = :nome", Cliente.class).setParameter("nome", nome)`',
      '`createQuery("SELECT c FROM Cliente c WHERE c.nome = nome")`',
      'Recuperar todos e filtrar no Java',
    ],
    answer: 1,
    explanation: 'Os parâmetros separam os dados da consulta, assim como os `?` do JDBC, e evitam a injeção.',
  },
  {
    id: 'jpql-5',
    type: 'quiz',
    title: 'Navegar',
    prompt: 'Com as entidades `Pedido` → `Cliente` → `Endereco` (incorporado), qual é uma consulta JPQL válida para os pedidos de clientes de Recife?',
    options: [
      '`SELECT p FROM pedido p, cliente c WHERE c.cidade = \'Recife\'`',
      '`SELECT p FROM Pedido p WHERE p.cliente.endereco.cidade = \'Recife\'`',
      '`SELECT * FROM Pedido WHERE cidade = \'Recife\'`',
      '`FIND Pedido WHERE cliente = Recife`',
    ],
    answer: 1,
    explanation: 'Navega-se pelos atributos com pontos e o Hibernate gera os `JOIN`.',
  },
  {
    id: 'jpql-6',
    type: 'quiz',
    title: 'getSingleResult',
    prompt: 'O que acontece se `getSingleResult()` não encontrar nenhum resultado?',
    options: ['Devolve `null`', 'Lança `NoResultException`', 'Devolve uma lista vazia', 'Devolve 0'],
    answer: 1,
    explanation: 'Se puder não haver resultados, é melhor `getResultList()` e verificar se ela está vazia.',
  },
];
