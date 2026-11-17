import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tostring-1',
    type: 'code',
    title: 'Um livro que sabe se apresentar',
    prompt:
      'Acrescente a `Livro` o método `toString()` para que devolva o título, um espaço e o número de páginas entre parênteses seguido de `p.`\n\n```text\nDuna (612 p.)\nTenho: Momo (304 p.)\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Livro a = new Livro("Duna", 612);
        Livro b = new Livro("Momo", 304);

        System.out.println(a);
        System.out.println("Tenho: " + b);
    }
}

class Livro {
    private String titulo;
    private int paginas;

    public Livro(String titulo, int paginas) {
        this.titulo = titulo;
        this.paginas = paginas;
    }

    // Acrescente aqui toString

}
`,
    hint: '`@Override public String toString() { return titulo + " (" + paginas + " p.)"; }`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Livro a = new Livro("Duna", 612);
        Livro b = new Livro("Momo", 304);

        System.out.println(a);
        System.out.println("Tenho: " + b);
    }
}

class Livro {
    private String titulo;
    private int paginas;

    public Livro(String titulo, int paginas) {
        this.titulo = titulo;
        this.paginas = paginas;
    }

    @Override
    public String toString() {
        return titulo + " (" + paginas + " p.)";
    }
}
`,
    require: [{ pattern: 'public\\s+String\\s+toString\\s*\\(\\s*\\)', message: 'Defina `public String toString()`.' }],
    tests: [{ name: 'É impresso com toString', expected: 'Duna (612 p.)\nTenho: Momo (304 p.)\n' }],
  },
  {
    id: 'tostring-2',
    type: 'code',
    title: 'A hora no seu formato',
    prompt:
      'Escreva na classe `Hora` um `toString()` que devolva a hora no formato `HH:MM`, sempre com **dois algarismos** em cada parte. Use `String.format`.\n\nO `main` lê as horas e os minutos.\n\nPara a entrada `9 5`:\n\n```text\nSão 09:05\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Hora h = new Hora(teclado.nextInt(), teclado.nextInt());

        System.out.println("São " + h);
    }
}

class Hora {
    private int horas;
    private int minutos;

    public Hora(int horas, int minutos) {
        this.horas = horas;
        this.minutos = minutos;
    }

    // Acrescente aqui toString

}
`,
    hint: '`return String.format("%02d:%02d", horas, minutos);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Hora h = new Hora(teclado.nextInt(), teclado.nextInt());

        System.out.println("São " + h);
    }
}

class Hora {
    private int horas;
    private int minutos;

    public Hora(int horas, int minutos) {
        this.horas = horas;
        this.minutos = minutos;
    }

    @Override
    public String toString() {
        return String.format("%02d:%02d", horas, minutos);
    }
}
`,
    require: [{ pattern: 'public\\s+String\\s+toString\\s*\\(\\s*\\)', message: 'Defina `public String toString()`.' }],
    tests: [
      { name: 'Com zeros à esquerda', stdin: '9 5\n', expected: 'São 09:05\n' },
      { name: 'Dois algarismos', stdin: '23 59\n', expected: 'São 23:59\n' },
      { name: 'Meia-noite', stdin: '0 0\n', expected: 'São 00:00\n' },
    ],
  },
  {
    id: 'tostring-3',
    type: 'code',
    title: 'Duas datas iguais',
    prompt:
      'Redefina `equals` na classe `Data`: duas datas são iguais se coincidem seu dia, seu mês e seu ano.\n\nO `main` lê duas datas (dia, mês e ano de cada uma).\n\nPara a entrada `1 5 2025 1 5 2025`:\n\n```text\ntrue\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Data a = new Data(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        Data b = new Data(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());

        System.out.println(a.equals(b));
    }
}

class Data {
    private int dia;
    private int mes;
    private int ano;

    public Data(int dia, int mes, int ano) {
        this.dia = dia;
        this.mes = mes;
        this.ano = ano;
    }

