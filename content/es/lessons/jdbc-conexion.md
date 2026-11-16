Los ficheros de la UT10 sirven para guardar datos, pero en cuanto hay muchos, varios usuarios a la vez o búsquedas complicadas, se quedan cortos. Las aplicaciones reales guardan su información en **bases de datos relacionales**, y Java se comunica con ellas a través de **JDBC**. En esta unidad aprenderás a conectar tus programas a una base de datos, consultar y modificar sus datos, y hacerlo de forma segura.

## Qué es JDBC

**JDBC** (*Java Database Connectivity*) es la API estándar de Java para trabajar con bases de datos relacionales. Está en el paquete `java.sql` y define **interfaces** (`Connection`, `Statement`, `ResultSet`…) que son iguales para cualquier gestor: MySQL, PostgreSQL, Oracle, SQL Server, SQLite, H2…

```text
   Tu programa
       │  usa las interfaces de java.sql (siempre las mismas)
       ▼
   ┌───────────────┐
   │   API JDBC    │
   └───────┬───────┘
           │  implementadas por
   ┌───────┴───────┬──────────────────┬─────────────────┐
   ▼               ▼                  ▼                 ▼
 Driver MySQL   Driver PostgreSQL   Driver Oracle     Driver H2
   │               │                  │                 │
 MySQL          PostgreSQL          Oracle            H2
```

Cada gestor proporciona un **driver** (o **conector**): un JAR que implementa esas interfaces para hablar su protocolo. Tu código usa solo las interfaces de `java.sql`; para cambiar de MySQL a PostgreSQL basta, en principio, con cambiar el driver y la dirección de conexión. Es el polimorfismo de la UT7 aplicado a gran escala.

En un proyecto real, el driver se añade como dependencia con Maven (UT2 de Entornos):

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <version>9.1.0</version>
</dependency>
```

## La base de datos de este playground

Aquí no hay un servidor de MySQL, pero sí **H2**: un gestor de bases de datos escrito en Java que puede funcionar **en memoria**, dentro del propio programa. La base de datos se crea al conectarse y desaparece al terminar la ejecución, así que en cada ejercicio el programa empieza creando sus tablas. El SQL y el código JDBC son exactamente los mismos que con MySQL.

## La URL de conexión

Para conectarse se usa una **URL JDBC**, que indica el driver, el servidor y la base de datos:

| Gestor | URL de ejemplo |
| --- | --- |
| MySQL | `jdbc:mysql://localhost:3306/instituto` |
| PostgreSQL | `jdbc:postgresql://servidor:5432/instituto` |
| Oracle | `jdbc:oracle:thin:@servidor:1521:XE` |
| SQLite | `jdbc:sqlite:instituto.db` (un fichero) |
| H2 en memoria | `jdbc:h2:mem:instituto` |

## Conectarse

La clase **`DriverManager`** busca entre los drivers disponibles el que entiende la URL y abre la conexión. El resultado es un objeto **`Connection`**, que representa la sesión con la base de datos:

```java-run
import java.sql.Connection;
import java.sql.DatabaseMetaData;
import java.sql.DriverManager;
import java.sql.SQLException;

public class Main {
    public static void main(String[] args) {
        String url = "jdbc:h2:mem:instituto";

        try (Connection con = DriverManager.getConnection(url)) {
            DatabaseMetaData info = con.getMetaData();
            System.out.println("Conectado a " + info.getDatabaseProductName());
            System.out.println("Driver: " + info.getDriverName());
            System.out.println("¿Conexión válida? " + con.isValid(2));
        } catch (SQLException e) {
            System.out.println("No se pudo conectar: " + e.getMessage());
        }
    }
}
```

Con un servidor real se pasan además el usuario y la contraseña:

```java
Connection con = DriverManager.getConnection(
        "jdbc:mysql://localhost:3306/instituto", "usuario", "contraseña");
```

Tres detalles importantes:

- **`SQLException`** es checked (UT8): casi cualquier operación con la base de datos puede lanzarla, porque el servidor puede no responder, la consulta puede ser incorrecta o los datos pueden violar una restricción.
- La conexión es un **recurso**: ocupa memoria y una plaza en el servidor. Se abre en un **try-with-resources** para que se cierre siempre.
- Desde JDBC 4, ya no hace falta cargar el driver a mano con `Class.forName("com.mysql.cj.jdbc.Driver")`: se registra solo al estar en el classpath. Lo verás en mucho código antiguo.

## Crear las tablas desde Java

Con la conexión abierta, cualquier sentencia SQL se puede ejecutar mediante un **`Statement`**. Este ejemplo crea una tabla, inserta filas y cuenta cuántas hay (en las próximas lecciones verás cada parte en detalle):

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:instituto");
             Statement st = con.createStatement()) {

            st.execute("CREATE TABLE alumno (id INT PRIMARY KEY, nombre VARCHAR(40), nota DECIMAL(4,2))");
            st.executeUpdate("INSERT INTO alumno VALUES (1, 'Ada', 9.5), (2, 'Alan', 7.25), (3, 'Grace', 8)");

            try (ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM alumno")) {
                rs.next();
                System.out.println("Alumnos: " + rs.getInt(1));
            }
        }
    }
}
```

## La tienda de ejemplo

En los ejercicios de la unidad usarás la base de datos de una pequeña **tienda**, que crea el método `crearTienda` que ya viene escrito en el código:

| Tabla | Columnas |
| --- | --- |
| `producto` | `id`, `nombre`, `categoria`, `precio`, `stock` |
| `cliente` | `id`, `nombre`, `ciudad` |
| `pedido` | `id`, `cliente_id` → `cliente`, `producto_id` → `producto`, `unidades` |

> **Ojo:** Nunca escribas la contraseña de la base de datos en el código fuente: acabaría en el repositorio de Git (UT4 de Entornos). En un proyecto real se lee de una variable de entorno o de un fichero de configuración excluido con `.gitignore`.

> **Moka:** JDBC es la puerta de entrada de Java a cualquier base de datos. Por encima se construyen herramientas más cómodas, como JPA (la próxima unidad), pero todas acaban hablando JDBC por debajo.
