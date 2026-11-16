import { java } from '../../_helpers.mjs';
import { CREAR_TIENDA } from '../../_tienda.mjs';

const fin = '\n' + CREAR_TIENDA + '}\n';

const COMUN = java`
record Cliente(int id, String nombre, String ciudad) { }

interface ClienteDao {
    Optional<Cliente> buscarPorId(int id);
    List<Cliente> listarPorCiudad(String ciudad);
    void insertar(Cliente c);
    boolean borrar(int id);
}
`;

const MAIN_DAO = java`
import java.sql.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        Scanner teclado = new Scanner(System.in);
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:tienda")) {
            crearTienda(con);
            ClienteDao dao = new ClienteDaoJdbc(con);

            while (teclado.hasNext()) {
                String orden = teclado.next();
                switch (orden) {
                    case "buscar" -> System.out.println(dao.buscarPorId(teclado.nextInt()).map(Cliente::nombre).orElse("no existe"));
                    case "ciudad" -> System.out.println(dao.listarPorCiudad(teclado.next()).stream().map(Cliente::nombre).toList());
                    case "alta" -> {
                        dao.insertar(new Cliente(teclado.nextInt(), teclado.next(), teclado.next()));
                        System.out.println("alta hecha");
                    }
                    case "baja" -> System.out.println(dao.borrar(teclado.nextInt()) ? "baja hecha" : "no se puede dar de baja");
                    default -> System.out.println("orden desconocida");
                }
            }
        }
    }
`;

