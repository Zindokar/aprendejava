import { java } from '../../_helpers.mjs';

// Problema 1: o aluno completa o mapeamento (anotações e relacionamento) de Autor e Livro.
const P1_MAIN = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("biblioteca")
                .managedClass(Autor.class)
                .managedClass(Livro.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:biblioteca")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        // Cada linha: autor e pares título-páginas (os títulos, sem espaços)
        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                while (teclado.hasNextLine()) {
                    String[] p = teclado.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Autor a = new Autor(p[0]);
                    for (int i = 1; i + 1 < p.length; i += 2) {
                        a.escrever(new Livro(p[i], Integer.parseInt(p[i + 1])));
                    }
                    em.persist(a);               // só o autor: os livros, em cascata
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                for (long id = 1; em.find(Autor.class, id) != null; id++) {
                    Autor a = em.find(Autor.class, id);
                    int paginas = a.getLivros().stream().mapToInt(Livro::getPaginas).sum();
                    System.out.println(a.getNome() + ": " + a.getLivros().size() + " livros, " + paginas + " páginas");
                }
                List<String> titulos = em.createQuery(
                        "SELECT l.titulo FROM Livro l WHERE l.autor.nome = :n ORDER BY l.titulo", String.class)
                        .setParameter("n", "Ende").getResultList();
                System.out.println("De Ende: " + titulos);
            }
        }
    }
}
`;

// Problema 2: o modelo já está mapeado; o aluno escreve as consultas JPQL.
const P2_MAIN = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("biblioteca")
                .managedClass(Autor.class)
                .managedClass(Livro.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:biblioteca")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        // A primeira linha é o mínimo de páginas; as outras, autor e pares título-páginas
        Scanner teclado = new Scanner(System.in);
        int minimo = Integer.parseInt(teclado.nextLine().trim());
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                while (teclado.hasNextLine()) {
                    String[] p = teclado.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Autor a = new Autor(p[0]);
                    for (int i = 1; i + 1 < p.length; i += 2) {
                        a.escrever(new Livro(p[i], Integer.parseInt(p[i + 1])));
                    }
                    em.persist(a);
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                System.out.println("Livros longos: " + livrosLongos(em, minimo));
                for (Estatistica e : estatisticas(em)) {
                    System.out.printf("%s: %d livros, média %.1f páginas%n", e.autor(), e.livros(), e.media());
                }
            }
        }
    }
`;

const MODELO = java`
@Entity
class Autor {
    @Id @GeneratedValue private Long id;
    private String nome;
    @OneToMany(mappedBy = "autor", cascade = CascadeType.ALL)
    private List<Livro> livros = new ArrayList<>();

    protected Autor() { }
    Autor(String nome) { this.nome = nome; }
    void escrever(Livro l) { livros.add(l); l.setAutor(this); }
    String getNome() { return nome; }
    List<Livro> getLivros() { return livros; }
}

@Entity
class Livro {
    @Id @GeneratedValue private Long id;
    private String titulo;
    private int paginas;
    @ManyToOne private Autor autor;

    protected Livro() { }
    Livro(String titulo, int paginas) { this.titulo = titulo; this.paginas = paginas; }
    void setAutor(Autor autor) { this.autor = autor; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`;

const DADOS = 'Ende Momo 304 AHistoriaSemFim 448\nHerbert Dune 612\nLeGuin Terramar 264\n';

