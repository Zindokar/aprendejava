Quase todas as consultas de uma aplicação dependem de dados que chegam de fora: o que o usuário escreve em um campo de busca, o usuário e a senha de um formulário, o identificador de um produto. A tentação é construir o SQL **concatenando** esses dados. É a origem de uma das vulnerabilidades mais graves e frequentes da história do software: a **injeção de SQL**. A solução é o **`PreparedStatement`**.

## O problema: concatenar

Um programa de acesso verifica o usuário e a senha assim:

```java
String sql = "SELECT COUNT(*) FROM usuario WHERE login = '" + login + "' AND senha = '" + senha + "'";
```

Com dados normais funciona: `login = ada`, `senha = 1234` gera

```sql
SELECT COUNT(*) FROM usuario WHERE login = 'ada' AND senha = '1234'
```

Mas o que acontece se alguém escrever como senha `' OR '1'='1`?

```sql
SELECT COUNT(*) FROM usuario WHERE login = 'ada' AND senha = '' OR '1'='1'
```

A condição `'1'='1'` é sempre verdadeira: **entra sem conhecer a senha**. O texto do usuário deixou de ser um dado e se transformou em **parte do código SQL**. Com outras entradas seria possível ler tabelas inteiras ou até apagá-las.

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:acesso")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE usuario (login VARCHAR(20), senha VARCHAR(20))");
                st.execute("INSERT INTO usuario VALUES ('ada', 'senha-secreta')");
            }
            System.out.println("Com a senha correta: " + acessoInseguro(con, "ada", "senha-secreta"));
            System.out.println("Com uma senha falsa: " + acessoInseguro(con, "ada", "1234"));
            System.out.println("Com uma injeção: " + acessoInseguro(con, "ada", "' OR '1'='1"));
        }
    }

    // NÃO FAÇA ISTO! Concatenar dados do usuário no SQL
    static boolean acessoInseguro(Connection con, String login, String senha) throws SQLException {
        String sql = "SELECT COUNT(*) FROM usuario WHERE login = '" + login + "' AND senha = '" + senha + "'";
        try (Statement st = con.createStatement(); ResultSet rs = st.executeQuery(sql)) {
            rs.next();
            return rs.getInt(1) > 0;
        }
    }
}
```

## A solução: PreparedStatement

Um **`PreparedStatement`** separa o **SQL** dos **dados**. A instrução é escrita com marcadores **`?`** no lugar de cada dado, e os valores são atribuídos depois com métodos `setXxx`:

```java
String sql = "SELECT COUNT(*) FROM usuario WHERE login = ? AND senha = ?";
try (PreparedStatement ps = con.prepareStatement(sql)) {
    ps.setString(1, login);     // primeiro ?
    ps.setString(2, senha);     // segundo ?
    try (ResultSet rs = ps.executeQuery()) {
        rs.next();
        return rs.getInt(1) > 0;
    }
}
```

O gerenciador recebe a instrução e os dados **separadamente**: o que vai em um `?` é sempre tratado como um valor, nunca como código. Com `' OR '1'='1` ele simplesmente procura um usuário cuja senha seja, literalmente, esse texto estranho, e não o encontra.

```java-run
import java.sql.*;

public class Main {
    public static void main(String[] args) throws SQLException {
        try (Connection con = DriverManager.getConnection("jdbc:h2:mem:acesso")) {
            try (Statement st = con.createStatement()) {
                st.execute("CREATE TABLE usuario (login VARCHAR(20), senha VARCHAR(20))");
                st.execute("INSERT INTO usuario VALUES ('ada', 'senha-secreta')");
            }
            System.out.println("Com a senha correta: " + acesso(con, "ada", "senha-secreta"));
            System.out.println("Com uma senha falsa: " + acesso(con, "ada", "1234"));
            System.out.println("Com uma injeção: " + acesso(con, "ada", "' OR '1'='1"));
        }
    }

    static boolean acesso(Connection con, String login, String senha) throws SQLException {
        String sql = "SELECT COUNT(*) FROM usuario WHERE login = ? AND senha = ?";
        try (PreparedStatement ps = con.prepareStatement(sql)) {
            ps.setString(1, login);
            ps.setString(2, senha);
            try (ResultSet rs = ps.executeQuery()) {
                rs.next();
                return rs.getInt(1) > 0;
            }
        }
    }
}
```

## Os métodos set

Os marcadores são numerados **a partir de 1**, na ordem em que aparecem no SQL:

| Método | Para |
| --- | --- |
| `setInt(n, valor)`, `setLong`, `setDouble` | Números |
| `setString(n, texto)` | Textos |
| `setBigDecimal(n, valor)` | Valores exatos |
| `setBoolean(n, valor)` | Booleanos |
| `setObject(n, LocalDate.of(...))` | Datas e horas |
| `setNull(n, Types.VARCHAR)` | Um valor nulo |

Um `?` substitui sempre um **valor**, nunca um nome de tabela ou coluna nem uma palavra do SQL: `ORDER BY ?` ou `FROM ?` não funcionam como você esperaria. Se você precisar escolher a coluna de ordenação conforme o que o usuário pede, compare a escolha dele com uma **lista fechada** de colunas permitidas.

Com `LIKE`, o curinga vai no valor, não no SQL:

```java
PreparedStatement ps = con.prepareStatement("SELECT nome FROM produto WHERE nome LIKE ?");
ps.setString(1, "%" + texto + "%");
```

## Mais vantagens

Além da segurança, o `PreparedStatement`:

- **Converte os tipos** corretamente: não é preciso pensar em aspas, no ponto decimal nem no formato das datas.
- É **mais eficiente** se a mesma instrução for executada muitas vezes com valores diferentes: o gerenciador a analisa uma vez.
- Deixa o código **mais legível**: o SQL é lido inteiro, sem concatenações.

```java
try (PreparedStatement ps = con.prepareStatement("SELECT nome FROM produto WHERE categoria = ?")) {
    for (String categoria : List.of("periféricos", "telas")) {
        ps.setString(1, categoria);              // mesma instrução, outro valor
        try (ResultSet rs = ps.executeQuery()) {
            while (rs.next()) System.out.println(categoria + ": " + rs.getString(1));
        }
    }
}
```

## A regra

**Nunca concatene dados em uma instrução SQL.** Nem do usuário, nem de um arquivo, nem de outra parte do programa que «já foi verificada». Sempre `PreparedStatement` com `?`. É uma das primeiras coisas que qualquer auditoria de segurança verifica, e os analisadores de código da UT4 de Ambientes a detectam.

> **Atenção:** Validar ou «limpar» a entrada (tirar aspas, por exemplo) **não** é uma proteção suficiente: sempre há formas de contorná-la. A única defesa confiável é separar o código dos dados com `PreparedStatement`.

> **Moka:** Em um `?` coloque qualquer coisa, que será sempre um dado. No texto do SQL, nunca coloque nada que venha de fora.
