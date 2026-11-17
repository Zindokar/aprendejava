Com `DataOutputStream` você pode guardar um aluno campo por campo: o nome, a idade, a nota… e lê-los depois na mesma ordem. Funciona, mas é tedioso, e se complica com objetos que contêm listas ou outros objetos. Java oferece algo mais direto: a **serialização**, que converte um objeto inteiro, com tudo o que ele contém, em uma sequência de bytes, e o reconstrói depois.

## Serializable

Para que os objetos de uma classe possam ser serializados, a classe deve implementar a interface **`Serializable`**. É uma interface *marcadora*: não tem nenhum método, só serve para dar permissão.

```java
class Aluno implements Serializable {
    private String nome;
    private int idade;
    private double nota;
    // ...
}
```

## Guardar e recuperar um objeto

Escreve-se com **`ObjectOutputStream.writeObject`** e lê-se com **`ObjectInputStream.readObject`**:

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Aluno ada = new Aluno("Ada", 19, 9.5);

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("ada.dat"))) {
            out.writeObject(ada);
        }

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("ada.dat"))) {
            Aluno recuperado = (Aluno) in.readObject();
            System.out.println(recuperado);
            System.out.println(recuperado == ada);          // é outro objeto
        }
    }
}

class Aluno implements Serializable {
    private String nome;
    private int idade;
    private double nota;

    Aluno(String nome, int idade, double nota) {
        this.nome = nome;
        this.idade = idade;
        this.nota = nota;
    }

    @Override
    public String toString() {
        return nome + ", " + idade + " anos, nota " + nota;
    }
}
```

- `readObject` devolve um `Object`: é preciso fazer um **cast** para o tipo real.
- Pode lançar **`ClassNotFoundException`** (checked) se, ao ler, a classe do objeto guardado não estiver disponível.
- O objeto recuperado é **outro objeto** com os mesmos dados, não o original.

## Objetos que contêm objetos

A serialização guarda o **grafo completo**: se o objeto tem atributos que são outros objetos, listas ou mapas, eles também são guardados, desde que sejam serializáveis. `String`, os wrappers, as coleções de `java.util` e os records com componentes serializáveis já são.

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Turma dam = new Turma("1º DAM");
        dam.adicionar(new Aluno("Ada", 9.5));
        dam.adicionar(new Aluno("Alan", 7.25));

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("turma.dat"))) {
            out.writeObject(dam);                        // guarda a turma e os seus alunos
        }

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("turma.dat"))) {
            Turma t = (Turma) in.readObject();
            System.out.println(t.getNome() + ": " + t.getAlunos());
        }
    }
}

class Turma implements Serializable {
    private String nome;
    private List<Aluno> alunos = new ArrayList<>();

    Turma(String nome) {
        this.nome = nome;
    }

    void adicionar(Aluno a) {
        alunos.add(a);
    }

    String getNome() {
        return nome;
    }

    List<Aluno> getAlunos() {
        return alunos;
    }
}

record Aluno(String nome, double nota) implements Serializable { }
```

Se algum dos objetos do grafo **não** for serializável, `writeObject` lança `NotSerializableException`.

## transient: o que não se guarda

Há atributos que não devem ser guardados: uma senha, uma conexão aberta, um dado que pode ser recalculado. Eles são marcados com **`transient`**, e ao recuperar o objeto terão o seu valor padrão (`null`, `0`, `false`):

```java-run
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Usuario u = new Usuario("ada", "segredo123");

        ByteArrayOutputStream bytes = new ByteArrayOutputStream();     // na memória, não no disco
        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {
            out.writeObject(u);
        }

        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {
            Usuario r = (Usuario) in.readObject();
            System.out.println(r.getLogin() + " / " + r.getSenha());
        }
    }
}

class Usuario implements Serializable {
    private String login;
    private transient String senha;          // não é serializada

    Usuario(String login, String senha) {
        this.login = login;
        this.senha = senha;
    }

    String getLogin() { return login; }
    String getSenha() { return senha; }
}
```

Os atributos **`static`** também não são serializados: pertencem à classe, não ao objeto.

## Vários objetos em um arquivo

Dá para escrever vários objetos seguidos e lê-los na mesma ordem. Mas o mais simples e seguro é guardar **uma coleção** com todos eles de uma vez:

```java
out.writeObject(listaDeAlunos);                                 // uma única escrita
List<Aluno> lista = (List<Aluno>) in.readObject();              // uma única leitura
```

Esse cast para `List<Aluno>` provoca um aviso do compilador (*unchecked cast*), porque ele não consegue verificar o tipo dos elementos. É normal neste caso.

## serialVersionUID

Se você guardar objetos e depois **mudar a classe** (acrescentar ou tirar um atributo), os arquivos antigos podem deixar de ser lidos com uma `InvalidClassException`. Java identifica cada versão da classe com um número, que você pode fixar para controlar a compatibilidade:

```java
class Aluno implements Serializable {
    private static final long serialVersionUID = 1L;
    // ...
}
```

Enquanto você não mudar esse número, Java tentará ler os objetos antigos: os atributos novos ficarão com o valor padrão e os que não existem mais serão ignorados.

## Limites da serialização

A serialização do Java é cômoda para guardar o estado do seu programa, mas tem inconvenientes:

- O formato é **binário e próprio do Java**: outras linguagens não o leem.
- É **frágil** diante de mudanças nas classes.
- **Nunca** se devem desserializar dados de origem desconhecida: um arquivo manipulado pode fazer o seu programa executar código malicioso. É uma das vulnerabilidades mais conhecidas do Java.

Por isso, para trocar dados entre programas preferem-se formatos de texto como **JSON** ou **XML** (UT9), e para guardar dados de forma confiável, um **banco de dados**, que você verá na próxima unidade.

> **Atenção:** É preciso colocar `Serializable` em **todas** as classes dos objetos que são guardados, não só na principal. Se um `Pedido` serializável contém um `Cliente` que não é, a escrita falha.

> **Moka:** Serializar é congelar um objeto para descongelá-lo mais tarde. Útil para salvar partidas ou preferências; para compartilhar dados com o mundo, melhor um formato que todos entendam.
