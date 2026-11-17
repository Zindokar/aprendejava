import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'genericos-1',
    type: 'code',
    title: 'Uma caixa para qualquer coisa',
    prompt:
      'Escreva a classe genérica `Caixa<T>` com:\n\n- Um atributo privado do tipo `T`.\n- `void guardar(T coisa)`.\n- `T tirar()`: devolve o que há e deixa a caixa vazia (em `null`).\n- `boolean estaVazia()`.\n\n```text\ntrue\nfalse\nlivro\ntrue\n42\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Caixa<String> c = new Caixa<>();
        System.out.println(c.estaVazia());
        c.guardar("livro");
        System.out.println(c.estaVazia());
        System.out.println(c.tirar());
        System.out.println(c.estaVazia());

        Caixa<Integer> n = new Caixa<>();
        n.guardar(41);
        System.out.println(n.tirar() + 1);
    }
}

// Escreva aqui a classe Caixa<T>
`,
    hint: 'Em `tirar`: guarde o conteúdo em uma variável local `T coisa = conteudo;`, faça `conteudo = null;` e devolva `coisa`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Caixa<String> c = new Caixa<>();
        System.out.println(c.estaVazia());
        c.guardar("livro");
        System.out.println(c.estaVazia());
        System.out.println(c.tirar());
        System.out.println(c.estaVazia());

        Caixa<Integer> n = new Caixa<>();
        n.guardar(41);
        System.out.println(n.tirar() + 1);
    }
}

class Caixa<T> {
    private T conteudo;

    void guardar(T coisa) {
        conteudo = coisa;
    }

    T tirar() {
        T coisa = conteudo;
        conteudo = null;
        return coisa;
    }

    boolean estaVazia() {
        return conteudo == null;
    }
}
`,
    require: [{ pattern: 'class\\s+Caixa\\s*<\\s*T\\s*>', message: 'Declare a classe genérica `Caixa<T>`.' }],
    tests: [{ name: 'Funciona com textos e números', expected: 'true\nfalse\nlivro\ntrue\n42\n' }],
  },
  {
    id: 'genericos-2',
    type: 'code',
    title: 'Contar ocorrências do que for',
    prompt:
      'Escreva o método genérico estático `<T> int contar(T[] dados, T procurado)`, que devolve quantas vezes `procurado` aparece no array. Compare com `equals`.\n\nO `main` o usa com textos e com números. Lê uma frase e uma palavra a procurar.\n\nPara a entrada:\n\n```text\no cachorro e o gato e o papagaio\no\n```\n\nA saída é:\n\n```text\n3\n2\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");
        String procurada = teclado.nextLine();

        System.out.println(contar(palavras, procurada));

        Integer[] numeros = { 1, 5, 2, 5, 3 };
        System.out.println(contar(numeros, 5));
    }

    // Escreva aqui o método contar

}
`,
    hint: '`static <T> int contar(T[] dados, T procurado) { int n = 0; for (T d : dados) { if (d.equals(procurado)) n++; } return n; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] palavras = teclado.nextLine().split(" ");
        String procurada = teclado.nextLine();

        System.out.println(contar(palavras, procurada));

        Integer[] numeros = { 1, 5, 2, 5, 3 };
        System.out.println(contar(numeros, 5));
    }

    static <T> int contar(T[] dados, T procurado) {
        int n = 0;
        for (T d : dados) {
            if (d.equals(procurado)) {
                n++;
            }
        }
        return n;
    }
}
`,
    require: [{ pattern: 'static\\s+<\\s*T\\s*>\\s+int\\s+contar\\s*\\(', message: 'Declare o método genérico `static <T> int contar(...)`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'o cachorro e o gato e o papagaio\no\n', expected: '3\n2\n' },
      { name: 'Não aparece', stdin: 'um dois tres\nquatro\n', expected: '0\n2\n' },
    ],
  },
  {
    id: 'genericos-3',
    type: 'code',
    title: 'O maior de uma lista',
    prompt:
      'Escreva o método genérico estático `<T extends Comparable<T>> T maximo(List<T> lista)`, que devolve o maior elemento da lista usando `compareTo`. A lista não estará vazia.\n\nO `main` lê números e palavras.\n\nPara a entrada:\n\n```text\n3 17 -2 9\npera maçã uva kiwi\n```\n\nA saída é:\n\n```text\n17\nuva\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> numeros = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            numeros.add(Integer.parseInt(s));
        }
        List<String> palavras = List.of(teclado.nextLine().split(" "));

        System.out.println(maximo(numeros));
        System.out.println(maximo(palavras));
    }

    // Escreva aqui o método maximo

}
`,
    hint: 'Comece com `T maior = lista.get(0);` e percorra a lista: se `x.compareTo(maior) > 0`, `maior = x`.',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<Integer> numeros = new ArrayList<>();
        for (String s : teclado.nextLine().split(" ")) {
            numeros.add(Integer.parseInt(s));
        }
        List<String> palavras = List.of(teclado.nextLine().split(" "));

        System.out.println(maximo(numeros));
        System.out.println(maximo(palavras));
    }

    static <T extends Comparable<T>> T maximo(List<T> lista) {
        T maior = lista.get(0);
        for (T x : lista) {
            if (x.compareTo(maior) > 0) {
                maior = x;
            }
        }
        return maior;
    }
}
`,
    require: [{ pattern: '<\\s*T\\s+extends\\s+Comparable\\s*<\\s*T\\s*>\\s*>', message: 'Limite o tipo: `<T extends Comparable<T>>`.' }],
    tests: [
      { name: 'Exemplo', stdin: '3 17 -2 9\npera maçã uva kiwi\n', expected: '17\nuva\n' },
      { name: 'Um elemento', stdin: '-5\nsozinho\n', expected: '-5\nsozinho\n' },
      { name: 'Maiúsculas vêm antes', stdin: '1 1\nzeta Alfa\n', expected: '1\nzeta\n' },
    ],
  },
  {
    id: 'genericos-4',
    type: 'code',
    title: 'Um par de valores',
    prompt:
      'Escreva a classe genérica `Par<A, B>`, imutável, com um construtor, os getters `getPrimeiro()` e `getSegundo()` e um `toString()` no formato `primeiro = segundo`. Depois complete o método `inverter`, que recebe um `Par<A, B>` e devolve um `Par<B, A>` com os valores trocados.\n\n```text\nAda = 36\n36 = Ada\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Par<String, Integer> p = new Par<>("Ada", 36);
        Par<Integer, String> q = inverter(p);

        System.out.println(p);
        System.out.println(q);
    }

    static <A, B> Par<B, A> inverter(Par<A, B> par) {
        // Complete
        return null;
    }
}

