Na UT11 você guardava objetos em um banco de dados relacional à mão: para cada `Produto`, um `INSERT` com os seus atributos um por um; para lê-lo, um `SELECT` e um `new Produto(rs.getInt(...), ...)`. Funciona, mas é muito código repetitivo, e a tradução entre objetos e tabelas fica complicada assim que há herança, coleções ou relacionamentos. Esta unidade trata de como **persistir objetos diretamente**.

## O descompasso entre objetos e tabelas

Os programas orientados a objetos e os bancos de dados relacionais organizam a informação de formas diferentes. Esse choque é chamado de **descompasso de impedância objeto-relacional** (*object-relational impedance mismatch*):

| No Java (objetos) | Em um banco de dados relacional |
| --- | --- |
| Objetos com identidade própria (`==`) | Linhas identificadas pela sua chave primária |
| Referências entre objetos (`pedido.getCliente()`) | Chaves estrangeiras e `JOIN` |
| Coleções (`List<Pedido>`) | Uma tabela à parte com uma chave estrangeira de volta |
| Herança (`Vendedor extends Funcionario`) | Não existe: é preciso simulá-la |
| Tipos compostos (`Endereco` dentro de `Cliente`) | Só colunas de tipos simples |
| Percorrem-se as referências | Consulta-se com SQL |

Há duas grandes formas de resolver isso.

## Bancos de dados orientados a objetos

Um **banco de dados orientado a objetos** (BDOO) guarda **objetos diretamente**, com os seus atributos, as suas referências a outros objetos e as suas coleções, sem traduzi-los para tabelas. As suas características principais:

- **Identidade de objeto** (OID): cada objeto tem um identificador único atribuído pelo sistema, independente dos seus valores.
- **Objetos complexos**: atributos que são outros objetos, coleções, listas.
- **Herança e polimorfismo**: guardam-se hierarquias de classes e é possível consultar pela superclasse.
- **Encapsulamento**: alguns permitem guardar também o comportamento (métodos).
- **Persistência transparente**: o programa trabalha com objetos normais e o gerenciador cuida de guardá-los.
- **Linguagens de consulta de objetos**: o padrão ODMG definiu a **OQL**, parecida com SQL mas sobre objetos e os seus atributos.

Exemplos: **ObjectDB** (para Java, que usa a API do JPA), **db4o** (muito usado no ensino, hoje abandonado), Versant, ObjectStore. São muito eficientes com dados muito interligados (CAD, sistemas de telecomunicações), mas nunca chegaram a substituir os relacionais, que dominam o mercado.

## Bancos de dados objeto-relacionais

Um caminho intermediário são os **bancos de dados objeto-relacionais**: gerenciadores relacionais que acrescentam características de objetos, conforme definidas no padrão **SQL:1999**:

- **Tipos definidos pelo usuário** (tipos estruturados): um tipo `endereco` com rua, cidade e CEP, que é usado como o tipo de uma coluna.
- **Coleções**: colunas do tipo array.
- **Herança de tabelas e de tipos**.
- **Referências** entre linhas.

PostgreSQL e Oracle são os exemplos mais conhecidos:

```sql
-- PostgreSQL: um tipo estruturado e um array
CREATE TYPE endereco AS (rua VARCHAR(60), cidade VARCHAR(30));
CREATE TABLE cliente (id SERIAL PRIMARY KEY, nome VARCHAR(40), ender endereco, telefones VARCHAR(15)[]);
```

## Mapeamento objeto-relacional (ORM)

A solução mais usada hoje não muda o banco de dados: coloca entre o programa e o banco relacional uma ferramenta de **mapeamento objeto-relacional** (ORM), que traduz automaticamente objetos em linhas e linhas em objetos. O programador trabalha com objetos e o ORM gera o SQL.

No Java, o padrão é o **JPA** (*Jakarta Persistence*, antes *Java Persistence API*): um conjunto de interfaces e anotações do pacote `jakarta.persistence`. Como o JDBC, é uma especificação; as implementações se chamam **provedores**:

