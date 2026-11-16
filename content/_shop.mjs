// Example database for unit 11 (JDBC) in English: a small shop in H2, in memory.
// It is the English counterpart of _tienda.mjs. The exercises include this method in Main
// (inside the class) to create the tables and the data at the start; each sandbox run
// starts from a new database.
//
// Tables:
//   product(id, name, category, price, stock)
//   customer(id, name, city)
//   orders(id, customer_id, product_id, units)      (ORDER is a reserved word in SQL)
import { java } from './_helpers.mjs';

export const CREATE_SHOP = java`
    // Creates the shop tables and their example data. You don't need to change it.
    static void createShop(Connection con) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.execute("CREATE TABLE product (id INT PRIMARY KEY, name VARCHAR(40) NOT NULL, "
                    + "category VARCHAR(20) NOT NULL, price DECIMAL(8,2) NOT NULL, stock INT NOT NULL)");
            st.execute("INSERT INTO product VALUES "
                    + "(1, 'Keyboard', 'peripherals', 30.00, 12), (2, 'Mouse', 'peripherals', 15.50, 40), "
                    + "(3, 'Monitor', 'screens', 189.99, 5), (4, 'Laptop', 'computers', 899.00, 3), "
                    + "(5, 'HDMI Cable', 'accessories', 7.25, 0), (6, 'Webcam', 'peripherals', 45.00, 8)");
            st.execute("CREATE TABLE customer (id INT PRIMARY KEY, name VARCHAR(40) NOT NULL, city VARCHAR(30))");
            st.execute("INSERT INTO customer VALUES (1, 'Ada', 'Seville'), (2, 'Alan', 'Cádiz'), "
                    + "(3, 'Grace', 'Seville'), (4, 'Linus', 'Huelva')");
            st.execute("CREATE TABLE orders (id INT AUTO_INCREMENT PRIMARY KEY, customer_id INT NOT NULL REFERENCES customer(id), "
                    + "product_id INT NOT NULL REFERENCES product(id), units INT NOT NULL)");
            st.execute("INSERT INTO orders (customer_id, product_id, units) VALUES "
                    + "(1, 1, 2), (1, 3, 1), (2, 2, 3), (3, 4, 1), (3, 2, 1)");
        }
    }
`;
