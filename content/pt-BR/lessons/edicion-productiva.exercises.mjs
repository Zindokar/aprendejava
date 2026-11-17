import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'edicion-1',
    type: 'code',
    title: 'O que a IDE geraria',
    prompt:
      'Escreva à mão o que a IDE geraria para a classe `Livro`, com os atributos `isbn` e `titulo`:\n\n- Um construtor com os dois atributos.\n- Os getters `getIsbn()` e `getTitulo()`.\n- `toString()` com o formato que o IntelliJ usa: `Livro{isbn=\'...\', titulo=\'...\'}`.\n- `equals` e `hashCode` que usem **só o ISBN** (dois livros com o mesmo ISBN são o mesmo livro).\n\nO `main` lê dois livros (ISBN e título de uma palavra).\n\nPara a entrada `978-85 Duna 978-85 Dune`:\n\n```text\nLivro{isbn=\'978-85\', titulo=\'Duna\'}\ntrue\ntrue\n```',
    starter: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Livro a = new Livro(teclado.next(), teclado.next());
        Livro b = new Livro(teclado.next(), teclado.next());

        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Livro {
    private String isbn;
    private String titulo;

    // Escreva aqui o que a IDE geraria

}
`,
    hint: '`toString`: `return "Livro{isbn=\'" + isbn + "\', titulo=\'" + titulo + "\'}";`. No `equals`, compare só `isbn`; no `hashCode`, `Objects.hash(isbn)`.',
    solution: java`
import java.util.Objects;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Livro a = new Livro(teclado.next(), teclado.next());
        Livro b = new Livro(teclado.next(), teclado.next());

        System.out.println(a);
        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Livro {
    private String isbn;
    private String titulo;

    public Livro(String isbn, String titulo) {
        this.isbn = isbn;
        this.titulo = titulo;
    }

    public String getIsbn() {
        return isbn;
    }

    public String getTitulo() {
        return titulo;
    }

    @Override
    public String toString() {
        return "Livro{isbn='" + isbn + "', titulo='" + titulo + "'}";
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Livro livro = (Livro) o;
        return Objects.equals(isbn, livro.isbn);
    }

    @Override
    public int hashCode() {
        return Objects.hash(isbn);
    }
}
`,
    require: [
      { pattern: 'String\\s+getIsbn\\s*\\(', message: 'Acrescente o getter `getIsbn()`.' },
      { pattern: 'String\\s+getTitulo\\s*\\(', message: 'Acrescente o getter `getTitulo()`.' },
    ],
    tests: [
      { name: 'Mesmo ISBN', stdin: '978-85 Duna 978-85 Dune\n', expected: "Livro{isbn='978-85', titulo='Duna'}\ntrue\ntrue\n" },
      { name: 'ISBN diferente', stdin: '111 Momo 222 Momo\n', expected: "Livro{isbn='111', titulo='Momo'}\nfalse\nfalse\n" },
    ],
  },
  {
    id: 'edicion-2',
    type: 'code',
    title: 'Convenções de nomes',
    prompt:
      'Escreva um programa que diga que tipo de elemento um identificador sugere segundo as **convenções do Java**:\n\n- Tudo em maiúsculas, dígitos e sublinhados, com pelo menos uma letra (`MAX_VALOR`) → `constante`.\n- Começa com maiúscula e não tem sublinhados (`ContaBancaria`) → `classe`.\n- Começa com minúscula e não tem sublinhados (`calcularMedia`) → `variável ou método`.\n- Qualquer outro caso → `não segue as convenções`.\n\nUse expressões regulares (`matches`).\n\nPara a entrada `4 MAX_VALOR ContaBancaria calcularMedia minha_variavel`:\n\n```text\nMAX_VALOR: constante\nContaBancaria: classe\ncalcularMedia: variável ou método\nminha_variavel: não segue as convenções\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            String id = teclado.next();

        }
    }
}
`,
    hint: 'Constante: `id.matches("[A-Z0-9_]*[A-Z][A-Z0-9_]*")`. Classe: `id.matches("[A-Z][A-Za-z0-9]*")`. Variável: `id.matches("[a-z][A-Za-z0-9]*")`. Verifique primeiro a constante: `MAX` também se encaixa como classe.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            String id = teclado.next();
            String tipo;
            if (id.matches("[A-Z0-9_]*[A-Z][A-Z0-9_]*") && !Character.isDigit(id.charAt(0))) {
                tipo = "constante";
            } else if (id.matches("[A-Z][A-Za-z0-9]*")) {
                tipo = "classe";
            } else if (id.matches("[a-z][A-Za-z0-9]*")) {
                tipo = "variável ou método";
            } else {
                tipo = "não segue as convenções";
            }
            System.out.println(id + ": " + tipo);
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*matches\\s*\\(', message: 'Use expressões regulares com `matches`.' }],
    tests: [
      { name: 'Exemplo', stdin: '4 MAX_VALOR ContaBancaria calcularMedia minha_variavel\n', expected: 'MAX_VALOR: constante\nContaBancaria: classe\ncalcularMedia: variável ou método\nminha_variavel: não segue as convenções\n' },
      { name: 'Casos-limite', stdin: '4 PI X total2 Minha_Classe\n', expected: 'PI: constante\nX: constante\ntotal2: variável ou método\nMinha_Classe: não segue as convenções\n' },
    ],
  },
  {
    id: 'edicion-3',
    type: 'quiz',
    title: 'Templates',
    prompt: 'No IntelliJ IDEA, o que o template `sout` gera?',
    options: ['`String out;`', '`System.out.println();`', '`public static void main(String[] args)`', 'Um laço for'],
    answer: 1,
    explanation: 'É um dos templates mais usados; `psvm` gera o `main` e `fori`, um laço.',
  },
  {
    id: 'edicion-4',
    type: 'quiz',
    title: 'Navegar',
    prompt: 'Você quer ver todos os lugares do projeto onde o método `calcularNota` é chamado. Que função da IDE você usa?',
    options: ['Ir para a declaração', 'Encontrar usos', 'Reformatar o código', 'Gerar código'],
    answer: 1,
    explanation: '«Encontrar usos» (*Find usages*) lista todas as chamadas, entendendo o código, não só o texto.',
  },
  {
    id: 'edicion-5',
    type: 'quiz',
    title: 'Formatação comum',
    prompt: 'Por que convém que toda a equipe use a mesma configuração de formatação do código?',
    options: [
      'Porque o programa é executado mais rápido',
      'Para que as diferenças no Git mostrem só mudanças reais, e não espaços ou indentações',
      'Porque senão não compila',
      'Para ocupar menos espaço em disco',
    ],
    answer: 1,
    explanation: 'Uma formatação comum deixa o código uniforme e as revisões de mudanças muito mais claras.',
  },
  {
    id: 'edicion-6',
    type: 'quiz',
    title: 'Código gerado',
    prompt: 'A IDE gerou o `equals` usando todos os atributos de `Pessoa`, inclusive o endereço. O que você deve fazer?',
    options: [
      'Nada: o código gerado sempre está correto',
      'Revisá-lo e decidir quais atributos realmente identificam uma pessoa (por exemplo, só o CPF)',
      'Apagá-lo: o `equals` não é necessário',
      'Transformar todos os atributos em `static`',
    ],
    answer: 1,
    explanation: 'A IDE escreve o código, mas a decisão de projeto é sua.',
  },
];
