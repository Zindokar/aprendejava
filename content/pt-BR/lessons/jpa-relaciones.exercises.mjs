import { java } from '../../_helpers.mjs';

const MAIN_CURSOS = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("escola")
                .managedClass(Curso.class)
                .managedClass(Aluno.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:escola")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            // Cada linha: nome do curso e os seus alunos
            emf.runInTransaction(em -> {
                while (teclado.hasNextLine()) {
                    String[] p = teclado.nextLine().trim().split(" ");
                    if (p[0].isEmpty()) continue;
                    Curso curso = new Curso(p[0]);
                    for (int i = 1; i < p.length; i++) {
                        curso.matricular(new Aluno(p[i]));
                    }
                    em.persist(curso);       // só o curso é guardado: os alunos, em cascata
                }
            });

            try (EntityManager em = emf.createEntityManager()) {
                for (long id = 1; em.find(Curso.class, id) != null; id++) {
                    Curso c = em.find(Curso.class, id);
                    System.out.println(c.getNome() + ": " + c.getAlunos().stream().map(Aluno::getNome).toList());
                }
                Long total = em.createQuery("SELECT COUNT(a) FROM Aluno a WHERE a.curso IS NOT NULL", Long.class).getSingleResult();
                System.out.println("Alunos com curso: " + total);
            }
        }
    }
}
`;

const MAIN_EMPRESA = java`
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("empresa")
                .managedClass(Funcionario.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:empresa")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader()));

        Scanner teclado = new Scanner(System.in);
        List<String> linhas = new ArrayList<>();
        while (teclado.hasNextLine()) {
            String l = teclado.nextLine().trim();
            if (!l.isEmpty()) linhas.add(l);
        }
        String cidade = linhas.remove(linhas.size() - 1);

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg)) {
            emf.runInTransaction(em -> {
                for (String l : linhas) {
                    String[] p = l.split(" ");
                    em.persist(new Funcionario(p[0], new Endereco("Sem rua", p[1], p[2])));
                }
            });
            try (EntityManager em = emf.createEntityManager()) {
                em.createQuery("SELECT f FROM Funcionario f WHERE f.endereco.cidade = :cidade ORDER BY f.nome", Funcionario.class)
                        .setParameter("cidade", cidade)
                        .getResultList()
                        .forEach(f -> System.out.println(f.getNome() + " (" + f.getEndereco().cep() + ")"));
            }
        }
    }
}
`;

export default [
  {
    id: 'jpa-rel-1',
    type: 'code',
    title: 'Um curso e os seus alunos',
    prompt:
      'Complete as anotações e o método `matricular` para que um `Curso` tenha uma lista de alunos e cada `Aluno` saiba a que curso pertence:\n\n- Em `Aluno`, o atributo `curso` é a parte **muitos para um** (`@ManyToOne`).\n- Em `Curso`, a lista `alunos` é a parte **um para muitos**, com `mappedBy` e **cascata** para que ao guardar o curso os seus alunos sejam guardados.\n- `matricular` deve manter **os dois lados** do relacionamento.\n\nO `main` (já escrito) guarda só os cursos e verifica se todos os alunos foram guardados com o seu curso.\n\nPara a entrada:\n\n```text\nDAM Ada Alan\nDAW Grace\n```\n\nA saída é:\n\n```text\nDAM: [Ada, Alan]\nDAW: [Grace]\nAlunos com curso: 3\n```',
    starter:
      MAIN_CURSOS +
      java`
@Entity
class Curso {
    @Id @GeneratedValue
    private Long id;
    private String nome;

    // Acrescente a anotação do relacionamento
    private List<Aluno> alunos = new ArrayList<>();

    protected Curso() { }

    Curso(String nome) {
        this.nome = nome;
    }

    void matricular(Aluno a) {
        // Complete
    }

    String getNome() { return nome; }
    List<Aluno> getAlunos() { return alunos; }
}

@Entity
class Aluno {
    @Id @GeneratedValue
    private Long id;
    private String nome;

    // Acrescente a anotação do relacionamento
    private Curso curso;

    protected Aluno() { }

    Aluno(String nome) {
        this.nome = nome;
    }

    void setCurso(Curso curso) { this.curso = curso; }
    String getNome() { return nome; }
}
`,
    hint: '`@OneToMany(mappedBy = "curso", cascade = CascadeType.ALL)` sobre a lista e `@ManyToOne` sobre `curso`. Em `matricular`: `alunos.add(a); a.setCurso(this);`',
    solution:
      MAIN_CURSOS +
      java`
@Entity
class Curso {
    @Id @GeneratedValue
    private Long id;
    private String nome;

    @OneToMany(mappedBy = "curso", cascade = CascadeType.ALL)
    private List<Aluno> alunos = new ArrayList<>();

    protected Curso() { }

    Curso(String nome) {
        this.nome = nome;
    }

    void matricular(Aluno a) {
        alunos.add(a);
        a.setCurso(this);
    }

    String getNome() { return nome; }
    List<Aluno> getAlunos() { return alunos; }
}

@Entity
class Aluno {
    @Id @GeneratedValue
    private Long id;
    private String nome;

    @ManyToOne
    private Curso curso;

    protected Aluno() { }

    Aluno(String nome) {
        this.nome = nome;
    }

