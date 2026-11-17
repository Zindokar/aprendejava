import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'composicion-1',
    type: 'code',
    title: 'Um livro tem um autor',
    prompt:
      'A classe `Autor` já está escrita. Complete a classe `Livro`: ela deve ter um atributo privado do tipo `Autor`, guardá-lo no construtor e oferecer o getter `getAutor()`.\n\n```text\nMomo\nMichael Ende\nAlemanha\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Autor ende = new Autor("Michael Ende", "Alemanha");
        Livro livro = new Livro("Momo", ende);

        System.out.println(livro.getTitulo());
        System.out.println(livro.getAutor().getNome());
        System.out.println(livro.getAutor().getPais());
    }
}

class Autor {
    private String nome;
    private String pais;

    public Autor(String nome, String pais) {
        this.nome = nome;
        this.pais = pais;
    }

    public String getNome() {
        return nome;
    }

    public String getPais() {
        return pais;
    }
}

class Livro {
    private String titulo;

    public Livro(String titulo) {
        this.titulo = titulo;
    }

    public String getTitulo() {
        return titulo;
    }
}
`,
    hint: 'Acrescente `private Autor autor;`, um segundo parâmetro `Autor autor` no construtor e `public Autor getAutor() { return autor; }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Autor ende = new Autor("Michael Ende", "Alemanha");
        Livro livro = new Livro("Momo", ende);

        System.out.println(livro.getTitulo());
        System.out.println(livro.getAutor().getNome());
        System.out.println(livro.getAutor().getPais());
    }
}

class Autor {
    private String nome;
    private String pais;

    public Autor(String nome, String pais) {
        this.nome = nome;
        this.pais = pais;
    }

    public String getNome() {
        return nome;
    }

    public String getPais() {
        return pais;
    }
}

class Livro {
    private String titulo;
    private Autor autor;

    public Livro(String titulo, Autor autor) {
        this.titulo = titulo;
        this.autor = autor;
    }

    public String getTitulo() {
        return titulo;
    }

    public Autor getAutor() {
        return autor;
    }
}
`,
    require: [{ pattern: 'private\\s+Autor\\s+\\w+', message: 'Acrescente a `Livro` um atributo privado do tipo `Autor`.' }],
    tests: [{ name: 'O livro conhece seu autor', expected: 'Momo\nMichael Ende\nAlemanha\n' }],
  },
  {
    id: 'composicion-2',
    type: 'code',
    title: 'Um segmento entre dois pontos',
    prompt:
      'Escreva a classe `Segmento`, formada por dois objetos `Ponto` (`inicio` e `fim`), com:\n\n- Um construtor `Segmento(Ponto inicio, Ponto fim)`.\n- Um método `double comprimento()`: a distância entre os dois pontos, √((x₂−x₁)² + (y₂−y₁)²).\n- Um `toString()` que devolva os dois pontos separados por ` -> `.\n\nO `main` lê as quatro coordenadas.\n\nPara a entrada `0 0 3 4`:\n\n```text\n(0, 0) -> (3, 4)\n5,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Ponto a = new Ponto(teclado.nextInt(), teclado.nextInt());
        Ponto b = new Ponto(teclado.nextInt(), teclado.nextInt());
        Segmento s = new Segmento(a, b);

        System.out.println(s);
        System.out.printf("%.2f%n", s.comprimento());
    }
}

class Ponto {
    private int x;
    private int y;

    public Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

// Escreva aqui a classe Segmento
`,
    hint: 'Em `comprimento`: `int dx = fim.getX() - inicio.getX();` (o mesmo com `dy`) e `return Math.sqrt(dx * dx + dy * dy);`. Em `toString`: `return inicio + " -> " + fim;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Ponto a = new Ponto(teclado.nextInt(), teclado.nextInt());
        Ponto b = new Ponto(teclado.nextInt(), teclado.nextInt());
        Segmento s = new Segmento(a, b);

        System.out.println(s);
        System.out.printf("%.2f%n", s.comprimento());
    }
}

class Ponto {
    private int x;
    private int y;

    public Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    public int getX() {
        return x;
    }

