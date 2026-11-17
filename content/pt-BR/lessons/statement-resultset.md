Com a conexão aberta, o mais habitual é **consultar**: pedir ao banco de dados algumas linhas e percorrê-las a partir do Java. Para isso usam-se duas interfaces: **`Statement`**, que envia a instrução SQL, e **`ResultSet`**, que contém as linhas do resultado.

## Statement

Um `Statement` é criado a partir da conexão e tem três métodos para executar SQL:

| Método | Para | Devolve |
| --- | --- | --- |
| `executeQuery(sql)` | `SELECT` | Um `ResultSet` com as linhas |
| `executeUpdate(sql)` | `INSERT`, `UPDATE`, `DELETE` (e `CREATE`, `DROP`…) | Um `int`: quantas linhas foram modificadas |
| `execute(sql)` | Qualquer instrução | `true` se o resultado for um `ResultSet` |

## Percorrer um ResultSet

Um **`ResultSet`** funciona como um **cursor**: começa posicionado **antes** da primeira linha, e cada chamada a **`next()`** avança para a seguinte e devolve `true`, ou `false` quando não restam mais. Em cada linha as colunas são lidas com os métodos `getXxx`:

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            criarLoja(con);

            try (Statement st = con.createStatement();
                 ResultSet rs = st.executeQuery("SELECT id, nome, preco, estoque FROM produto ORDER BY preco DESC")) {
                while (rs.next()) {
                    int id = rs.getInt("id");
                    String nome = rs.getString("nome");
                    double preco = rs.getDouble("preco");
                    int estoque = rs.getInt("estoque");
                    System.out.printf("%d %-12s R$ %8.2f (%d em estoque)%n", id, nome, preco, estoque);
                }
            }
        }
    }

    static void criarLoja(Connection con) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.execute("CREATE TABLE produto (id INT PRIMARY KEY, nome VARCHAR(40), categoria VARCHAR(20), preco DECIMAL(8,2), estoque INT)");
            st.execute("INSERT INTO produto VALUES (1, 'Teclado', 'periféricos', 30.00, 12), (2, 'Mouse', 'periféricos', 15.50, 40), "
                    + "(3, 'Monitor', 'telas', 189.99, 5), (4, 'Notebook', 'computadores', 899.00, 3), "
                    + "(5, 'Cabo HDMI', 'acessórios', 7.25, 0), (6, 'Webcam', 'periféricos', 45.00, 8)");
        }
    }
}
```

O laço `while (rs.next())` é o padrão básico do JDBC, assim como `while ((linha = in.readLine()) != null)` era o dos arquivos.

## Ler as colunas

| Tipo SQL | Método | Tipo Java |
| --- | --- | --- |
| `INT`, `INTEGER` | `getInt` | `int` |
| `BIGINT` | `getLong` | `long` |
| `DECIMAL`, `NUMERIC` | `getDouble` ou `getBigDecimal` | `double` ou `BigDecimal` |
| `VARCHAR`, `CHAR`, `TEXT` | `getString` | `String` |
| `BOOLEAN` | `getBoolean` | `boolean` |
| `DATE` | `getDate` ou `getObject(col, LocalDate.class)` | `java.sql.Date` ou `LocalDate` |
| `TIMESTAMP` | `getTimestamp` ou `getObject(col, LocalDateTime.class)` | `LocalDateTime` |

As colunas podem ser indicadas por **nome** (`rs.getString("nome")`, mais claro) ou por **posição**, começando em **1** (`rs.getString(2)`), que é o que se usa com colunas calculadas como `COUNT(*)`.

Para valores em dinheiro, em uma aplicação real usa-se `BigDecimal` em vez de `double`, para evitar os erros de arredondamento dos decimais (você viu isso na UT4).

### Valores nulos

Se uma coluna for `NULL`, `getString` devolve `null`, mas `getInt` e `getDouble` devolvem **`0`**. Para distinguir um 0 de verdade de um valor nulo, pergunta-se depois com `rs.wasNull()`.

## Consultas com cálculos

O trabalho pesado (filtrar, ordenar, agrupar, somar) convém ser feito **em SQL**, que é para o que o gerenciador foi pensado, e não trazendo todas as linhas para o Java para calcular lá:

```java
// Mal: trazer tudo e somar no Java
ResultSet rs = st.executeQuery("SELECT preco, estoque FROM produto");
double total = 0;
while (rs.next()) total += rs.getDouble(1) * rs.getInt(2);

// Bem: deixar o banco de dados calcular
ResultSet rs = st.executeQuery("SELECT SUM(preco * estoque) FROM produto");
rs.next();
double total = rs.getDouble(1);
```

Com uma tabela de dez linhas tanto faz; com dez milhões, a diferença é enorme.

## Consultas com JOIN

As consultas podem combinar tabelas, exatamente como no módulo de Bancos de Dados. A partir do Java só muda o texto do SQL:

```java
String sql = """
        SELECT c.nome, p.nome AS produto, pe.unidades
        FROM pedido pe
        JOIN cliente c ON c.id = pe.cliente_id
        JOIN produto p ON p.id = pe.produto_id
        ORDER BY c.nome
        """;
```

Quando duas colunas têm o mesmo nome em tabelas diferentes (`c.nome` e `p.nome`), dá-se a elas um **alias** com `AS` para lê-las por nome sem ambiguidade.

## Converter linhas em objetos

Em um programa orientado a objetos, cada linha costuma ser convertida em um **objeto** (um record é perfeito para isso), e o resto do programa trabalha com a lista de objetos, sem saber nada de SQL:

```java
record Produto(int id, String nome, double preco, int estoque) { }

List<Produto> produtos = new ArrayList<>();
while (rs.next()) {
    produtos.add(new Produto(rs.getInt("id"), rs.getString("nome"),
                             rs.getDouble("preco"), rs.getInt("estoque")));
}
```

É o primeiro passo rumo ao padrão DAO da última lição da unidade.

> **Atenção:** Não se esqueça de chamar `next()` antes de ler a primeira linha: o cursor começa **antes** dela. Se você chamar `getInt` sem `next()`, é lançada uma `SQLException`.

> **Moka:** Deixe o banco de dados fazer o que ele sabe fazer melhor: filtrar, ordenar e resumir. Para o Java, traga só as linhas de que você realmente precisa.
