import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'throw-1',
    type: 'code',
    title: 'Uma idade impossível',
    prompt:
      'Faça o construtor de `Pessoa` lançar uma `IllegalArgumentException` com a mensagem `Idade inválida: ` seguida da idade quando ela for **negativa ou maior que 150**. O `main` já captura a exceção.\n\nPara a entrada `Ada 200`:\n\n```text\nErro: Idade inválida: 200\n```\n\nPara a entrada `Ada 36`:\n\n```text\nAda, 36 anos\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        try {
            Pessoa p = new Pessoa(teclado.next(), teclado.nextInt());
            System.out.println(p);
        } catch (IllegalArgumentException e) {
            System.out.println("Erro: " + e.getMessage());
        }
    }
}

class Pessoa {
    private String nome;
    private int idade;

    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    @Override
    public String toString() {
        return nome + ", " + idade + " anos";
    }
}
`,
    hint: '`if (idade < 0 || idade > 150) { throw new IllegalArgumentException("Idade inválida: " + idade); }` no começo do construtor.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        try {
            Pessoa p = new Pessoa(teclado.next(), teclado.nextInt());
            System.out.println(p);
        } catch (IllegalArgumentException e) {
            System.out.println("Erro: " + e.getMessage());
        }
    }
}

class Pessoa {
    private String nome;
    private int idade;

    public Pessoa(String nome, int idade) {
        if (idade < 0 || idade > 150) {
            throw new IllegalArgumentException("Idade inválida: " + idade);
        }
        this.nome = nome;
        this.idade = idade;
    }

    @Override
    public String toString() {
        return nome + ", " + idade + " anos";
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException\\s*\\(', message: 'Lance uma `IllegalArgumentException` com `throw new`.' }],
    tests: [
      { name: 'Velha demais', stdin: 'Ada 200\n', expected: 'Erro: Idade inválida: 200\n' },
      { name: 'Correta', stdin: 'Ada 36\n', expected: 'Ada, 36 anos\n' },
      { name: 'Negativa', stdin: 'Bob -1\n', expected: 'Erro: Idade inválida: -1\n' },
      { name: 'Limites válidos', stdin: 'Eva 150\n', expected: 'Eva, 150 anos\n' },
    ],
  },
  {
    id: 'throw-2',
    type: 'code',
    title: 'O depósito que não fica negativo',
    prompt:
      'Complete o método `retirar(int unidades)` de `Deposito`:\n\n- Se `unidades` for 0 ou negativo, lance `IllegalArgumentException` com a mensagem `Quantidade inválida`.\n- Se não houver estoque suficiente, lance `IllegalStateException` com a mensagem `Estoque insuficiente`.\n- Caso contrário, subtraia as unidades.\n\nO `main` começa com 10 unidades, lê várias quantidades a retirar e informa cada tentativa.\n\nPara a entrada `3 4 0 20`:\n\n```text\nRestam 6\nQuantidade inválida\nEstoque insuficiente\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Deposito d = new Deposito(10);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                d.retirar(teclado.nextInt());
                System.out.println("Restam " + d.getEstoque());
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class Deposito {
    private int estoque;

    public Deposito(int estoque) {
        this.estoque = estoque;
    }

    public int getEstoque() {
        return estoque;
    }

    public void retirar(int unidades) {
        // Complete
    }
}
`,
    hint: 'Primeiro as duas verificações com `throw new ...`, e no final `estoque -= unidades;`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Deposito d = new Deposito(10);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                d.retirar(teclado.nextInt());
                System.out.println("Restam " + d.getEstoque());
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class Deposito {
    private int estoque;

    public Deposito(int estoque) {
        this.estoque = estoque;
    }

    public int getEstoque() {
        return estoque;
    }

    public void retirar(int unidades) {
        if (unidades <= 0) {
            throw new IllegalArgumentException("Quantidade inválida");
        }
        if (unidades > estoque) {
            throw new IllegalStateException("Estoque insuficiente");
        }
        estoque -= unidades;
    }
}
`,
    require: [
      { pattern: 'throw\\s+new\\s+IllegalArgumentException', message: 'Lance `IllegalArgumentException` para as quantidades inválidas.' },
      { pattern: 'throw\\s+new\\s+IllegalStateException', message: 'Lance `IllegalStateException` quando não houver estoque.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: '3 4 0 20\n', expected: 'Restam 6\nQuantidade inválida\nEstoque insuficiente\n' },
      { name: 'Esvaziar exatamente', stdin: '2 10 1\n', expected: 'Restam 0\nEstoque insuficiente\n' },
      { name: 'Negativa', stdin: '2 -3 2\n', expected: 'Quantidade inválida\nRestam 8\n' },
    ],
  },
  {
    id: 'throw-3',
    type: 'code',
    title: 'Declarar com throws',
    prompt:
      'O método `pausar` chama `Thread.sleep`, que lança a exceção checked `InterruptedException`. **Não a capture dentro de `pausar`**: declare-a com `throws` e capture-a no `main`, onde, se ela ocorresse, seria impresso `Interrompido`.\n\n```text\nUm\nDois\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Um");
        pausar();
        System.out.println("Dois");
    }

    static void pausar() {
        Thread.sleep(100);
    }
}
`,
    hint: 'Cabeçalho: `static void pausar() throws InterruptedException`. No `main`, envolva as chamadas com `try { ... } catch (InterruptedException e) { ... }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        try {
            System.out.println("Um");
            pausar();
            System.out.println("Dois");
        } catch (InterruptedException e) {
            System.out.println("Interrompido");
        }
    }

    static void pausar() throws InterruptedException {
        Thread.sleep(100);
    }
}
`,
    require: [{ pattern: 'pausar\\s*\\(\\s*\\)\\s*throws\\s+InterruptedException', message: 'Declare `throws InterruptedException` no cabeçalho de `pausar`.' }],
    tests: [{ name: 'Compila e funciona', expected: 'Um\nDois\n' }],
  },
  {
    id: 'throw-4',
    type: 'code',
    title: 'Converter notas',
    prompt:
      'Escreva o método estático `String conceito(double nota)`, que devolve `Reprovado` (menos de 5), `Aprovado` (de 5 a menos de 7), `Muito bom` (de 7 a menos de 9) ou `Excelente` (9 ou mais). Se a nota não estiver entre 0 e 10, ele deve lançar `IllegalArgumentException` com a mensagem `Nota fora do intervalo`.\n\nO `main` lê várias notas.\n\nPara a entrada `3 4,5 11 9`:\n\n```text\nReprovado\nNota fora do intervalo\nExcelente\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            try {
                System.out.println(conceito(teclado.nextDouble()));
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }

    // Escreva aqui conceito

}
`,
    hint: 'Comece com `if (nota < 0 || nota > 10) { throw new IllegalArgumentException("Nota fora do intervalo"); }` e depois a cadeia de `if`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            try {
                System.out.println(conceito(teclado.nextDouble()));
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }

    static String conceito(double nota) {
        if (nota < 0 || nota > 10) {
            throw new IllegalArgumentException("Nota fora do intervalo");
        }
        if (nota < 5) {
            return "Reprovado";
        } else if (nota < 7) {
            return "Aprovado";
        } else if (nota < 9) {
            return "Muito bom";
        }
        return "Excelente";
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+IllegalArgumentException', message: 'Lance `IllegalArgumentException` se a nota estiver fora do intervalo.' }],
    tests: [
      { name: 'Exemplo', stdin: '3 4,5 11 9\n', expected: 'Reprovado\nNota fora do intervalo\nExcelente\n' },
      { name: 'Limites', stdin: '4 5 7 10 0\n', expected: 'Aprovado\nMuito bom\nExcelente\nReprovado\n' },
      { name: 'Negativa', stdin: '2 -0,5 6,99\n', expected: 'Nota fora do intervalo\nAprovado\n' },
    ],
  },
  {
    id: 'throw-5',
    type: 'quiz',
    title: 'throw e throws',
    prompt: 'Qual destas linhas está correta?',
    options: [
      '`throws new IllegalArgumentException("x");`',
      '`void ler() throw IOException { }`',
      '`throw new IllegalArgumentException("x");`',
      '`throw IllegalArgumentException;`',
    ],
    answer: 2,
    explanation: '`throw` (sem s) é a instrução que lança um objeto criado com `new`. `throws` vai no cabeçalho do método.',
  },
  {
    id: 'throw-6',
    type: 'quiz',
    title: 'Um construtor que lança',
    prompt: 'Se o construtor de `Data` lançar uma exceção em `Data d = new Data(31, 13);`, o que acontece com `d`?',
    options: [
      '`d` aponta para uma data com os atributos em 0',
      'O objeto não chega a ser criado e a atribuição a `d` não acontece',
      '`d` aponta para uma data com dia 31 e mês 13',
      'A data é criada e a exceção é só um aviso',
    ],
    answer: 1,
    explanation: 'Se o construtor não terminar, não há objeto: é a forma de garantir que nunca existam objetos inválidos.',
  },
];
