import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ordenar-1',
    type: 'code',
    title: 'A ordem natural de um produto',
    prompt:
      'Faça `Produto` implementar **`Comparable<Produto>`** de modo que sua ordem natural seja por **preço, do menor para o maior**. O `main` já ordena a lista com `Collections.sort`.\n\nPara a entrada `3 teclado 30 cabo 4,5 monitor 150`:\n\n```text\ncabo 4,50\nteclado 30,00\nmonitor 150,00\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Produto> produtos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            produtos.add(new Produto(teclado.next(), teclado.nextDouble()));
        }

        Collections.sort(produtos);
        for (Produto p : produtos) {
            System.out.println(p);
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
        return String.format("%s %.2f", nome, preco);
    }
}
`,
    hint: '`class Produto implements Comparable<Produto>` e `public int compareTo(Produto outro) { return Double.compare(preco, outro.preco); }`',
    solution: java`
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Produto> produtos = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            produtos.add(new Produto(teclado.next(), teclado.nextDouble()));
        }

        Collections.sort(produtos);
        for (Produto p : produtos) {
            System.out.println(p);
        }
    }
}

class Produto implements Comparable<Produto> {
    private String nome;
    private double preco;

    Produto(String nome, double preco) {
        this.nome = nome;
        this.preco = preco;
    }

    @Override
    public int compareTo(Produto outro) {
        return Double.compare(preco, outro.preco);
    }

    @Override
    public String toString() {
        return String.format("%s %.2f", nome, preco);
    }
}
`,
    require: [
      { pattern: 'implements\\s+Comparable\\s*<\\s*Produto\\s*>', message: '`Produto` deve implementar `Comparable<Produto>`.' },
      { pattern: 'int\\s+compareTo\\s*\\(\\s*Produto\\s+\\w+\\s*\\)', message: 'Implemente `compareTo(Produto outro)`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: '3 teclado 30 cabo 4,5 monitor 150\n', expected: 'cabo 4,50\nteclado 30,00\nmonitor 150,00\n' },
      { name: 'Já ordenados', stdin: '2 a 1 b 2\n', expected: 'a 1,00\nb 2,00\n' },
      { name: 'Decimais próximos', stdin: '3 x 0,3 y 0,1 z 0,2\n', expected: 'y 0,10\nz 0,20\nx 0,30\n' },
    ],
  },
  {
    id: 'ordenar-2',
    type: 'code',
    title: 'O ranking',
    prompt:
      'Ordene a lista de jogadores com um **`Comparator`** (uma lambda ou `Comparator.comparing...`) por **pontos, do maior para o menor**; em caso de empate, por **nome** em ordem alfabética. Mostre a posição, o nome e os pontos.\n\nPara a entrada `4 Ada 120 Alan 95 Grace 120 Linus 200`:\n\n```text\n1. Linus 200\n2. Ada 120\n3. Grace 120\n4. Alan 95\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Jogador> jogadores = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            jogadores.add(new Jogador(teclado.next(), teclado.nextInt()));
        }

        // Ordene a lista

        for (int i = 0; i < jogadores.size(); i++) {
            Jogador j = jogadores.get(i);
            System.out.println((i + 1) + ". " + j.getNome() + " " + j.getPontos());
        }
    }
}

class Jogador {
    private String nome;
    private int pontos;

    Jogador(String nome, int pontos) {
        this.nome = nome;
        this.pontos = pontos;
    }

