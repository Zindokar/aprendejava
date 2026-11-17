import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'serial-1',
    type: 'code',
    title: 'Permissão para guardar',
    prompt:
      'O programa tenta guardar um `Produto` em um arquivo e falha com `NotSerializableException`. Conserte a classe para que ela possa ser serializada. O resto já funciona.\n\nPara a entrada `teclado 30`:\n\n```text\nRecuperado: teclado (R$ 30,00)\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Produto p = new Produto(teclado.next(), teclado.nextDouble());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("produto.dat"))) {
            out.writeObject(p);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("produto.dat"))) {
            System.out.println("Recuperado: " + in.readObject());
        }
    }
}

class Produto {
    private String nome;
    private double preco;

    Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    @Override
    public String toString() {
        return String.format("%s (R$ %.2f)", nome, preco);
    }
}
`,
    hint: '`class Produto implements Serializable`.',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Produto p = new Produto(teclado.next(), teclado.nextDouble());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("produto.dat"))) {
            out.writeObject(p);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("produto.dat"))) {
            System.out.println("Recuperado: " + in.readObject());
        }
    }
}

class Produto implements Serializable {
    private String nome;
    private double preco;

    Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    @Override
    public String toString() {
        return String.format("%s (R$ %.2f)", nome, preco);
    }
}
`,
    require: [{ pattern: 'class\\s+Produto\\s+implements\\s+Serializable', message: '`Produto` deve implementar `Serializable`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'teclado 30\n', expected: 'Recuperado: teclado (R$ 30,00)\n' },
      { name: 'Outro', stdin: 'cabo 4,5\n', expected: 'Recuperado: cabo (R$ 4,50)\n' },
    ],
  },
  {
    id: 'serial-2',
    type: 'code',
    title: 'Guardar a agenda inteira',
    prompt:
      'Complete os métodos `salvar` e `carregar`: o primeiro escreve a lista de contatos completa no arquivo com **um único** `writeObject`; o segundo a lê com `readObject` e a devolve. `Contato` é um record serializável.\n\nPara a entrada `Ada 11911112222 Alan 11933334444`:\n\n```text\n2 contatos recuperados\nAda: 11911112222\nAlan: 11933334444\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        List<Contato> agenda = new ArrayList<>();
        while (teclado.hasNext()) {
            agenda.add(new Contato(teclado.next(), teclado.next()));
        }

        salvar(agenda, "agenda.dat");
        List<Contato> recuperada = carregar("agenda.dat");

        System.out.println(recuperada.size() + " contatos recuperados");
        for (Contato c : recuperada) {
            System.out.println(c.nome() + ": " + c.telefone());
        }
    }

    static void salvar(List<Contato> agenda, String arquivo) throws IOException {
        // Complete
    }

    @SuppressWarnings("unchecked")
    static List<Contato> carregar(String arquivo) throws IOException, ClassNotFoundException {
        // Complete
        return new ArrayList<>();
    }
}

record Contato(String nome, String telefone) implements Serializable { }
`,
    hint: 'Em `salvar`: `try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(arquivo))) { out.writeObject(agenda); }`. Em `carregar`: `return (List<Contato>) in.readObject();`.',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        List<Contato> agenda = new ArrayList<>();
        while (teclado.hasNext()) {
            agenda.add(new Contato(teclado.next(), teclado.next()));
        }

        salvar(agenda, "agenda.dat");
        List<Contato> recuperada = carregar("agenda.dat");

        System.out.println(recuperada.size() + " contatos recuperados");
        for (Contato c : recuperada) {
            System.out.println(c.nome() + ": " + c.telefone());
        }
    }

    static void salvar(List<Contato> agenda, String arquivo) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(arquivo))) {
            out.writeObject(agenda);
        }
    }

    @SuppressWarnings("unchecked")
    static List<Contato> carregar(String arquivo) throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(arquivo))) {
            return (List<Contato>) in.readObject();
        }
    }
}

record Contato(String nome, String telefone) implements Serializable { }
`,
    require: [
      { pattern: '\\.\\s*writeObject\\s*\\(', message: 'Guarde a lista com `writeObject`.' },
      { pattern: '\\.\\s*readObject\\s*\\(', message: 'Recupere-a com `readObject`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: 'Ada 11911112222 Alan 11933334444\n', expected: '2 contatos recuperados\nAda: 11911112222\nAlan: 11933334444\n' },
      { name: 'Vazia', stdin: '\n', expected: '0 contatos recuperados\n' },
    ],
  },
  {
    id: 'serial-3',
    type: 'code',
    title: 'O que não se guarda',
    prompt:
      'A classe `Sessao` guarda o usuário, a hora de início e um **token** temporário que nunca deve ser guardado em disco. Marque-o para que não seja serializado. O programa guarda uma sessão, a recupera e mostra os seus dados.\n\nPara a entrada `ada 9 abc123`:\n\n```text\nada desde as 9, token: null\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Sessao s = new Sessao(teclado.next(), teclado.nextInt(), teclado.next());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("sessao.dat"))) {
            out.writeObject(s);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("sessao.dat"))) {
            System.out.println(in.readObject());
        }
    }
}

