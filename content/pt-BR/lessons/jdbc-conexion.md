Os arquivos da UT10 servem para guardar dados, mas assim que há muitos, vários usuários ao mesmo tempo ou buscas complicadas, eles ficam aquém. As aplicações reais guardam as suas informações em **bancos de dados relacionais**, e Java se comunica com eles por meio do **JDBC**. Nesta unidade você vai aprender a conectar os seus programas a um banco de dados, consultar e modificar os seus dados, e fazer isso de forma segura.

## O que é JDBC

**JDBC** (*Java Database Connectivity*) é a API padrão do Java para trabalhar com bancos de dados relacionais. Ela está no pacote `java.sql` e define **interfaces** (`Connection`, `Statement`, `ResultSet`…) que são iguais para qualquer gerenciador: MySQL, PostgreSQL, Oracle, SQL Server, SQLite, H2…

```plantuml
rectangle "O seu programa" as P
rectangle "API JDBC\n(interfaces de java.sql)" as API
rectangle "Driver MySQL" as D1
rectangle "Driver PostgreSQL" as D2
rectangle "Driver Oracle" as D3
rectangle "Driver H2" as D4
database "MySQL" as B1
database "PostgreSQL" as B2
database "Oracle" as B3
database "H2" as B4
P --> API : usa sempre\nas mesmas interfaces
API <|.. D1
API <|.. D2
API <|.. D3
API <|.. D4
D1 --> B1
D2 --> B2
D3 --> B3
D4 --> B4
```

Cada gerenciador fornece um **driver** (ou **conector**): um JAR que implementa essas interfaces para falar o seu protocolo. O seu código usa só as interfaces de `java.sql`; para trocar de MySQL para PostgreSQL basta, em princípio, trocar o driver e o endereço de conexão. É o polimorfismo da UT7 aplicado em grande escala.

Em um projeto real, o driver é acrescentado como dependência com o Maven (UT2 de Ambientes):

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <version>9.1.0</version>
</dependency>
```

## O banco de dados deste playground

Aqui não há um servidor MySQL, mas há o **H2**: um gerenciador de bancos de dados escrito em Java que pode funcionar **na memória**, dentro do próprio programa. O banco é criado ao conectar e desaparece ao final da execução, então em cada exercício o programa começa criando as suas tabelas. O SQL e o código JDBC são exatamente os mesmos que com o MySQL.

## A URL de conexão

Para se conectar usa-se uma **URL JDBC**, que indica o driver, o servidor e o banco de dados:

| Gerenciador | URL de exemplo |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/escola` |
| PostgreSQL | `jdbc:postgresql://servidor:5432/escola` |
| Oracle | `jdbc:oracle:thin:@servidor:1521:XE` |
| SQLite | `jdbc:sqlite:escola.db` (um arquivo) |
| H2 na memória | `jdbc:h2:mem:escola` |

## Conectar-se

A classe **`DriverManager`** procura entre os drivers disponíveis o que entende a URL e abre a conexão. O resultado é um objeto **`Connection`**, que representa a sessão com o banco de dados:

```java-run
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {
        String url = "jdbc:h2:mem:escola";

        try (Connection con = DriverManager.getConnection(url)) {
            DatabaseMetaData info = con.getMetaData();
            System.out.println("Conectado a " + info.getDatabaseProductName());
            System.out.println("Driver: " + info.getDriverName());
            System.out.println("Conexão válida? " + con.isValid(2));
        } catch (SQLException e) {
            System.out.println("Não foi possível conectar: " + e.getMessage());
        }
    }
}
```

Com um servidor real passam-se também o usuário e a senha:

```java
Connection con = DriverManager.getConnection(
        "jdbc:mysql://localhost:3306/escola", "usuario", "senha");
```

Três detalhes importantes:

- **`SQLException`** é checked (UT8): quase qualquer operação com o banco pode lançá-la, porque o servidor pode não responder, a consulta pode estar errada ou os dados podem violar uma restrição.
- A conexão é um **recurso**: ocupa memória e uma vaga no servidor. Ela é aberta em um **try-with-resources** para ser sempre fechada.
- Desde o JDBC 4, não é mais preciso carregar o driver à mão com `Class.forName("com.mysql.cj.jdbc.Driver")`: ele se registra sozinho ao estar no classpath. Você vai ver isso em muito código antigo.

## Criar as tabelas a partir do Java

Com a conexão aberta, qualquer instrução SQL pode ser executada por meio de um **`Statement`**. Este exemplo cria uma tabela, insere linhas e conta quantas há (nas próximas lições você verá cada parte em detalhe):

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:escola");
             Statement st = con.createStatement()) {

            st.execute("CREATE TABLE aluno (id INT PRIMARY KEY, nome VARCHAR(40), nota DECIMAL(4,2))");
            st.executeUpdate("INSERT INTO aluno VALUES (1, 'Ada', 9.5), (2, 'Alan', 7.25), (3, 'Grace', 8)");

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM aluno")) {
                rs.next();
                System.out.println("Alunos: " + rs.getInt(1));
            }
        }
    }
}
```

## A loja de exemplo

Nos exercícios da unidade você vai usar o banco de dados de uma pequena **loja**, criado pelo método `criarLoja`, que já vem escrito no código:

| Tabela | Colunas |
| --- | --- |
| `produto` | `id`, `nome`, `categoria`, `preco`, `estoque` |
| `cliente` | `id`, `nome`, `cidade` |
| `pedido` | `id`, `cliente_id` → `cliente`, `produto_id` → `produto`, `unidades` |

> **Atenção:** Nunca escreva a senha do banco de dados no código-fonte: ela acabaria no repositório Git (UT4 de Ambientes). Em um projeto real ela é lida de uma variável de ambiente ou de um arquivo de configuração excluído com `.gitignore`.

> **Moka:** O JDBC é a porta de entrada do Java para qualquer banco de dados. Por cima dele se constroem ferramentas mais cômodas, como o JPA (a próxima unidade), mas todas acabam falando JDBC por baixo.