    String getNome() { return nome; }
    int getPontos() { return pontos; }
}
`,
    hint: '`jogadores.sort(Comparator.comparingInt(Jogador::getPontos).reversed().thenComparing(Jogador::getNome));`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        List<Jogador> jogadores = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            jogadores.add(new Jogador(teclado.next(), teclado.nextInt()));
        }

        jogadores.sort(Comparator.comparingInt(Jogador::getPontos).reversed()
                .thenComparing(Jogador::getNome));

        for (int i = 0; i < jogadores.size(); i++) {
            Jogador j = jogadores.get(i);
            System.out.println((i + 1) + ". " + j.getNome() + " " + j.getPontos());
        }
    }
}

class Jogador {
    private String nome;
    private int pontos;

    Jogador(String nome, int pontos) {
        this.nome = nome;
        this.pontos = pontos;
    }

    String getNome() { return nome; }
    int getPontos() { return pontos; }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '4 Ada 120 Alan 95 Grace 120 Linus 200\n', expected: '1. Linus 200\n2. Ada 120\n3. Grace 120\n4. Alan 95\n' },
      { name: 'Todos empatados', stdin: '3 Zoe 10 Ana 10 Mia 10\n', expected: '1. Ana 10\n2. Mia 10\n3. Zoe 10\n' },
      { name: 'Um', stdin: '1 Solo 0\n', expected: '1. Solo 0\n' },
    ],
  },
  {
    id: 'ordenar-3',
    type: 'code',
    title: 'Palavras por comprimento',
    prompt:
      'Leia uma frase e ordene suas palavras por **comprimento, da mais curta para a mais longa**; com o mesmo comprimento, em ordem **alfabética**. Mostre a lista.\n\nPara a entrada `java é uma linguagem de programação muito usada`:\n\n```text\n[é, de, uma, java, muito, usada, linguagem, programação]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palavras = new ArrayList<>(List.of(teclado.nextLine().split(" ")));

        // Ordene

        System.out.println(palavras);
    }
}
`,
    hint: '`palavras.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palavras = new ArrayList<>(List.of(teclado.nextLine().split(" ")));

        palavras.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));

        System.out.println(palavras);
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'java é uma linguagem de programação muito usada\n', expected: '[é, de, uma, java, muito, usada, linguagem, programação]\n' },
      { name: 'Mesmo comprimento', stdin: 'sol mar ola\n', expected: '[mar, ola, sol]\n' },
    ],
  },
  {
    id: 'ordenar-4',
    type: 'code',
    title: 'Um TreeSet de objetos próprios',
    prompt:
      'O `main` guarda datas em um `TreeSet`, que precisa saber compará-las. Faça o **record** `Data` implementar `Comparable<Data>`: primeiro por ano, depois por mês e depois por dia. As datas repetidas só devem aparecer uma vez.\n\nPara a entrada `4 15/3/2025 1/12/2024 15/3/2025 2/3/2025`:\n\n```text\n1/12/2024\n2/3/2025\n15/3/2025\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        TreeSet<Data> datas = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            String[] p = teclado.next().split("/");
            datas.add(new Data(Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2])));
        }
        for (Data d : datas) {
            System.out.println(d.dia() + "/" + d.mes() + "/" + d.ano());
        }
    }
}

record Data(int dia, int mes, int ano) {
}
`,
    hint: 'Em `compareTo`: se os anos forem diferentes, `return Integer.compare(ano, outra.ano);`; senão, compare meses; se também forem iguais, dias.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        TreeSet<Data> datas = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            String[] p = teclado.next().split("/");
            datas.add(new Data(Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2])));
        }
        for (Data d : datas) {
            System.out.println(d.dia() + "/" + d.mes() + "/" + d.ano());
        }
    }
}

record Data(int dia, int mes, int ano) implements Comparable<Data> {
    @Override
    public int compareTo(Data outra) {
        if (ano != outra.ano) {
            return Integer.compare(ano, outra.ano);
        }
        if (mes != outra.mes) {
            return Integer.compare(mes, outra.mes);
        }
        return Integer.compare(dia, outra.dia);
    }
}
`,
    require: [{ pattern: 'implements\\s+Comparable\\s*<\\s*Data\\s*>', message: '`Data` deve implementar `Comparable<Data>`.' }],
    tests: [
      { name: 'Exemplo', stdin: '4 15/3/2025 1/12/2024 15/3/2025 2/3/2025\n', expected: '1/12/2024\n2/3/2025\n15/3/2025\n' },
      { name: 'Mesmo ano e mês', stdin: '3 30/1/2020 1/1/2020 15/1/2020\n', expected: '1/1/2020\n15/1/2020\n30/1/2020\n' },
    ],
  },
  {
    id: 'ordenar-5',
    type: 'quiz',
    title: 'O resultado de compareTo',
    prompt: 'Se `a.compareTo(b)` devolve um número **negativo**, o que isso significa?',
    options: ['Que `a` vem antes de `b`', 'Que `a` vem depois de `b`', 'Que são iguais', 'Que houve um erro'],
    answer: 0,
    explanation: 'Negativo: `a` antes; zero: equivalentes; positivo: `a` depois.',
  },
  {
    id: 'ordenar-6',
    type: 'quiz',
    title: 'Comparable ou Comparator',
    prompt: 'Você precisa ordenar uma lista de objetos `String` pelo seu comprimento. O que você faz?',
    options: [
      'Modificar a classe `String` para que implemente outro `compareTo`',
      'Usar um `Comparator`, por exemplo `Comparator.comparingInt(String::length)`',
      'Não é possível: as `String` só se ordenam alfabeticamente',
      'Convertê-las para `int` antes de ordenar',
    ],
    answer: 1,
    explanation: 'A ordem natural de `String` é alfabética e a classe não é sua. Para qualquer outra ordem usa-se um `Comparator`.',
  },
];
