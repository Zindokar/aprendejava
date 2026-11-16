// Base de datos de ejemplo de la UT11 (JDBC): una pequeña tienda en H2, en memoria.
// Los ejercicios incluyen este método en Main (dentro de la clase) para crear las tablas
// y los datos al empezar; cada ejecución del sandbox parte de una base de datos nueva.
//
// Tablas:
//   producto(id, nombre, categoria, precio, stock)
//   cliente(id, nombre, ciudad)
//   pedido(id, cliente_id, producto_id, unidades)
import { java } from './_helpers.mjs';

export const CREAR_TIENDA = java`
    // Crea las tablas de la tienda y sus datos de ejemplo. No hace falta modificarlo.
    static void crearTienda(Connection con) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.execute("CREATE TABLE producto (id INT PRIMARY KEY, nombre VARCHAR(40) NOT NULL, "
                    + "categoria VARCHAR(20) NOT NULL, precio DECIMAL(8,2) NOT NULL, stock INT NOT NULL)");
            st.execute("INSERT INTO producto VALUES "
                    + "(1, 'Teclado', 'periféricos', 30.00, 12), (2, 'Ratón', 'periféricos', 15.50, 40), "
                    + "(3, 'Monitor', 'pantallas', 189.99, 5), (4, 'Portátil', 'ordenadores', 899.00, 3), "
                    + "(5, 'Cable HDMI', 'accesorios', 7.25, 0), (6, 'Webcam', 'periféricos', 45.00, 8)");
            st.execute("CREATE TABLE cliente (id INT PRIMARY KEY, nombre VARCHAR(40) NOT NULL, ciudad VARCHAR(30))");
            st.execute("INSERT INTO cliente VALUES (1, 'Ada', 'Sevilla'), (2, 'Alan', 'Cádiz'), "
                    + "(3, 'Grace', 'Sevilla'), (4, 'Linus', 'Huelva')");
            st.execute("CREATE TABLE pedido (id INT AUTO_INCREMENT PRIMARY KEY, cliente_id INT NOT NULL REFERENCES cliente(id), "
                    + "producto_id INT NOT NULL REFERENCES producto(id), unidades INT NOT NULL)");
            st.execute("INSERT INTO pedido (cliente_id, producto_id, unidades) VALUES "
                    + "(1, 1, 2), (1, 3, 1), (2, 2, 3), (3, 4, 1), (3, 2, 1)");
        }
    }
`;