    void setCurso(Curso curso) { this.curso = curso; }
    String getNome() { return nome; }
}
`,
    require: [
      { pattern: '@OneToMany\\s*\\([^)]*mappedBy\\s*=\\s*"curso"', message: 'Marque a lista com `@OneToMany(mappedBy = "curso", ...)`.' },
      { pattern: '@OneToMany\\s*\\([^)]*cascade', message: 'Acrescente a cascata ao relacionamento um para muitos.' },
      { pattern: '@ManyToOne[\\s\\S]*?Curso\\s+curso', message: 'Marque o atributo `curso` com `@ManyToOne`.' },
    ],
    tests: [{ name: 'Dois cursos', stdin: 'DAM Ada Alan\nDAW Grace\n', expected: 'DAM: [Ada, Alan]\nDAW: [Grace]\nAlunos com curso: 3\n' }],
  },
  {
    id: 'jpa-rel-2',
    type: 'code',
    title: 'Um tipo estruturado',
    prompt:
      'Os funcionários têm um endereço com rua, CEP e cidade. Ele não precisa da sua própria tabela: é um **tipo estruturado**. Transforme o record `Endereco` em um `@Embeddable` e incorpore-o em `Funcionario` com `@Embedded`. O `main` guarda os funcionários e busca com JPQL os de uma cidade, navegando pelo endereço (`f.endereco.cidade`).\n\nCada linha da entrada é um funcionário: nome, CEP e cidade (sem espaços). A última linha é a cidade a buscar.\n\nPara a entrada:\n\n```text\nAda 40010-000 Salvador\nAlan 50010-000 Recife\nGrace 40020-000 Salvador\nSalvador\n```\n\nA saída é:\n\n```text\nAda (40010-000)\nGrace (40020-000)\n```',
    starter:
      MAIN_EMPRESA +
      java`
record Endereco(String rua, String cep, String cidade) { }

@Entity
class Funcionario {
    @Id @GeneratedValue
    private Long id;
    private String nome;
    private Endereco endereco;

    protected Funcionario() { }

    Funcionario(String nome, Endereco endereco) {
        this.nome = nome;
        this.endereco = endereco;
    }

    String getNome() { return nome; }
    Endereco getEndereco() { return endereco; }
}
`,
    hint: 'Coloque `@Embeddable` acima de `record Endereco` e `@Embedded` acima de `private Endereco endereco;`.',
    solution:
      MAIN_EMPRESA +
      java`
@Embeddable
record Endereco(String rua, String cep, String cidade) { }

@Entity
class Funcionario {
    @Id @GeneratedValue
    private Long id;
    private String nome;
    @Embedded
    private Endereco endereco;

    protected Funcionario() { }

    Funcionario(String nome, Endereco endereco) {
        this.nome = nome;
        this.endereco = endereco;
    }

    String getNome() { return nome; }
    Endereco getEndereco() { return endereco; }
}
`,
    require: [
      { pattern: '@Embeddable\\s+record\\s+Endereco', message: 'Marque o record `Endereco` com `@Embeddable`.' },
      { pattern: '@Embedded\\s+private\\s+Endereco', message: 'Incorpore o endereço em `Funcionario` com `@Embedded`.' },
    ],
    tests: [{ name: 'Funcionários de Salvador', stdin: 'Ada 40010-000 Salvador\nAlan 50010-000 Recife\nGrace 40020-000 Salvador\nSalvador\n', expected: 'Ada (40010-000)\nGrace (40020-000)\n' }],
  },
  {
    id: 'jpa-rel-3',
    type: 'quiz',
    title: 'mappedBy',
    prompt: 'Em `@OneToMany(mappedBy = "cliente") List<Pedido> pedidos`, o que `mappedBy` indica?',
    options: [
      'O nome da tabela de pedidos',
      'Que o relacionamento é definido pelo atributo `cliente` de `Pedido`: a chave estrangeira está na tabela de pedidos',
      'Que é preciso criar uma tabela intermediária',
      'A ordem da lista',
    ],
    answer: 1,
    explanation: 'Sem `mappedBy`, o JPA trataria os dois lados como relacionamentos diferentes.',
  },
  {
    id: 'jpa-rel-4',
    type: 'quiz',
    title: 'Cascata',
    prompt: 'Uma `NotaFiscal` tem `@OneToMany(mappedBy = "notaFiscal", cascade = CascadeType.ALL)` sobre os seus itens. O que acontece ao fazer `em.remove(notaFiscal)`?',
    options: [
      'A nota fiscal é apagada e os itens ficam órfãos',
      'A nota fiscal e todos os seus itens são apagados',
      'Falha porque ela tem itens',
      'Só os itens são apagados',
    ],
    answer: 1,
    explanation: 'A cascata propaga a operação para os objetos relacionados: é a composição da UML.',
  },
  {
    id: 'jpa-rel-5',
    type: 'quiz',
    title: 'Embeddable ou entidade',
    prompt: 'Quando convém modelar algo como `@Embeddable` em vez de `@Entity`?',
    options: [
      'Quando tem muitos atributos',
      'Quando é um valor que faz parte de outro objeto e não tem identidade nem vida própria, como um endereço ou um valor com moeda',
      'Quando é usado em várias consultas',
      'Nunca: uma entidade é sempre melhor',
    ],
    answer: 1,
    explanation: 'Um tipo estruturado é guardado nas colunas do seu dono e não tem chave primária própria.',
  },
  {
    id: 'jpa-rel-6',
    type: 'quiz',
    title: 'Carregamento preguiçoso',
    prompt: 'Você recupera um cliente, fecha o `EntityManager` e depois chama `cliente.getPedidos().size()`, um relacionamento `LAZY` que não tinha sido carregado. O que acontece?',
    options: [
      'Devolve 0',
      'É lançada `LazyInitializationException`: não há mais sessão para carregar os pedidos',
      'Outro `EntityManager` é aberto automaticamente',
      'Devolve `null`',
    ],
    answer: 1,
    explanation: 'Os dados preguiçosos são carregados ao serem acessados, e para isso o `EntityManager` precisa continuar aberto.',
  },
];