    public int getY() {
        return y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

class Segmento {
    private Ponto inicio;
    private Ponto fim;

    public Segmento(Ponto inicio, Ponto fim) {
        this.inicio = inicio;
        this.fim = fim;
    }

    public double comprimento() {
        int dx = fim.getX() - inicio.getX();
        int dy = fim.getY() - inicio.getY();
        return Math.sqrt(dx * dx + dy * dy);
    }

    @Override
    public String toString() {
        return inicio + " -> " + fim;
    }
}
`,
    require: [{ pattern: 'class\\s+Segmento\\b', message: 'Defina a classe `Segmento`.' }],
    tests: [
      { name: 'Triângulo 3-4-5', stdin: '0 0 3 4\n', expected: '(0, 0) -> (3, 4)\n5,00\n' },
      { name: 'Horizontal', stdin: '2 1 9 1\n', expected: '(2, 1) -> (9, 1)\n7,00\n' },
      { name: 'Com negativos', stdin: '-1 -1 1 1\n', expected: '(-1, -1) -> (1, 1)\n2,83\n' },
      { name: 'Mesmo ponto', stdin: '5 5 5 5\n', expected: '(5, 5) -> (5, 5)\n0,00\n' },
    ],
  },
  {
    id: 'composicion-3',
    type: 'code',
    title: 'O carrinho de compras',
    prompt:
      'Complete a classe `Carrinho`, que guarda produtos em um array:\n\n- `boolean adicionar(Produto p)`: guarda-o na primeira posição livre e devolve `true`; se o carrinho estiver cheio, devolve `false`.\n- `double total()`: a soma dos preços dos produtos adicionados.\n\nO `main` lê quantos produtos há e, de cada um, seu nome e seu preço. O carrinho tem capacidade para **3**.\n\nPara a entrada `2 Pao 1,5 Queijo 4`:\n\n```text\ntrue\ntrue\nTotal: 5,50\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Carrinho carrinho = new Carrinho(3);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            Produto p = new Produto(teclado.next(), teclado.nextDouble());
            System.out.println(carrinho.adicionar(p));
        }
        System.out.printf("Total: %.2f%n", carrinho.total());
    }
}

class Produto {
    private String nome;
    private double preco;

    public Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    public double getPreco() {
        return preco;
    }
}

class Carrinho {
    private Produto[] produtos;
    private int quantos;

    public Carrinho(int capacidade) {
        produtos = new Produto[capacidade];
    }

    public boolean adicionar(Produto p) {
        // Complete
        return false;
    }

    public double total() {
        // Complete
        return 0;
    }
}
`,
    hint: 'Em `adicionar`: se `quantos == produtos.length`, devolva `false`; senão, `produtos[quantos] = p; quantos++;`. Em `total`, percorra só até `quantos`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Carrinho carrinho = new Carrinho(3);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            Produto p = new Produto(teclado.next(), teclado.nextDouble());
            System.out.println(carrinho.adicionar(p));
        }
        System.out.printf("Total: %.2f%n", carrinho.total());
    }
}

class Produto {
    private String nome;
    private double preco;

    public Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    public double getPreco() {
        return preco;
    }
}

class Carrinho {
    private Produto[] produtos;
    private int quantos;

    public Carrinho(int capacidade) {
        produtos = new Produto[capacidade];
    }

    public boolean adicionar(Produto p) {
        if (quantos == produtos.length) {
            return false;
        }
        produtos[quantos] = p;
        quantos++;
        return true;
    }

    public double total() {
        double soma = 0;
        for (int i = 0; i < quantos; i++) {
            soma += produtos[i].getPreco();
        }
        return soma;
    }
}
`,
    tests: [
      { name: 'Dois produtos', stdin: '2 Pao 1,5 Queijo 4\n', expected: 'true\ntrue\nTotal: 5,50\n' },
      { name: 'Carrinho cheio', stdin: '4 A 1 B 2 C 3 D 10\n', expected: 'true\ntrue\ntrue\nfalse\nTotal: 6,00\n' },
      { name: 'Carrinho vazio', stdin: '0\n', expected: 'Total: 0,00\n' },
      { name: 'Exatamente a capacidade', stdin: '3 A 0,25 B 0,25 C 0,5\n', expected: 'true\ntrue\ntrue\nTotal: 1,00\n' },
    ],
  },
  {
    id: 'composicion-4',
    type: 'code',
    title: 'A melhor nota da turma',
    prompt:
      'Acrescente à classe `Turma` o método `Aluno melhor()`, que devolve o aluno com a **nota mais alta** (em caso de empate, o primeiro que foi adicionado). A turma tem pelo menos um aluno.\n\nO `main` lê quantos alunos há e, de cada um, seu nome e sua nota.\n\nPara a entrada `3 Ada 8,5 Alan 9,25 Grace 7`:\n\n```text\nAlan: 9,25\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Turma turma = new Turma(n);

        for (int i = 0; i < n; i++) {
            turma.adicionar(new Aluno(teclado.next(), teclado.nextDouble()));
        }

        Aluno m = turma.melhor();
        System.out.printf("%s: %.2f%n", m.getNome(), m.getNota());
    }
}

