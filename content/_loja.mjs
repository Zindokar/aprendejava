// Banco de dados de exemplo da UT11 (JDBC) em português: uma pequena loja no H2, na memória.
// É a contrapartida em português de _tienda.mjs. Os exercícios incluem este método em Main
// (dentro da classe) para criar as tabelas e os dados no início; cada execução do sandbox
// parte de um banco de dados novo.
//
// Tabelas:
//   produto(id, nome, categoria, preco, estoque)
//   cliente(id, nome, cidade)
//   pedido(id, cliente_id, produto_id, unidades)
import { java } from './_helpers.mjs';

export const CRIAR_LOJA = java`
    // Cria as tabelas da loja e os seus dados de exemplo. Não é preciso modificá-lo.
    static void criarLoja(Connection con) throws SQLException {
        try (Statement st = con.createStatement()) {
            st.execute("CREATE TABLE produto (id INT PRIMARY KEY, nome VARCHAR(40) NOT NULL, "
                    + "categoria VARCHAR(20) NOT NULL, preco DECIMAL(8,2) NOT NULL, estoque INT NOT NULL)");
            st.execute("INSERT INTO produto VALUES "
                    + "(1, 'Teclado', 'periféricos', 30.00, 12), (2, 'Mouse', 'periféricos', 15.50, 40), "
                    + "(3, 'Monitor', 'telas', 189.99, 5), (4, 'Notebook', 'computadores', 899.00, 3), "
                    + "(5, 'Cabo HDMI', 'acessórios', 7.25, 0), (6, 'Webcam', 'periféricos', 45.00, 8)");
            st.execute("CREATE TABLE cliente (id INT PRIMARY KEY, nome VARCHAR(40) NOT NULL, cidade VARCHAR(30))");
            st.execute("INSERT INTO cliente VALUES (1, 'Ada', 'Salvador'), (2, 'Alan', 'Recife'), "
                    + "(3, 'Grace', 'Salvador'), (4, 'Linus', 'Curitiba')");
            st.execute("CREATE TABLE pedido (id INT AUTO_INCREMENT PRIMARY KEY, cliente_id INT NOT NULL REFERENCES cliente(id), "
                    + "produto_id INT NOT NULL REFERENCES produto(id), unidades INT NOT NULL)");
            st.execute("INSERT INTO pedido (cliente_id, produto_id, unidades) VALUES "
                    + "(1, 1, 2), (1, 3, 1), (2, 2, 3), (3, 4, 1), (3, 2, 1)");
        }
    }
`;