    // Acrescente aqui equals

}
`,
    hint: 'Siga os quatro passos: mesmo objeto, `null` ou outra classe, cast `(Data) outro` e comparar `dia`, `mes` e `ano`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Data a = new Data(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());
        Data b = new Data(teclado.nextInt(), teclado.nextInt(), teclado.nextInt());

        System.out.println(a.equals(b));
    }
}

class Data {
    private int dia;
    private int mes;
    private int ano;

    public Data(int dia, int mes, int ano) {
        this.dia = dia;
        this.mes = mes;
        this.ano = ano;
    }

    @Override
    public boolean equals(Object outro) {
        if (this == outro) {
            return true;
        }
        if (outro == null || getClass() != outro.getClass()) {
            return false;
        }
        Data d = (Data) outro;
        return dia == d.dia && mes == d.mes && ano == d.ano;
    }
}
`,
    require: [{ pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Defina `public boolean equals(Object outro)`: o parâmetro deve ser `Object`.' }],
    tests: [
      { name: 'Iguais', stdin: '1 5 2025 1 5 2025\n', expected: 'true\n' },
      { name: 'Dia diferente', stdin: '1 5 2025 2 5 2025\n', expected: 'false\n' },
      { name: 'Mês diferente', stdin: '1 5 2025 1 6 2025\n', expected: 'false\n' },
      { name: 'Ano diferente', stdin: '1 5 2025 1 5 2024\n', expected: 'false\n' },
    ],
  },
  {
    id: 'tostring-4',
    type: 'code',
    title: 'A mesma pessoa',
    prompt:
      'Na classe `Pessoa`, redefina `equals` e `hashCode` de modo que duas pessoas sejam iguais quando tiverem **o mesmo CPF**, mesmo que o nome seja diferente. Use `Objects.hash` para o `hashCode`.\n\nO `main` lê o CPF e o nome de duas pessoas.\n\nPara a entrada `111A Ada 111A Augusta`:\n\n```text\ntrue\ntrue\n```',
    starter: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Pessoa a = new Pessoa(teclado.next(), teclado.next());
        Pessoa b = new Pessoa(teclado.next(), teclado.next());

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Pessoa {
    private String cpf;
    private String nome;

    public Pessoa(String cpf, String nome) {
        this.cpf = cpf;
        this.nome = nome;
    }

    // Acrescente aqui equals e hashCode

}
`,
    hint: 'Em `equals`, depois do cast: `return cpf.equals(p.cpf);`. Em `hashCode`: `return Objects.hash(cpf);`',
    solution: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Pessoa a = new Pessoa(teclado.next(), teclado.next());
        Pessoa b = new Pessoa(teclado.next(), teclado.next());

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Pessoa {
    private String cpf;
    private String nome;

    public Pessoa(String cpf, String nome) {
        this.cpf = cpf;
        this.nome = nome;
    }

    @Override
    public boolean equals(Object outro) {
        if (this == outro) {
            return true;
        }
        if (outro == null || getClass() != outro.getClass()) {
            return false;
        }
        Pessoa p = (Pessoa) outro;
        return cpf.equals(p.cpf);
    }

    @Override
    public int hashCode() {
        return Objects.hash(cpf);
    }
}
`,
    require: [
      { pattern: 'boolean\\s+equals\\s*\\(\\s*Object\\s+\\w+\\s*\\)', message: 'Defina `public boolean equals(Object outro)`.' },
      { pattern: 'int\\s+hashCode\\s*\\(\\s*\\)', message: 'Defina `public int hashCode()`.' },
    ],
    tests: [
      { name: 'Mesmo CPF, nome diferente', stdin: '111A Ada 111A Augusta\n', expected: 'true\ntrue\n' },
      { name: 'CPF diferente, mesmo nome', stdin: '111A Ada 222B Ada\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'tostring-5',
    type: 'quiz',
    title: '== e equals',
    prompt: 'A classe `Moeda` **não** redefine `equals`. O que este código imprime?\n\n```java\nMoeda a = new Moeda(2);\nMoeda b = new Moeda(2);\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));\n```',
    options: ['`true` e `true`', '`false` e `true`', '`false` e `false`', 'Não compila: `Moeda` não tem `equals`'],
    answer: 2,
    explanation: 'Sem redefini-lo, `equals` faz o mesmo que `==`: compara referências, e são dois objetos diferentes.',
  },
  {
    id: 'tostring-6',
    type: 'quiz',
    title: 'Para que serve @Override',
    prompt: 'O que se ganha escrevendo `@Override` em cima de `toString()`?',
    options: [
      'Faz o método ser executado mais rápido',
      'É obrigatório: sem ele, o método não substitui o herdado',
      'O compilador verifica que realmente se está redefinindo um método herdado, e avisa se não for o caso',
      'Converte o método em `static`',
    ],
    answer: 2,
    explanation: 'É uma rede de segurança: se você escrever `tostring()` ou `equals(Ponto p)`, com `@Override` o erro aparece ao compilar.',
  },
];
