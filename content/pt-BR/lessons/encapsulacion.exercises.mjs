import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'encapsulacion-1',
    type: 'code',
    title: 'Atributos a salvo',
    prompt:
      'A classe `Pessoa` tem seus atributos abertos. Torne-os **`private`** e acrescente os getters `getNome()` e `getIdade()`. Depois corrija o `main` para que use os getters.\n\n```text\nAda tem 36 anos\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Pessoa p = new Pessoa("Ada", 36);
        System.out.println(p.nome + " tem " + p.idade + " anos");
    }
}

class Pessoa {
    String nome;
    int idade;

    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }
}
`,
    hint: '`private String nome;` e `public String getNome() { return nome; }`. No `main`, `p.getNome()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Pessoa p = new Pessoa("Ada", 36);
        System.out.println(p.getNome() + " tem " + p.getIdade() + " anos");
    }
}

class Pessoa {
    private String nome;
    private int idade;

    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }

    public String getNome() {
        return nome;
    }

    public int getIdade() {
        return idade;
    }
}
`,
    require: [
      { pattern: 'private\\s+String\\s+nome', message: 'O atributo `nome` deve ser `private`.' },
      { pattern: 'private\\s+int\\s+idade', message: 'O atributo `idade` deve ser `private`.' },
      { pattern: 'String\\s+getNome\\s*\\(\\s*\\)', message: 'Acrescente o getter `getNome()`.' },
      { pattern: 'int\\s+getIdade\\s*\\(\\s*\\)', message: 'Acrescente o getter `getIdade()`.' },
    ],
    tests: [{ name: 'Usa os getters', expected: 'Ada tem 36 anos\n' }],
  },
  {
    id: 'encapsulacion-2',
    type: 'code',
    title: 'Um setter que valida',
    prompt:
      'Acrescente a `Aluno` o método `setNota(double nota)`. Ele só deve mudar a nota se o valor estiver **entre 0 e 10** (ambos incluídos); caso contrário, a nota fica como estava.\n\nO `main` lê três notas e tenta colocá-las uma depois da outra.\n\nPara a entrada `7,5 12 -3`:\n\n```text\n7,5\n7,5\n7,5\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Aluno a = new Aluno("Ada");

        for (int i = 0; i < 3; i++) {
            a.setNota(teclado.nextDouble());
            System.out.printf("%.1f%n", a.getNota());
        }
    }
}

class Aluno {
    private String nome;
    private double nota;

    public Aluno(String nome) {
        this.nome = nome;
    }

    public double getNota() {
        return nota;
    }

    // Acrescente aqui setNota

}
`,
    hint: '`if (nota >= 0 && nota <= 10) { this.nota = nota; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Aluno a = new Aluno("Ada");

        for (int i = 0; i < 3; i++) {
            a.setNota(teclado.nextDouble());
            System.out.printf("%.1f%n", a.getNota());
        }
    }
}

class Aluno {
    private String nome;
    private double nota;

    public Aluno(String nome) {
        this.nome = nome;
    }

    public double getNota() {
        return nota;
    }

    public void setNota(double nota) {
        if (nota >= 0 && nota <= 10) {
            this.nota = nota;
        }
    }
}
`,
    require: [{ pattern: 'void\\s+setNota\\s*\\(\\s*double\\s+\\w+\\s*\\)', message: 'Acrescente o método `void setNota(double nota)`.' }],
    tests: [
      { name: 'Uma válida e duas inválidas', stdin: '7,5 12 -3\n', expected: '7,5\n7,5\n7,5\n' },
      { name: 'Todas válidas', stdin: '0 10 5,5\n', expected: '0,0\n10,0\n5,5\n' },
      { name: 'Nenhuma válida', stdin: '11 -1 10,1\n', expected: '0,0\n0,0\n0,0\n' },
    ],
  },
  {
    id: 'encapsulacion-3',
    type: 'code',
    title: 'A conta que não se deixa enganar',
    prompt:
      'Escreva a classe `Conta` completa, com o atributo `saldo` **privado**:\n\n- `double getSaldo()`.\n- `void depositar(double quantia)`: só deposita se a quantia for positiva.\n- `boolean sacar(double quantia)`: se a quantia for positiva e houver saldo suficiente, subtrai-a e devolve `true`; senão, não faz nada e devolve `false`.\n\nO `main` lê uma quantia a depositar e outra a sacar.\n\nPara a entrada `100 30`:\n\n```text\ntrue\n70,00\n```\n\nPara a entrada `100 250`:\n\n```text\nfalse\n100,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Conta c = new Conta();

        c.depositar(teclado.nextDouble());
        System.out.println(c.sacar(teclado.nextDouble()));
        System.out.printf("%.2f%n", c.getSaldo());
    }
}