export default [
  {
    id: 'dao-1',
    type: 'code',
    title: 'Un DAO de clientes',
    prompt:
      'Completa la clase `ClienteDaoJdbc`, que implementa la interfaz `ClienteDao` con JDBC:\n\n- `buscarPorId`: un `Optional` con el cliente, o vacío si no existe.\n- `listarPorCiudad`: los clientes de esa ciudad, ordenados por nombre.\n- `insertar`: da de alta el cliente.\n- `borrar`: lo borra y devuelve `true`; si no existe o tiene pedidos (la clave ajena lo impide), devuelve `false`.\n\nUsa siempre `PreparedStatement`. Para no repetir código, escribe un método privado que convierta la fila actual del `ResultSet` en un `Cliente`. Las `SQLException` de `buscarPorId`, `listarPorCiudad` e `insertar` envuélvelas en una `RuntimeException`.\n\nEl `main` (ya escrito) ejecuta las órdenes de la entrada.\n\nPara la entrada:\n\n```text\nbuscar 2\nbuscar 9\nciudad Sevilla\nalta 5 Margaret Sevilla\nciudad Sevilla\nbaja 1\nbaja 5\n```\n\nLa salida es:\n\n```text\nAlan\nno existe\n[Ada, Grace]\nalta hecha\n[Ada, Grace, Margaret]\nno se puede dar de baja\nbaja hecha\n```',
    starter:
      MAIN_DAO + fin + COMUN +
      java`
class ClienteDaoJdbc implements ClienteDao {
    private final Connection con;

    ClienteDaoJdbc(Connection con) {
        this.con = con;
    }

    @Override
    public Optional<Cliente> buscarPorId(int id) {
        return Optional.empty();
    }

    @Override
    public List<Cliente> listarPorCiudad(String ciudad) {
        return new ArrayList<>();
    }

    @Override
    public void insertar(Cliente c) {
    }

    @Override
    public boolean borrar(int id) {
        return false;
    }
}
`,
    hint: 'El método auxiliar: `private Cliente aCliente(ResultSet rs) throws SQLException { return new Cliente(rs.getInt("id"), rs.getString("nombre"), rs.getString("ciudad")); }`. En `buscarPorId`: `return rs.next() ? Optional.of(aCliente(rs)) : Optional.empty();`',
    solution:
      MAIN_DAO + fin + COMUN +
      java`
class ClienteDaoJdbc implements ClienteDao {
    private final Connection con;

    ClienteDaoJdbc(Connection con) {
        this.con = con;
    }

    private Cliente aCliente(ResultSet rs) throws SQLException {
        return new Cliente(rs.getInt("id"), rs.getString("nombre"), rs.getString("ciudad"));
    }

    @Override
    public Optional<Cliente> buscarPorId(int id) {
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM cliente WHERE id = ?")) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? Optional.of(aCliente(rs)) : Optional.empty();
            }
        } catch (SQLException e) {
            throw new RuntimeException("Error al buscar el cliente " + id, e);
        }
    }

    @Override
    public List<Cliente> listarPorCiudad(String ciudad) {
        List<Cliente> lista = new ArrayList<>();
        try (PreparedStatement ps = con.prepareStatement("SELECT * FROM cliente WHERE ciudad = ? ORDER BY nombre")) {
            ps.setString(1, ciudad);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) lista.add(aCliente(rs));
            }
            return lista;
        } catch (SQLException e) {
            throw new RuntimeException("Error al listar los clientes de " + ciudad, e);
        }
    }

    @Override
    public void insertar(Cliente c) {
        try (PreparedStatement ps = con.prepareStatement("INSERT INTO cliente VALUES (?, ?, ?)")) {
            ps.setInt(1, c.id());
            ps.setString(2, c.nombre());
            ps.setString(3, c.ciudad());
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Error al insertar " + c, e);
        }
    }

    @Override
    public boolean borrar(int id) {
        try (PreparedStatement ps = con.prepareStatement("DELETE FROM cliente WHERE id = ?")) {
            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            return false;
        }
    }
}
`,
    require: [
      { pattern: 'private\\s+Cliente\\s+\\w+\\s*\\(\\s*ResultSet\\s+\\w+\\s*\\)', message: 'Escribe un método privado que convierta una fila del `ResultSet` en un `Cliente`.' },
      { pattern: '\\.\\s*prepareStatement\\s*\\(', message: 'Usa `PreparedStatement`.' },
    ],
    tests: [
      {
        name: 'Todas las operaciones',
        stdin: 'buscar 2\nbuscar 9\nciudad Sevilla\nalta 5 Margaret Sevilla\nciudad Sevilla\nbaja 1\nbaja 5\n',
        expected: 'Alan\nno existe\n[Ada, Grace]\nalta hecha\n[Ada, Grace, Margaret]\nno se puede dar de baja\nbaja hecha\n',
      },
      { name: 'Ciudad sin clientes y baja inexistente', stdin: 'ciudad Málaga\nbaja 42\nbuscar 4\n', expected: '[]\nno se puede dar de baja\nLinus\n' },
    ],
  },
  {
    id: 'dao-2',
    type: 'code',
    title: 'El mismo programa, sin base de datos',
    prompt:
      'La gran ventaja del DAO es que la lógica no depende de la base de datos. Escribe `ClienteDaoMemoria`, otra implementación de `ClienteDao` que guarda los clientes en un `Map<Integer, Cliente>` (un `TreeMap`), sin SQL. El servicio `Fidelizacion` (ya escrito) solo conoce la interfaz, y el `main` lo usa con tu DAO en memoria.\n\n`borrar` devuelve `true` si el cliente existía. `listarPorCiudad` los devuelve ordenados por nombre.\n\nPara la entrada:\n\n```text\n1 Ada Sevilla\n2 Alan Cádiz\n3 Grace Sevilla\n```\n\nLa salida es:\n\n```text\nSevilla: [Ada, Grace]\nTarjeta para Grace: sí\nTarjeta para Linus: no existe\nBorrado 2: true\nCádiz: []\n```',
    starter:
      java`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ClienteDao dao = new ClienteDaoMemoria();
        while (teclado.hasNextInt()) {
            dao.insertar(new Cliente(teclado.nextInt(), teclado.next(), teclado.next()));
        }
        Fidelizacion servicio = new Fidelizacion(dao);

        System.out.println("Sevilla: " + dao.listarPorCiudad("Sevilla").stream().map(Cliente::nombre).toList());
        System.out.println("Tarjeta para Grace: " + servicio.puedeTenerTarjeta(3));
        System.out.println("Tarjeta para Linus: " + servicio.puedeTenerTarjeta(4));
        System.out.println("Borrado 2: " + dao.borrar(2));
        System.out.println("Cádiz: " + dao.listarPorCiudad("Cádiz").stream().map(Cliente::nombre).toList());
    }
}

// Lógica de negocio: no sabe nada de cómo se guardan los clientes
class Fidelizacion {
    private final ClienteDao clientes;

    Fidelizacion(ClienteDao clientes) {
        this.clientes = clientes;
    }

    String puedeTenerTarjeta(int id) {
        return clientes.buscarPorId(id)
                .map(c -> c.ciudad().equals("Sevilla") ? "sí" : "no")
                .orElse("no existe");
    }
}
` + COMUN + java`
// Escribe aquí ClienteDaoMemoria
`,
    hint: '`private final Map<Integer, Cliente> datos = new TreeMap<>();`. `buscarPorId`: `Optional.ofNullable(datos.get(id))`. `borrar`: `datos.remove(id) != null`. `listarPorCiudad`: un stream con `filter` y `sorted(Comparator.comparing(Cliente::nombre))`.',
    solution:
      java`
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        ClienteDao dao = new ClienteDaoMemoria();
        while (teclado.hasNextInt()) {
            dao.insertar(new Cliente(teclado.nextInt(), teclado.next(), teclado.next()));
        }
        Fidelizacion servicio = new Fidelizacion(dao);

        System.out.println("Sevilla: " + dao.listarPorCiudad("Sevilla").stream().map(Cliente::nombre).toList());
        System.out.println("Tarjeta para Grace: " + servicio.puedeTenerTarjeta(3));
        System.out.println("Tarjeta para Linus: " + servicio.puedeTenerTarjeta(4));
        System.out.println("Borrado 2: " + dao.borrar(2));
        System.out.println("Cádiz: " + dao.listarPorCiudad("Cádiz").stream().map(Cliente::nombre).toList());
    }
}

class Fidelizacion {
    private final ClienteDao clientes;

    Fidelizacion(ClienteDao clientes) {
        this.clientes = clientes;
    }

    String puedeTenerTarjeta(int id) {
        return clientes.buscarPorId(id)
                .map(c -> c.ciudad().equals("Sevilla") ? "sí" : "no")
                .orElse("no existe");
    }
}
` + COMUN + java`
class ClienteDaoMemoria implements ClienteDao {
    private final Map<Integer, Cliente> datos = new TreeMap<>();

    @Override
    public Optional<Cliente> buscarPorId(int id) {
        return Optional.ofNullable(datos.get(id));
    }

    @Override
    public List<Cliente> listarPorCiudad(String ciudad) {
        return datos.values().stream()
                .filter(c -> c.ciudad().equals(ciudad))
                .sorted(Comparator.comparing(Cliente::nombre))
                .toList();
    }

    @Override
    public void insertar(Cliente c) {
        datos.put(c.id(), c);
    }

    @Override
    public boolean borrar(int id) {
        return datos.remove(id) != null;
    }
}
`,
    require: [{ pattern: 'class\\s+ClienteDaoMemoria\\s+implements\\s+ClienteDao', message: '`ClienteDaoMemoria` debe implementar `ClienteDao`.' }],
    forbid: [{ pattern: 'java\\.sql|Connection|ResultSet', message: 'Esta implementación no usa base de datos.' }],
    tests: [
      { name: 'Tres clientes', stdin: '1 Ada Sevilla\n2 Alan Cádiz\n3 Grace Sevilla\n', expected: 'Sevilla: [Ada, Grace]\nTarjeta para Grace: sí\nTarjeta para Linus: no existe\nBorrado 2: true\nCádiz: []\n' },
      { name: 'Otros datos', stdin: '3 Zoe Cádiz\n2 Alan Cádiz\n', expected: 'Sevilla: []\nTarjeta para Grace: no\nTarjeta para Linus: no existe\nBorrado 2: true\nCádiz: [Zoe]\n' },
    ],
  },
  {
    id: 'dao-3',
    type: 'quiz',
    title: 'Qué es un DAO',
    prompt: '¿Cuál es la responsabilidad de un DAO?',
    options: [
      'Mostrar los datos al usuario',
      'Concentrar todo el acceso a los datos de una entidad, ocultando el SQL al resto del programa',
      'Aplicar las reglas de negocio',
      'Crear las tablas de la base de datos',
    ],
    answer: 1,
    explanation: 'Las reglas de negocio van en el servicio; la presentación, en la interfaz.',
  },
  {
    id: 'dao-4',
    type: 'quiz',
    title: 'Por qué una interfaz',
    prompt: '¿Por qué el servicio recibe un `ProductoDao` (interfaz) y no un `ProductoDaoJdbc`?',
    options: [
      'Porque las interfaces son más rápidas',
      'Para poder cambiar la implementación (JDBC, JPA, memoria para las pruebas) sin modificar el servicio',
      'Porque Java no permite usar clases como parámetros',
      'Para que el DAO no tenga atributos',
    ],
    answer: 1,
    explanation: 'Es el polimorfismo de la UT7 aplicado al diseño de capas.',
  },
  {
    id: 'dao-5',
    type: 'quiz',
    title: 'CRUD',
    prompt: '¿Qué significan las siglas CRUD?',
    options: ['Copiar, Recuperar, Unir, Duplicar', 'Crear, Leer, Actualizar, Borrar', 'Conectar, Revisar, Usar, Desconectar', 'Cliente, Recurso, Usuario, Dato'],
    answer: 1,
    explanation: '*Create*, *Read*, *Update*, *Delete*: las cuatro operaciones básicas sobre los datos.',
  },
  {
    id: 'dao-6',
    type: 'quiz',
    title: 'Optional',
    prompt: '¿Por qué `buscarPorId` devuelve `Optional<Producto>` en lugar de `Producto`?',
    options: [
      'Porque es obligatorio en JDBC',
      'Para dejar explícito que el producto puede no existir, en lugar de devolver `null`',
      'Para que la consulta sea más rápida',
      'Porque los records no pueden devolverse',
    ],
    answer: 1,
    explanation: 'Quien llama está obligado a pensar en el caso vacío, con `orElse`, `map`, `isPresent`…',
  },
];