class Aluno {
    private String nome;
    private double nota;

    public Aluno(String nome, double nota) {
        this.nome = nome;
        this.nota = nota;
    }

    public String getNome() {
        return nome;
    }

    public double getNota() {
        return nota;
    }
}

class Turma {
    private Aluno[] alunos;
    private int quantos;

    public Turma(int capacidade) {
        alunos = new Aluno[capacidade];
    }

    public void adicionar(Aluno a) {
        alunos[quantos] = a;
        quantos++;
    }

    // Acrescente aqui o método melhor

}
`,
    hint: 'Comece com `Aluno melhor = alunos[0];` e percorra o resto: se `alunos[i].getNota() > melhor.getNota()`, esse passa a ser o melhor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Turma turma = new Turma(n);

        for (int i = 0; i < n; i++) {
            turma.adicionar(new Aluno(teclado.next(), teclado.nextDouble()));
        }

        Aluno m = turma.melhor();
        System.out.printf("%s: %.2f%n", m.getNome(), m.getNota());
    }
}

class Aluno {
    private String nome;
    private double nota;

    public Aluno(String nome, double nota) {
        this.nome = nome;
        this.nota = nota;
    }

    public String getNome() {
        return nome;
    }

    public double getNota() {
        return nota;
    }
}

class Turma {
    private Aluno[] alunos;
    private int quantos;

    public Turma(int capacidade) {
        alunos = new Aluno[capacidade];
    }

    public void adicionar(Aluno a) {
        alunos[quantos] = a;
        quantos++;
    }

    public Aluno melhor() {
        Aluno melhor = alunos[0];
        for (int i = 1; i < quantos; i++) {
            if (alunos[i].getNota() > melhor.getNota()) {
                melhor = alunos[i];
            }
        }
        return melhor;
    }
}
`,
    require: [{ pattern: 'Aluno\\s+melhor\\s*\\(\\s*\\)', message: 'Defina o método `Aluno melhor()`.' }],
    tests: [
      { name: 'O melhor está no meio', stdin: '3 Ada 8,5 Alan 9,25 Grace 7\n', expected: 'Alan: 9,25\n' },
      { name: 'Um único aluno', stdin: '1 Linus 6\n', expected: 'Linus: 6,00\n' },
      { name: 'Empate: ganha o primeiro', stdin: '3 Ada 9 Alan 9 Grace 5\n', expected: 'Ada: 9,00\n' },
      { name: 'O melhor é o último', stdin: '4 A 1 B 2 C 3 D 10\n', expected: 'D: 10,00\n' },
    ],
  },
  {
    id: 'composicion-5',
    type: 'quiz',
    title: 'Composição ou agregação',
    prompt: 'Uma classe `Fatura` faz `this.linhas = new LinhaFatura[20];` e cria ela mesma cada `LinhaFatura` dentro dos seus métodos. As linhas não fazem sentido fora da sua fatura. Que relação é essa?',
    options: ['Agregação', 'Composição', 'Herança', 'Nenhuma: são classes independentes'],
    answer: 1,
    explanation: 'O todo cria suas partes e elas não existem por conta própria: é composição.',
  },
  {
    id: 'composicion-6',
    type: 'quiz',
    title: 'Referências compartilhadas',
    prompt: 'O que este código imprime? (`Ponto` tem `getX()` e `setX(int)`, e `Circulo` guarda o ponto recebido sem copiá-lo.)\n\n```java\nPonto centro = new Ponto(0, 0);\nCirculo a = new Circulo(centro, 5);\nCirculo b = new Circulo(centro, 9);\na.getCentro().setX(7);\nSystem.out.println(b.getCentro().getX());\n```',
    options: ['`0`', '`7`', '`9`', 'Lança uma exceção'],
    answer: 1,
    explanation: 'Os dois círculos guardam uma referência ao mesmo `Ponto`: ao movê-lo por meio de `a`, ele também muda para `b`.',
  },
];