class Sessao implements Serializable {
    private String usuario;
    private int hora;
    private String token;

    Sessao(String usuario, int hora, String token) {
        this.usuario = usuario;
        this.hora = hora;
        this.token = token;
    }

    @Override
    public String toString() {
        return usuario + " desde as " + hora + ", token: " + token;
    }
}
`,
    hint: '`private transient String token;`',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner teclado = new Scanner(System.in);
        Sessao s = new Sessao(teclado.next(), teclado.nextInt(), teclado.next());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("sessao.dat"))) {
            out.writeObject(s);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("sessao.dat"))) {
            System.out.println(in.readObject());
        }
    }
}

class Sessao implements Serializable {
    private String usuario;
    private int hora;
    private transient String token;

    Sessao(String usuario, int hora, String token) {
        this.usuario = usuario;
        this.hora = hora;
        this.token = token;
    }

    @Override
    public String toString() {
        return usuario + " desde as " + hora + ", token: " + token;
    }
}
`,
    require: [{ pattern: 'transient\\s+String\\s+token', message: 'Marque `token` como `transient`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'ada 9 abc123\n', expected: 'ada desde as 9, token: null\n' },
      { name: 'Outra', stdin: 'alan 17 zz\n', expected: 'alan desde as 17, token: null\n' },
    ],
  },
  {
    id: 'serial-4',
    type: 'quiz',
    title: 'O que é preciso implementar',
    prompt: 'Que métodos a interface `Serializable` obriga a implementar?',
    options: ['`writeObject` e `readObject`', '`serialize()`', 'Nenhum: é uma interface marcadora', '`toString`'],
    answer: 2,
    explanation: '`Serializable` não tem métodos: só indica que os objetos da classe podem ser serializados.',
  },
  {
    id: 'serial-5',
    type: 'quiz',
    title: 'Um objeto dentro de outro',
    prompt: '`Pedido` implementa `Serializable` e tem um atributo `Cliente`, que **não** o implementa. O que acontece ao fazer `writeObject(pedido)`?',
    options: [
      'O pedido é guardado sem o cliente',
      'É lançada `NotSerializableException`',
      'Tudo é guardado: basta o objeto principal ser serializável',
      'Não compila',
    ],
    answer: 1,
    explanation: 'O grafo completo é serializado, e todos os seus objetos devem ser serializáveis (exceto os atributos `transient`).',
  },
  {
    id: 'serial-6',
    type: 'quiz',
    title: 'Um risco de segurança',
    prompt: 'Por que não se devem desserializar com `readObject` arquivos que vêm de fontes desconhecidas?',
    options: [
      'Porque são mais lentos',
      'Porque um arquivo manipulado pode provocar a execução de código malicioso',
      'Porque ocupam memória demais',
      'Porque Java não permite',
    ],
    answer: 1,
    explanation: 'A desserialização insegura é uma vulnerabilidade clássica. Para trocar dados preferem-se formatos como JSON ou XML.',
  },
];
