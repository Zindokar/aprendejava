Uma transferência bancária são duas operações: subtrair de uma conta e somar a outra. O que acontece se o programa falhar bem entre as duas? O dinheiro saiu de uma conta e não chegou à outra. Para que isso não possa acontecer, os bancos de dados agrupam as operações relacionadas em **transações**: ou são feitas **todas**, ou **nenhuma**.

## O que é uma transação

Uma **transação** é um conjunto de operações que o banco de dados trata como uma **unidade**. Ela garante as propriedades **ACID**:

| Propriedade | Significado |
| --- | --- |
| **Atomicidade** (*Atomicity*) | Tudo ou nada: se uma operação falhar, todas são desfeitas |
| **Consistência** (*Consistency*) | O banco de dados passa de um estado válido para outro estado válido, respeitando todas as suas restrições |
| **Isolamento** (*Isolation*) | As transações simultâneas não veem as mudanças pela metade das outras |
| **Durabilidade** (*Durability*) | Uma vez confirmada, a transação permanece mesmo que o sistema caia |

## Autocommit

Por padrão, uma `Connection` do JDBC está no modo **autocommit**: cada instrução é uma transação por si só e é confirmada assim que termina. Para agrupar várias, ele é desativado:

```java
con.setAutoCommit(false);     // a partir daqui, nada é definitivo até o commit
```

E a transação termina de uma destas duas formas:

- **`con.commit()`**: **confirma** todas as mudanças desde o início da transação. Elas passam a ser definitivas e visíveis para os outros.
- **`con.rollback()`**: **desfaz** todas as mudanças desde o início da transação, como se não tivessem acontecido.

## O padrão de uma transação

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:banco")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE conta (id INT PRIMARY KEY, titular VARCHAR(20), saldo DECIMAL(10,2) CHECK (saldo >= 0))");
                st.execute("INSERT INTO conta VALUES (1, 'Ada', 100), (2, 'Alan', 50)");
            }

            transferir(con, 1, 2, 30);      // certo
            transferir(con, 2, 1, 500);     // Alan não tem 500: falha e tudo é desfeito
            mostrar(con);
        }
    }

    static void transferir(Connection con, int origem, int destino, double quantia) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement subtrair = con.prepareStatement("UPDATE conta SET saldo = saldo - ? WHERE id = ?");
             PreparedStatement somar = con.prepareStatement("UPDATE conta SET saldo = saldo + ? WHERE id = ?")) {
            somar.setDouble(1, quantia);
            somar.setInt(2, destino);
            somar.executeUpdate();              // primeiro soma-se ao destino...

            subtrair.setDouble(1, quantia);
            subtrair.setInt(2, origem);
            subtrair.executeUpdate();           // ...e se a origem ficar negativa, o CHECK impede

            con.commit();
            System.out.println("Transferência de " + quantia + " feita");
        } catch (SQLException e) {
            con.rollback();                     // a soma ao destino também é desfeita
            System.out.println("Transferência de " + quantia + " cancelada");
        } finally {
            con.setAutoCommit(true);
        }
    }

    static void mostrar(Connection con) throws SQLException {
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT titular, saldo FROM conta ORDER BY id")) {
            while (rs.next()) System.out.printf("%s: %.2f%n", rs.getString(1), rs.getDouble(2));
        }
    }
}
```

Na segunda transferência, a soma à conta de Ada **já tinha sido executada** quando a subtração da de Alan falhou. Graças ao `rollback`, Ada não recebe 500 reais que ninguém pagou.

O esquema é sempre o mesmo:

1. `setAutoCommit(false)`.
2. As operações, dentro de um `try`.
3. Se todas derem certo: `commit()`.
4. Se algo falhar (`catch`): `rollback()`.
5. No `finally`, deixar a conexão de novo como estava.

## Desfazer por uma regra do programa

Não se desfaz só quando o banco de dados lança uma exceção. Também quando o **programa** detecta que algo não cumpre uma regra de negócio, por exemplo, que não há estoque suficiente para um pedido:

```java
if (estoqueDisponivel < unidades) {
    con.rollback();
    return false;
}
```

## Pontos de salvamento

Dentro de uma transação longa é possível marcar um **ponto de salvamento** (*savepoint*) e desfazer só até ele, conservando o anterior:

```java
Savepoint antesDosItens = con.setSavepoint();
// ...
con.rollback(antesDosItens);     // desfaz a partir do savepoint, não tudo
```

## Isolamento

Quando vários usuários trabalham ao mesmo tempo, o **nível de isolamento** decide o que cada transação vê das outras. Quanto mais alto, mais seguro e mais lento:

| Nível | Evita |
| --- | --- |
| `READ_UNCOMMITTED` | Nada: é possível ler mudanças ainda não confirmadas (*leituras sujas*) |
| `READ_COMMITTED` | Leituras sujas (é o nível padrão em muitos gerenciadores) |
| `REPEATABLE_READ` | Além disso, que um dado lido mude se for lido de novo na mesma transação |
| `SERIALIZABLE` | Além disso, que apareçam linhas novas (*fantasmas*): as transações se comportam como se fossem uma de cada vez |

```java
con.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE);
```

> **Atenção:** Se você desativar o autocommit e esquecer o `commit()`, as mudanças **não** são salvas: ao fechar a conexão, a maioria dos gerenciadores as desfaz. E se você esquecer o `rollback()` no `catch`, a conexão fica com uma transação pela metade.

> **Moka:** Pergunte-se sempre: se o programa desligasse bem entre estas duas operações, os dados ficariam em um estado absurdo? Se a resposta for sim, você precisa de uma transação.