| Provedor | Observações |
| --- | --- |
| **Hibernate** | O mais usado; o que vem por padrão no Spring Boot. É o deste playground |
| EclipseLink | A implementação de referência |
| ObjectDB | Um BDOO que é usado com a API do JPA |

Por baixo, o Hibernate fala **JDBC** com o banco de dados: tudo o que você viu na UT11 continua lá, mas não é mais você quem escreve.

## A sua primeira entidade

Uma classe cujos objetos são guardados no banco de dados é marcada com **`@Entity`**, e a sua chave primária com **`@Id`**:

```java-run
import jakarta.persistence.*;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        PersistenceConfiguration cfg = new PersistenceConfiguration("loja")
                .managedClass(Produto.class)
                .property(PersistenceConfiguration.JDBC_URL, "jdbc:h2:mem:loja")
                .property(PersistenceConfiguration.SCHEMAGEN_DATABASE_ACTION, "create")
                .property("hibernate.show_sql", "true")                               // mostra o SQL gerado
                .property("hibernate.classLoaders", List.of(Main.class.getClassLoader())); // só no playground

        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory(cfg);
             EntityManager em = emf.createEntityManager()) {

            em.getTransaction().begin();
            em.persist(new Produto("Teclado", 30));        // nenhum INSERT escrito à mão
            em.persist(new Produto("Mouse", 15.5));
            em.getTransaction().commit();

            Produto p = em.find(Produto.class, 2L);        // nenhum SELECT
            System.out.println("Recuperado: " + p.getNome() + ", R$ " + p.getPreco());
        }
    }
}

@Entity
class Produto {
    @Id
    @GeneratedValue
    private Long id;

    private String nome;
    private double preco;

    protected Produto() { }                  // o JPA precisa de um construtor sem parâmetros

    Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    String getNome() { return nome; }
    double getPreco() { return preco; }
}
```

Na saída você verá o SQL que o Hibernate gerou para você: a criação da tabela `Produto` (e de uma **sequência** com a qual ele numera os `id`) e os dois `insert`. A partir da classe e das suas anotações, o Hibernate deduziu a tabela, as suas colunas e os seus tipos.

E o `select` do `find`? Não aparece, porque o Hibernate se lembra dos objetos com que está trabalhando e o produto 2 já estava na memória. É o **contexto de persistência**, que você verá na próxima lição.

## A configuração: aqui e em um projeto real

Em um projeto real, a configuração vai no arquivo **`META-INF/persistence.xml`**, que o IDE ou o Maven colocam no classpath:

```xml
<persistence xmlns="https://jakarta.ee/xml/ns/persistence" version="3.2">
    <persistence-unit name="loja">
        <class>es.aleprofe.loja.Produto</class>
        <properties>
            <property name="jakarta.persistence.jdbc.url" value="jdbc:mysql://localhost:3306/loja"/>
            <property name="jakarta.persistence.jdbc.user" value="loja"/>
            <property name="jakarta.persistence.jdbc.password" value="..."/>
            <property name="jakarta.persistence.schema-generation.database.action" value="update"/>
        </properties>
    </persistence-unit>
</persistence>
```

e é iniciado com `Persistence.createEntityManagerFactory("loja")`. Como o playground compila um único arquivo, aqui se usa **`PersistenceConfiguration`**, a forma de configurar o JPA a partir do código que o JPA 3.2 acrescentou: as mesmas propriedades, escritas em Java. A única linha própria do playground é a de `hibernate.classLoaders`, que diz ao Hibernate onde estão as suas classes compiladas.

> **Atenção:** Um ORM não livra você de saber SQL e design de bancos de dados: quando algo fica lento ou falha, você vai precisar entender o SQL que ele gera. Ative `hibernate.show_sql` enquanto estiver aprendendo.

> **Moka:** Com o JDBC você falava com o banco de dados no idioma dele, SQL. Com o JPA você fala no seu, objetos, e o Hibernate faz o papel de intérprete.
