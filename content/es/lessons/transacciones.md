Una transferencia bancaria son dos operaciones: restar de una cuenta y sumar a otra. ¿Qué pasa si el programa falla justo entre las dos? El dinero ha salido de una cuenta y no ha llegado a la otra. Para que eso no pueda ocurrir, las bases de datos agrupan las operaciones relacionadas en **transacciones**: o se hacen **todas**, o **ninguna**.

## Qué es una transacción

Una **transacción** es un conjunto de operaciones que la base de datos trata como una **unidad**. Garantiza las propiedades **ACID**:

| Propiedad | Significado |
| --- | --- |
| **Atomicidad** (*Atomicity*) | Todo o nada: si una operación falla, se deshacen todas |
| **Consistencia** (*Consistency*) | La base de datos pasa de un estado válido a otro estado válido, respetando todas sus restricciones |
| **Aislamiento** (*Isolation*) | Las transacciones simultáneas no ven los cambios a medias de las demás |
| **Durabilidad** (*Durability*) | Una vez confirmada, la transacción permanece aunque se caiga el sistema |

## Autocommit

Por defecto, una `Connection` de JDBC está en modo **autocommit**: cada sentencia es una transacción por sí sola y se confirma en cuanto termina. Para agrupar varias, se desactiva:

```java
con.setAutoCommit(false);     // a partir de aquí, nada es definitivo hasta el commit
```

Y se termina la transacción de una de estas dos formas:

- **`con.commit()`**: **confirma** todos los cambios desde el inicio de la transacción. Pasan a ser definitivos y visibles para los demás.
- **`con.rollback()`**: **deshace** todos los cambios desde el inicio de la transacción, como si no hubieran ocurrido.

## El patrón de una transacción

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:banco")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE cuenta (id INT PRIMARY KEY, titular VARCHAR(20), saldo DECIMAL(10,2) CHECK (saldo >= 0))");
                st.execute("INSERT INTO cuenta VALUES (1, 'Ada', 100), (2, 'Alan', 50)");
            }

            transferir(con, 1, 2, 30);      // bien
            transferir(con, 2, 1, 500);     // Alan no tiene 500: falla y se deshace todo
            mostrar(con);
        }
    }

    static void transferir(Connection con, int origen, int destino, double cantidad) throws SQLException {
        con.setAutoCommit(false);
        try (PreparedStatement restar = con.prepareStatement("UPDATE cuenta SET saldo = saldo - ? WHERE id = ?");
             PreparedStatement sumar = con.prepareStatement("UPDATE cuenta SET saldo = saldo + ? WHERE id = ?")) {
            sumar.setDouble(1, cantidad);
            sumar.setInt(2, destino);
            sumar.executeUpdate();              // primero se suma al destino...

            restar.setDouble(1, cantidad);
            restar.setInt(2, origen);
            restar.executeUpdate();             // ...y si el origen queda negativo, el CHECK lo impide

            con.commit();
            System.out.println("Transferencia de " + cantidad + " hecha");
        } catch (SQLException e) {
            con.rollback();                     // se deshace también la suma al destino
            System.out.println("Transferencia de " + cantidad + " cancelada");
        } finally {
            con.setAutoCommit(true);
        }
    }

    static void mostrar(Connection con) throws SQLException {
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery("SELECT titular, saldo FROM cuenta ORDER BY id")) {
            while (rs.next()) System.out.printf("%s: %.2f%n", rs.getString(1), rs.getDouble(2));
        }
    }
}
```

En la segunda transferencia, la suma a la cuenta de Ada **ya se había ejecutado** cuando falló la resta de la de Alan. Gracias al `rollback`, Ada no recibe 500 euros que nadie ha pagado.

El esquema es siempre el mismo:

1. `setAutoCommit(false)`.
2. Las operaciones, dentro de un `try`.
3. Si todas van bien: `commit()`.
4. Si algo falla (`catch`): `rollback()`.
5. En el `finally`, volver a dejar la conexión como estaba.

## Deshacer por una regla del programa

No solo se deshace cuando la base de datos lanza una excepción. También cuando el **programa** detecta que algo no cumple una regla de negocio, por ejemplo, que no hay stock suficiente para un pedido:

```java
if (stockDisponible < unidades) {
    con.rollback();
    return false;
}
```

## Puntos de guardado

Dentro de una transacción larga se puede marcar un **punto de guardado** (*savepoint*) y deshacer solo hasta él, conservando lo anterior:

```java
Savepoint antesDeLasLineas = con.setSavepoint();
// ...
con.rollback(antesDeLasLineas);     // deshace desde el savepoint, no todo
```

## Aislamiento

Cuando varios usuarios trabajan a la vez, el **nivel de aislamiento** decide qué ve cada transacción de las demás. Cuanto más alto, más seguro y más lento:

| Nivel | Evita |
| --- | --- |
| `READ_UNCOMMITTED` | Nada: se pueden leer cambios aún no confirmados (*lecturas sucias*) |
| `READ_COMMITTED` | Lecturas sucias (es el nivel por defecto en muchos gestores) |
| `REPEATABLE_READ` | Además, que un dato leído cambie si se vuelve a leer en la misma transacción |
| `SERIALIZABLE` | Además, que aparezcan filas nuevas (*fantasmas*): las transacciones se comportan como si fueran de una en una |

```java
con.setTransactionIsolation(Connection.TRANSACTION_SERIALIZABLE);
```

> **Ojo:** Si desactivas el autocommit y olvidas el `commit()`, los cambios **no** se guardan: al cerrar la conexión, la mayoría de los gestores los deshacen. Y si olvidas el `rollback()` en el `catch`, la conexión queda con una transacción a medias.

> **Moka:** Pregúntate siempre: si el programa se apagara justo entre estas dos operaciones, ¿quedarían los datos en un estado absurdo? Si la respuesta es sí, necesitas una transacción.