export default {
  title: 'Prova UT12 · Persistência de objetos',
  intro:
    'Dez perguntas de múltipla escolha (6 pontos) e dois problemas de programação (4 pontos). A aprovação é com **5**. Nos problemas, a saída deve coincidir exatamente com a pedida; eles são verificados com várias entradas ocultas. Os programas com JPA demoram alguns segundos para executar, porque o Hibernate precisa iniciar.',
  passScore: 5,
  questions: [
    {
      id: 'q1',
      prompt: 'O que caracteriza um banco de dados orientado a objetos?',
      options: [
        'Guarda os dados em tabelas relacionais com chaves estrangeiras',
        'Guarda objetos diretamente, com a sua identidade, as suas referências e as suas coleções',
        'Só pode ser usado com SQL',
        'Não aceita herança',
      ],
      answer: 1,
      explanation: 'Não é preciso traduzir os objetos para tabelas: cada objeto tem um identificador próprio (OID).',
    },
    {
      id: 'q2',
      prompt: 'O que é o JPA?',
      options: [
        'Um banco de dados',
        'A especificação padrão do Java para o mapeamento objeto-relacional, implementada por provedores como o Hibernate',
        'Um driver JDBC',
        'Uma linguagem de programação',
      ],
      answer: 1,
      explanation: 'Hibernate e EclipseLink são implementações do JPA.',
    },
    {
      id: 'q3',
      prompt: 'Que anotação indica que os objetos de uma classe são guardados no banco de dados?',
      options: ['`@Table`', '`@Entity`', '`@Persistent`', '`@Database`'],
      answer: 1,
      explanation: 'Junto com `@Id` na chave primária e um construtor sem parâmetros.',
    },
    {
      id: 'q4',
      prompt: 'Que método do `EntityManager` guarda um objeto novo?',
      options: ['`save`', '`insert`', '`persist`', '`store`'],
      answer: 2,
      explanation: 'Dentro de uma transação; ao confirmar, o Hibernate faz o `INSERT`.',
    },
    {
      id: 'q5',
      prompt: 'Dentro de uma transação, você recupera um objeto com `find`, muda um atributo com o seu setter e confirma. O que acontece?',
      options: [
        'Não é salvo: falta chamar um método de atualização',
        'O Hibernate detecta a mudança do objeto gerenciado e faz o `UPDATE` ao confirmar',
        'É criado outro objeto',
        'É lançada uma exceção',
      ],
      answer: 1,
      explanation: 'Os objetos gerenciados são vigiados: é a persistência transparente.',
    },
    {
      id: 'q6',
      prompt: 'Em que estado está um objeto que existe no banco de dados mas não está mais associado a nenhum `EntityManager` aberto?',
      options: ['Novo', 'Gerenciado', 'Desanexado (*detached*)', 'Removido'],
      answer: 2,
      explanation: 'As suas mudanças não são salvas sozinhas: é preciso `merge`.',
    },
    {
      id: 'q7',
      prompt: 'Em um relacionamento bidirecional entre `Autor` e `Livro`, onde vai `mappedBy`?',
      options: [
        'No `@ManyToOne` de `Livro`',
        'No `@OneToMany` de `Autor`, indicando o atributo de `Livro` que define o relacionamento',
        'Nos dois lados',
        'Em nenhum',
      ],
      answer: 1,
      explanation: 'A chave estrangeira está na tabela de livros: o lado que manda é o do `@ManyToOne`.',
    },
    {
      id: 'q8',
      prompt: 'O que `cascade = CascadeType.ALL` indica em um relacionamento `@OneToMany`?',
      options: [
        'Que todos os objetos são carregados de uma vez',
        'Que as operações (guardar, apagar…) sobre o objeto se propagam para os seus relacionados',
        'Que o relacionamento é obrigatório',
        'Que os resultados são ordenados',
      ],
      answer: 1,
      explanation: 'É a forma de expressar a composição da UML.',
    },
    {
      id: 'q9',
      prompt: 'Como se representa no JPA um tipo estruturado, como um endereço, que faz parte de uma entidade sem ter tabela própria?',
      options: ['Com outra `@Entity`', 'Com `@Embeddable` no tipo e `@Embedded` no atributo', 'Com `@ManyToMany`', 'Não é possível'],
      answer: 1,
      explanation: 'Os seus atributos são guardados como colunas na tabela da entidade que o contém.',
    },
    {
      id: 'q10',
      prompt: 'Qual é uma consulta JPQL correta para os livros com mais de 500 páginas?',
      options: [
        '`SELECT * FROM livro WHERE paginas > 500`',
        '`SELECT l FROM Livro l WHERE l.paginas > 500`',
        '`FIND Livro WHERE paginas > 500`',
        '`SELECT Livro.paginas > 500`',
      ],
      answer: 1,
      explanation: 'A JPQL usa o nome da classe e dos seus atributos, e devolve objetos.',
    },
  ],
  problems: [
    {
      id: 'exam-prog-ut12-p1',
      type: 'code',
      title: 'Mapear a biblioteca',
      prompt:
        'Complete o mapeamento das classes `Autor` e `Livro` para que possam ser guardadas com JPA:\n\n- As duas são **entidades**, com um identificador gerado automaticamente e o construtor sem parâmetros de que o JPA precisa.\n- Um autor tem uma **lista de livros** e cada livro, **o seu autor**: é um relacionamento bidirecional um para muitos. Ao guardar um autor, os seus livros devem ser guardados (**cascata**).\n- `escrever` deve manter **os dois lados** do relacionamento.\n\nO `main` (já escrito) guarda só os autores, os recupera e faz uma consulta.\n\nPara a entrada:\n\n```text\nEnde Momo 304 AHistoriaSemFim 448\nHerbert Dune 612\n```\n\nA saída é:\n\n```text\nEnde: 2 livros, 752 páginas\nHerbert: 1 livros, 612 páginas\nDe Ende: [AHistoriaSemFim, Momo]\n```',
      starter:
        P1_MAIN +
        java`
class Autor {
    private Long id;
    private String nome;
    private List<Livro> livros = new ArrayList<>();

    Autor(String nome) { this.nome = nome; }

    void escrever(Livro l) {
        // Complete
    }

    String getNome() { return nome; }
    List<Livro> getLivros() { return livros; }
}

class Livro {
    private Long id;
    private String titulo;
    private int paginas;
    private Autor autor;

    Livro(String titulo, int paginas) { this.titulo = titulo; this.paginas = paginas; }

    void setAutor(Autor autor) { this.autor = autor; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`,
      hint: '`@Entity` nas duas classes, `@Id @GeneratedValue` nos `id`, `@OneToMany(mappedBy = "autor", cascade = CascadeType.ALL)` na lista, `@ManyToOne` em `autor`, e `protected Autor() { }` / `protected Livro() { }`.',
      solution:
        P1_MAIN +
        java`
@Entity
class Autor {
    @Id @GeneratedValue
    private Long id;
    private String nome;
    @OneToMany(mappedBy = "autor", cascade = CascadeType.ALL)
    private List<Livro> livros = new ArrayList<>();

    protected Autor() { }

    Autor(String nome) { this.nome = nome; }

    void escrever(Livro l) {
        livros.add(l);
        l.setAutor(this);
    }

    String getNome() { return nome; }
    List<Livro> getLivros() { return livros; }
}

@Entity
class Livro {
    @Id @GeneratedValue
    private Long id;
    private String titulo;
    private int paginas;
    @ManyToOne
    private Autor autor;

    protected Livro() { }

    Livro(String titulo, int paginas) { this.titulo = titulo; this.paginas = paginas; }

    void setAutor(Autor autor) { this.autor = autor; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`,
      require: [
        { pattern: '@OneToMany\\s*\\([^)]*mappedBy', message: 'A lista de livros é a parte `@OneToMany` com `mappedBy`.' },
        { pattern: '@ManyToOne', message: 'O autor do livro é a parte `@ManyToOne`.' },
      ],
      tests: [
        { name: 'Dois autores', stdin: 'Ende Momo 304 AHistoriaSemFim 448\nHerbert Dune 612\n', expected: 'Ende: 2 livros, 752 páginas\nHerbert: 1 livros, 612 páginas\nDe Ende: [AHistoriaSemFim, Momo]\n' },
      ],
    },
    {
      id: 'exam-prog-ut12-p2',
      type: 'code',
      title: 'Consultar a biblioteca',
      prompt:
        'O modelo já está mapeado. Complete os dois métodos com consultas **JPQL**:\n\n- `livrosLongos(em, minimo)`: os títulos dos livros com **pelo menos** `minimo` páginas, em ordem alfabética. Use um parâmetro com nome.\n- `estatisticas(em)`: para cada autor, o número de livros e a média de páginas, ordenados pelo nome do autor. Use **uma única consulta** com `GROUP BY` e `SELECT new Estatistica(...)`.\n\nA primeira linha da entrada é o mínimo de páginas; as outras, os autores com os seus livros.\n\nPara a entrada:\n\n```text\n400\nEnde Momo 304 AHistoriaSemFim 448\nHerbert Dune 612\nLeGuin Terramar 264\n```\n\nA saída é:\n\n```text\nLivros longos: [AHistoriaSemFim, Dune]\nEnde: 2 livros, média 376,0 páginas\nHerbert: 1 livros, média 612,0 páginas\nLeGuin: 1 livros, média 264,0 páginas\n```',
      starter:
        P2_MAIN +
        java`
    static List<String> livrosLongos(EntityManager em, int minimo) {
        return new ArrayList<>();
    }

    static List<Estatistica> estatisticas(EntityManager em) {
        return new ArrayList<>();
    }
}

record Estatistica(String autor, long livros, double media) { }
` + MODELO,
      hint: '`SELECT l.titulo FROM Livro l WHERE l.paginas >= :min ORDER BY l.titulo` (com `String.class`) e `SELECT new Estatistica(a.nome, COUNT(l), AVG(l.paginas)) FROM Autor a JOIN a.livros l GROUP BY a.nome ORDER BY a.nome`.',
      solution:
        P2_MAIN +
        java`
    static List<String> livrosLongos(EntityManager em, int minimo) {
        return em.createQuery("SELECT l.titulo FROM Livro l WHERE l.paginas >= :min ORDER BY l.titulo", String.class)
                .setParameter("min", minimo)
                .getResultList();
    }

    static List<Estatistica> estatisticas(EntityManager em) {
        return em.createQuery("""
                SELECT new Estatistica(a.nome, COUNT(l), AVG(l.paginas))
                FROM Autor a JOIN a.livros l
                GROUP BY a.nome
                ORDER BY a.nome
                """, Estatistica.class).getResultList();
    }
}

record Estatistica(String autor, long livros, double media) { }
` + MODELO,
      require: [
        { pattern: ':\\w+', message: 'Use um parâmetro com nome em `livrosLongos`.' },
        { pattern: 'GROUP\\s+BY', message: 'Agrupe com `GROUP BY` em `estatisticas`.' },
      ],
      forbid: [{ pattern: '"\\s*\\+\\s*minimo\\b', message: 'Não concatene o mínimo na consulta.' }],
      tests: [
        { name: 'Mínimo 400', stdin: '400\n' + DADOS, expected: 'Livros longos: [AHistoriaSemFim, Dune]\nEnde: 2 livros, média 376,0 páginas\nHerbert: 1 livros, média 612,0 páginas\nLeGuin: 1 livros, média 264,0 páginas\n' },
      ],
    },
  ],
};