// Escreva aqui a classe Par<A, B>
`,
    hint: '`return new Par<>(par.getSegundo(), par.getPrimeiro());`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Par<String, Integer> p = new Par<>("Ada", 36);
        Par<Integer, String> q = inverter(p);

        System.out.println(p);
        System.out.println(q);
    }

    static <A, B> Par<B, A> inverter(Par<A, B> par) {
        return new Par<>(par.getSegundo(), par.getPrimeiro());
    }
}

class Par<A, B> {
    private final A primeiro;
    private final B segundo;

    Par(A primeiro, B segundo) {
        this.primeiro = primeiro;
        this.segundo = segundo;
    }

    A getPrimeiro() {
        return primeiro;
    }

    B getSegundo() {
        return segundo;
    }

    @Override
    public String toString() {
        return primeiro + " = " + segundo;
    }
}
`,
    require: [{ pattern: 'class\\s+Par\\s*<\\s*A\\s*,\\s*B\\s*>', message: 'Declare a classe genérica `Par<A, B>`.' }],
    tests: [{ name: 'Par e invertido', expected: 'Ada = 36\n36 = Ada\n' }],
  },
  {
    id: 'genericos-5',
    type: 'quiz',
    title: 'A vantagem',
    prompt: 'Qual é a principal vantagem de usar `ArrayList<String>` em vez de um `ArrayList` sem tipo?',
    options: [
      'A lista ocupa menos memória',
      'O compilador impede colocar algo que não seja uma `String` e não são necessários casts ao tirar',
      'A lista se ordena sozinha',
      'Permite guardar tipos primitivos',
    ],
    answer: 1,
    explanation: 'Os erros de tipo são detectados ao compilar em vez de virarem `ClassCastException` ao executar.',
  },
  {
    id: 'genericos-6',
    type: 'quiz',
    title: 'Tipos limitados',
    prompt: 'Dado `static <T extends Number> double dobro(T x) { return x.doubleValue() * 2; }`, que chamada **não** compila?',
    options: ['`dobro(5)`', '`dobro(2.5)`', '`dobro("3")`', '`dobro(7L)`'],
    answer: 2,
    explanation: '`T` deve ser `Number` ou uma subclasse. `Integer`, `Double` e `Long` são; `String` não.',
  },
];