// Escreva aqui a classe Conta
`,
    hint: 'Em `sacar`: `if (quantia <= 0 || quantia > saldo) { return false; }` e depois `saldo -= quantia; return true;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Conta c = new Conta();

        c.depositar(teclado.nextDouble());
        System.out.println(c.sacar(teclado.nextDouble()));
        System.out.printf("%.2f%n", c.getSaldo());
    }
}

class Conta {
    private double saldo;

    public double getSaldo() {
        return saldo;
    }

    public void depositar(double quantia) {
        if (quantia > 0) {
            saldo += quantia;
        }
    }

    public boolean sacar(double quantia) {
        if (quantia <= 0 || quantia > saldo) {
            return false;
        }
        saldo -= quantia;
        return true;
    }
}
`,
    require: [
      { pattern: 'class\\s+Conta\\b', message: 'Defina a classe `Conta`.' },
      { pattern: 'private\\s+double\\s+saldo', message: 'O atributo `saldo` deve ser `private`.' },
    ],
    tests: [
      { name: 'Saque possível', stdin: '100 30\n', expected: 'true\n70,00\n' },
      { name: 'Sem saldo suficiente', stdin: '100 250\n', expected: 'false\n100,00\n' },
      { name: 'Sacar tudo', stdin: '80 80\n', expected: 'true\n0,00\n' },
      { name: 'Depósito negativo ignorado', stdin: '-50 10\n', expected: 'false\n0,00\n' },
      { name: 'Saque negativo', stdin: '50 -10\n', expected: 'false\n50,00\n' },
    ],
  },
  {
    id: 'encapsulacion-4',
    type: 'code',
    title: 'Um termostato com limites',
    prompt:
      'Escreva a classe `Termostato`, com um atributo privado `int temperatura` que começa em **20**:\n\n- `int getTemperatura()`.\n- `void subir()`: soma 1 grau, mas nunca passa de **30**.\n- `void baixar()`: subtrai 1 grau, mas nunca fica abaixo de **10**.\n\nO `main` lê uma palavra formada por letras `s` (subir) e `b` (baixar) e mostra a temperatura final.\n\nPara a entrada `sssb`:\n\n```text\n22\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String ordens = teclado.next();
        Termostato t = new Termostato();

        for (int i = 0; i < ordens.length(); i++) {
            if (ordens.charAt(i) == 's') {
                t.subir();
            } else {
                t.baixar();
            }
        }
        System.out.println(t.getTemperatura());
    }
}

// Escreva aqui a classe Termostato
`,
    hint: 'Declare `private int temperatura = 20;`. Em `subir`: `if (temperatura < 30) { temperatura++; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String ordens = teclado.next();
        Termostato t = new Termostato();

        for (int i = 0; i < ordens.length(); i++) {
            if (ordens.charAt(i) == 's') {
                t.subir();
            } else {
                t.baixar();
            }
        }
        System.out.println(t.getTemperatura());
    }
}

class Termostato {
    private int temperatura = 20;

    public int getTemperatura() {
        return temperatura;
    }

    public void subir() {
        if (temperatura < 30) {
            temperatura++;
        }
    }

    public void baixar() {
        if (temperatura > 10) {
            temperatura--;
        }
    }
}
`,
    require: [
      { pattern: 'class\\s+Termostato\\b', message: 'Defina a classe `Termostato`.' },
      { pattern: 'private\\s+int\\s+temperatura', message: 'O atributo `temperatura` deve ser `private`.' },
    ],
    tests: [
      { name: 'Sobe e desce', stdin: 'sssb\n', expected: '22\n' },
      { name: 'Limite superior', stdin: 'ssssssssssssss\n', expected: '30\n' },
      { name: 'Limite inferior', stdin: 'bbbbbbbbbbbbbbb\n', expected: '10\n' },
      { name: 'Limite e volta', stdin: 'ssssssssssssb\n', expected: '29\n' },
    ],
  },
  {
    id: 'encapsulacion-5',
    type: 'quiz',
    title: 'Até onde vai o private',
    prompt: 'Um atributo declarado `private` na classe `Conta` é acessível…',
    options: [
      'Só a partir do objeto concreto ao qual pertence',
      'De qualquer método da classe `Conta`, também sobre outros objetos `Conta`',
      'De todas as classes do mesmo arquivo',
      'De qualquer classe, mas só para lê-lo',
    ],
    answer: 1,
    explanation: '`private` limita o acesso à classe, não ao objeto: um método de `Conta` pode mexer nos atributos privados de outra `Conta`.',
  },
  {
    id: 'encapsulacion-6',
    type: 'quiz',
    title: 'Para que serve',
    prompt: 'Qual é a principal vantagem de `saldo` ser privado e só mudar com `depositar` e `sacar`?',
    options: [
      'O programa é executado mais rápido',
      'O objeto ocupa menos memória',
      'A classe garante por si mesma que o saldo é sempre válido',
      'Escreve-se menos código',
    ],
    answer: 2,
    explanation: 'Todas as modificações passam por métodos que verificam os dados, então o objeto nunca fica em um estado incoerente.',
  },
];
