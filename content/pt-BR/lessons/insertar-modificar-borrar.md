Consultar é só metade do trabalho: as aplicações também **guardam** dados novos, os **modificam** e os **apagam**. No JDBC, as três operações são feitas do mesmo jeito: um `PreparedStatement` com a instrução `INSERT`, `UPDATE` ou `DELETE` e o método **`executeUpdate()`**.

## executeUpdate

Ao contrário de `executeQuery`, **`executeUpdate()`** não devolve linhas, mas um **`int`**: o **número de linhas afetadas**. É muito útil para verificar se a operação fez o que se esperava.

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:loja")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE produto (id INT PRIMARY KEY, nome VARCHAR(40), preco DECIMAL(8,2), estoque INT)");
            }

            // INSERT
            try (PreparedStatement ps = con.prepareStatement("INSERT INTO produto VALUES (?, ?, ?, ?)")) {
                ps.setInt(1, 1);
                ps.setString(2, "Teclado");
                ps.setDouble(3, 30);
                ps.setInt(4, 12);
                System.out.println("Inseridas: " + ps.executeUpdate());
            }

            // UPDATE
            try (PreparedStatement ps = con.prepareStatement("UPDATE produto SET preco = preco * ? WHERE id = ?")) {
                ps.setDouble(1, 1.10);
                ps.setInt(2, 1);
                System.out.println("Modificadas: " + ps.executeUpdate());
            }

            // DELETE de um id que não existe
            try (PreparedStatement ps = con.prepareStatement("DELETE FROM produto WHERE id = ?")) {
                ps.setInt(1, 99);
                int apagadas = ps.executeUpdate();
                System.out.println(apagadas == 0 ? "Esse produto não existia" : "Apagadas: " + apagadas);
            }
        }
    }
}
```

Um `UPDATE` ou um `DELETE` sem `WHERE` afetam **todas** as linhas da tabela. O número que `executeUpdate` devolve vai avisar você, mas já será tarde: revise sempre o `WHERE`.

## Chaves geradas automaticamente

Muitas tabelas têm uma chave primária atribuída pelo próprio banco de dados (`AUTO_INCREMENT` no MySQL e no H2, `SERIAL` ou `IDENTITY` no PostgreSQL). Ao inserir, muitas vezes é preciso saber **qual identificador foi atribuído**, por exemplo para criar depois os itens de um pedido. Isso é pedido ao preparar a instrução e lido com `getGeneratedKeys()`:

```java
String sql = "INSERT INTO pedido (cliente_id, produto_id, unidades) VALUES (?, ?, ?)";
try (PreparedStatement ps = con.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
    ps.setInt(1, clienteId);
    ps.setInt(2, produtoId);
    ps.setInt(3, unidades);
    ps.executeUpdate();
    try (ResultSet chaves = ps.getGeneratedKeys()) {
        chaves.next();
        int novoId = chaves.getInt(1);
        System.out.println("Pedido criado com id " + novoId);
    }
}
```

## Erros de integridade

O banco de dados protege as suas **restrições**: chaves primárias únicas, chaves estrangeiras que devem existir, colunas `NOT NULL`, `CHECK`… Se uma operação as violar, `executeUpdate` lança uma **`SQLException`** (mais especificamente, uma subclasse como `SQLIntegrityConstraintViolationException`), e a operação não é feita.

```java
try {
    ps.executeUpdate();
} catch (SQLIntegrityConstraintViolationException e) {
    System.out.println("Já existe um produto com esse código");
}
```

É melhor deixar o banco de dados fazer cumprir as regras (e capturar o erro) do que verificar antes com uma consulta: entre a verificação e a inserção, outro usuário poderia ter inserido o mesmo dado.

## Muitas operações: lotes

Para inserir ou modificar muitas linhas, em vez de executar as instruções uma por uma elas podem ser agrupadas em um **lote** (*batch*), enviado de uma vez:

```java
try (PreparedStatement ps = con.prepareStatement("INSERT INTO produto VALUES (?, ?, ?, ?)")) {
    for (Produto p : novos) {
        ps.setInt(1, p.id());
        ps.setString(2, p.nome());
        ps.setDouble(3, p.preco());
        ps.setInt(4, p.estoque());
        ps.addBatch();                       // é acumulada
    }
    int[] resultados = ps.executeBatch();    // são enviadas todas juntas
}
```

Com milhares de linhas, a diferença de tempo é enorme, porque o número de viagens ao banco de dados diminui.

## Resumo

| Operação | SQL | Método | Devolve |
| --- | --- | --- | --- |
| Consultar | `SELECT` | `executeQuery()` | `ResultSet` |
| Inserir | `INSERT` | `executeUpdate()` | Linhas inseridas |
| Modificar | `UPDATE` | `executeUpdate()` | Linhas modificadas |
| Apagar | `DELETE` | `executeUpdate()` | Linhas apagadas |
| Muitas de uma vez | Qualquer uma das anteriores | `addBatch()` + `executeBatch()` | Um `int[]` |

> **Atenção:** Por padrão, no JDBC cada `executeUpdate` é **confirmado imediatamente** (*autocommit*): assim que termina, a mudança é definitiva. Se uma operação for formada por vários passos que devem ser feitos todos ou nenhum, você precisa de uma **transação**, que é o tema da próxima lição.

> **Moka:** Antes de executar um `UPDATE` ou um `DELETE`, leia-o em voz alta com o seu `WHERE`. Se ele não tiver `WHERE`, pergunte-se duas vezes se você quer mesmo mudar todas as linhas.
