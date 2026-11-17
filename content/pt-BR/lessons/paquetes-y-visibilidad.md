Um programa real tem dezenas ou centenas de classes. Deixá-las todas juntas seria como guardar todos os arquivos do computador em uma única pasta. Os **pacotes** as organizam, e os **modificadores de acesso** decidem o que é visto de fora de cada pacote. Na UT4 você usou pacotes alheios com `import`; agora vai organizar os seus.

## Um arquivo por classe

Até agora, neste playground, você escreveu todas as classes em um único arquivo. Em um projeto real a regra é outra:

- Cada classe pública fica em **seu próprio arquivo**, com exatamente o nome da classe: `Aluno.java`, `Conta.java`.
- Em um arquivo só pode haver **uma** classe `public`.

Por isso as classes que você escrevia abaixo de `Main` não levavam `public`.

## Declarar um pacote

Um **pacote** agrupa classes relacionadas. Para colocar uma classe em um pacote, a **primeira linha** do arquivo é a instrução `package`:

```java
package loja.modelo;

public class Produto {
    private String nome;
    private double preco;
    // ...
}
```

O pacote corresponde a **pastas** do disco: `loja.modelo` é a pasta `loja/modelo`, e dentro dela está `Produto.java`. Um projeto típico fica assim:

```text
src/
└── loja/
    ├── Main.java                 package loja;
    ├── modelo/
    │   ├── Produto.java          package loja.modelo;
    │   └── Cliente.java          package loja.modelo;
    └── util/
        └── Formato.java          package loja.util;
```

O nome completo da classe inclui seu pacote: `loja.modelo.Produto`. Assim podem conviver duas classes com o mesmo nome em pacotes diferentes, como `java.util.Date` e `java.sql.Date`.

## Usar classes de outro pacote

As classes do **mesmo pacote** se veem entre si sem fazer nada. Para usar uma de **outro pacote** é preciso importá-la, como você fazia com `Scanner`:

```java
package loja;

import loja.modelo.Produto;
import loja.util.Formato;

public class Main {
    public static void main(String[] args) {
        Produto p = new Produto("Teclado", 30);
        System.out.println(Formato.reais(p.getPreco()));
    }
}
```

`import loja.modelo.*;` importa todas as classes desse pacote (mas não as dos seus subpacotes).

## Como são nomeados

- Em **minúsculas**, sem espaços nem hífens.
- As empresas usam seu domínio da internet ao contrário, para que seja único no mundo: `com.google.gson`, `org.junit.jupiter`, `br.com.minhaloja`.
- Os pacotes que começam com `java` e `javax` são reservados para a biblioteca de Java.

É comum separar por função: `modelo` (as classes de dados), `util` (ajudas), `visao` ou `ui` (a interface), `dados` ou `persistencia` (arquivos e bancos de dados).

## Os quatro níveis de visibilidade

Com os pacotes ganha sentido o nível de acesso obtido ao **não escrever nenhum modificador**:

| Modificador | Mesma classe | Mesmo pacote | Subclasses | Qualquer classe |
| --- | --- | --- | --- | --- |
| `private` | Sim | Não | Não | Não |
| *(nenhum)* | Sim | Sim | Não | Não |
| `protected` | Sim | Sim | Sim | Não |
| `public` | Sim | Sim | Sim | Sim |

- O nível sem modificador se chama **de pacote** (*package-private*): acessível para as classes do mesmo pacote e invisível para o resto.
- `protected` você vai ver na unidade de herança.

Isso também se aplica às **classes**: uma classe `public` pode ser usada de qualquer pacote; uma classe sem modificador, só dentro do seu.

```java
package loja.modelo;

public class Pedido {             // visível para todos
    private int id;               // só Pedido
    double desconto;              // só o pacote loja.modelo
    public double total() {       // todos
        return 0;
    }
}

class CalculadoraImpostos {       // só o pacote loja.modelo
    // ...
}
```

A partir de `loja.Main`, `pedido.total()` funciona, mas `pedido.desconto` e `new CalculadoraImpostos()` não compilam.

## Testar no playground

Aqui tudo fica em um arquivo, e todas as classes de um arquivo estão no mesmo pacote. Mesmo assim dá para ver a diferença entre `private` e os outros níveis:

```java-run
public class Main {
    public static void main(String[] args) {
        Pedido p = new Pedido();

        p.desconto = 0.1;                 // sem modificador: mesmo pacote, permitido
        System.out.println(p.total());    // public: permitido
        System.out.println(p.id);         // private: não compila
    }
}

class Pedido {
    private int id = 7;
    double desconto;

    public double total() {
        return 100 * (1 - desconto);
    }
}
```

Apague a última linha do `main` e você vai ver que o resto funciona. Se `Main` estivesse em outro pacote, `p.desconto` também não compilaria.

## Que visibilidade escolher

A regra é dar **o mínimo acesso que funcione**:

1. Comece com `private`.
2. Abra para `public` só o que faz parte do que a classe oferece aos outros.
3. Deixe sem modificador as classes e métodos auxiliares que só o próprio pacote usa.

Quanto menos se vê de fora, mais liberdade você tem para mudar o interior sem quebrar nada. É a mesma ideia do encapsulamento, aplicada agora a grupos de classes.

## Importar membros estáticos

`import static` permite usar métodos e constantes estáticos sem escrever o nome da classe:

```java-run
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

public class Main {
    public static void main(String[] args) {
        System.out.println(sqrt(16));
        System.out.println(PI);
    }
}
```

Use com moderação: se você exagerar, deixa de ficar claro de onde vem cada nome.

## Compilar e executar com pacotes

No terminal, posicionado na pasta `src`, o nome da classe principal é escrito completo, com seu pacote:

```text
javac loja/Main.java
java loja.Main
```

Na prática, quem cuida disso é o ambiente de desenvolvimento: ao criar uma classe, ele pergunta em que pacote ela vai, cria as pastas e escreve a linha `package` para você.

> **Atenção:** A linha `package` deve coincidir com a pasta em que o arquivo está. Se você mover o arquivo à mão e não mudar a linha, o programa deixa de compilar. Mova as classes pelo ambiente de desenvolvimento, que atualiza também os `import`.

> **Moka:** Um bom nome de pacote diz o que há dentro antes de abri-lo. Se você não sabe como chamar um pacote, talvez esteja misturando nele coisas que não têm a ver umas com as outras.
