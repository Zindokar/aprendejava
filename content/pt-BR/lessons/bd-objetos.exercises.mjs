import { java } from '../../_helpers.mjs';

const MAIN = java`
import jakarta.persistence.*;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("biblioteca")
                .managedClass(Livro.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:biblioteca")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            int n = 0;
            while (teclado.hasNextInt()) {
                em.persist(new Livro(teclado.nextLine().trim()));
                n++;
            }
            em.getTransaction().commit();
            em.clear();     // esquece os objetos na memória: o que vem a seguir é lido do banco de dados

            for (long id = 1; id <= n; id++) {
                Livro l = em.find(Livro.class, id);
                System.out.println("Livro " + l.getId() + ": " + l.getTitulo() + " (" + l.getPaginas() + " páginas)");
            }
        }
    }
}
`;

export default [
  {
    id: 'bdobjetos-1',
    type: 'code',
    title: 'Transformar uma classe em entidade',
    prompt:
      'A classe `Livro` já tem os seus atributos, mas o JPA não sabe que deve guardá-la. Transforme-a em uma **entidade**: acrescente `@Entity` à classe, `@Id` e `@GeneratedValue` ao identificador, e o construtor sem parâmetros de que o JPA precisa (`protected`). O `main` (já escrito) guarda os livros lidos e os recupera pelo id.\n\nCada linha da entrada é um livro: o número de páginas e o título.\n\nPara a entrada:\n\n```text\n612 Dune\n304 Momo\n```\n\nA saída é:\n\n```text\nLivro 1: Dune (612 páginas)\nLivro 2: Momo (304 páginas)\n```',
    starter:
      MAIN +
      java`
class Livro {
    private Long id;
    private String titulo;
    private int paginas;

    Livro(String linha) {
        String[] partes = linha.split(" ", 2);
        this.paginas = Integer.parseInt(partes[0]);
        this.titulo = partes[1];
    }

    Long getId() { return id; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`,
    hint: 'Acima da classe, `@Entity`; acima de `private Long id;`, `@Id` e `@GeneratedValue`; e acrescente `protected Livro() { }`.',
    solution:
      MAIN +
      java`
@Entity
class Livro {
    @Id
    @GeneratedValue
    private Long id;
    private String titulo;
    private int paginas;

    protected Livro() { }

    Livro(String linha) {
        String[] partes = linha.split(" ", 2);
        this.paginas = Integer.parseInt(partes[0]);
        this.titulo = partes[1];
    }

    Long getId() { return id; }
    String getTitulo() { return titulo; }
    int getPaginas() { return paginas; }
}
`,
    require: [
      { pattern: '@Entity\\s+class\\s+Livro', message: 'Marque a classe `Livro` com `@Entity`.' },
      { pattern: '@Id[\\s\\S]*Long\\s+id', message: 'Marque o identificador com `@Id`.' },
      { pattern: 'Livro\\s*\\(\\s*\\)\\s*\\{', message: 'Acrescente o construtor sem parâmetros de que o JPA precisa.' },
    ],
    tests: [{ name: 'Guarda e recupera', stdin: '612 Dune\n304 Momo\n', expected: 'Livro 1: Dune (612 páginas)\nLivro 2: Momo (304 páginas)\n' }],
  },
  {
    id: 'bdobjetos-2',
    type: 'quiz',
    title: 'O descompasso',
    prompt: 'O que é o descompasso de impedância objeto-relacional?',
    options: [
      'Um erro de conexão com o banco de dados',
      'A diferença entre como os objetos (referências, herança, coleções) e as tabelas relacionais organizam a informação',
      'A diferença de velocidade entre memória e disco',
      'Um problema elétrico do servidor',
    ],
    answer: 1,
    explanation: 'As ferramentas ORM e os bancos de dados orientados a objetos existem para resolvê-lo.',
  },
  {
    id: 'bdobjetos-3',
    type: 'quiz',
    title: 'Bancos de dados orientados a objetos',
    prompt: 'Qual destas é uma característica dos bancos de dados orientados a objetos?',
    options: [
      'Só aceitam tipos simples nas suas colunas',
      'Cada objeto tem um identificador próprio (OID) e guardam-se objetos complexos com as suas referências e coleções',
      'Obrigam a escrever SQL para tudo',
      'Não aceitam herança',
    ],
    answer: 1,
    explanation: 'Guardam os objetos tal como são, sem traduzi-los para tabelas.',
  },
  {
    id: 'bdobjetos-4',
    type: 'quiz',
    title: 'JPA e Hibernate',
    prompt: 'Qual é a relação entre JPA e Hibernate?',
    options: [
      'São dois nomes do mesmo produto',
      'JPA é a especificação padrão (interfaces e anotações) e Hibernate, uma das suas implementações',
      'Hibernate é um banco de dados e JPA, a sua linguagem',
      'JPA substitui o Hibernate',
    ],
    answer: 1,
    explanation: 'Assim como o JDBC é uma API e cada gerenciador tem o seu driver.',
  },
  {
    id: 'bdobjetos-5',
    type: 'quiz',
    title: 'Objeto-relacional',
    prompt: 'O que os bancos de dados objeto-relacionais, como PostgreSQL ou Oracle, acrescentam aos relacionais clássicos?',
    options: [
      'Nada',
      'Tipos estruturados definidos pelo usuário, coleções (arrays), herança e referências',
      'A eliminação do SQL',
      'Que só possam ser usados a partir do Java',
    ],
    answer: 1,
    explanation: 'São relacionais com características de objetos, definidas desde o padrão SQL:1999.',
  },
  {
    id: 'bdobjetos-6',
    type: 'quiz',
    title: 'Anotações básicas',
    prompt: 'Quais duas anotações são imprescindíveis para que uma classe possa ser guardada com JPA?',
    options: ['`@Table` e `@Column`', '`@Entity` e `@Id`', '`@Persist` e `@Key`', '`@Override` e `@Test`'],
    answer: 1,
    explanation: 'Além disso, a classe precisa de um construtor sem parâmetros (pode ser `protected`).',
  },
];
