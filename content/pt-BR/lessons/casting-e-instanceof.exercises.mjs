import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'casting-1',
    type: 'code',
    title: 'Recuperar o cachorro',
    prompt:
      'O `main` não compila: `a` é do tipo `Animal` e os animais não têm `buscarBola()`. Faça um **downcasting** para `Cachorro` para poder chamar o método.\n\n```text\nToma a bola\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Animal a = new Cachorro();
        a.buscarBola();
    }
}

class Animal { }

class Cachorro extends Animal {
    void buscarBola() {
        System.out.println("Toma a bola");
    }
}
`,
    hint: '`Cachorro c = (Cachorro) a;` e depois `c.buscarBola();`, ou em uma linha: `((Cachorro) a).buscarBola();`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Animal a = new Cachorro();
        Cachorro c = (Cachorro) a;
        c.buscarBola();
    }
}

class Animal { }

class Cachorro extends Animal {
    void buscarBola() {
        System.out.println("Toma a bola");
    }
}
`,
    require: [{ pattern: '\\(\\s*Cachorro\\s*\\)', message: 'Converta `a` para `Cachorro` com um cast: `(Cachorro) a`.' }],
    tests: [{ name: 'O cachorro busca a bola', expected: 'Toma a bola\n' }],
  },
  {
    id: 'casting-2',
    type: 'code',
    title: 'Contar por tipos',
    prompt:
      'O `main` cria um array de veículos. Use `instanceof` para contar quantos são `Carro` e quantos `Moto`.\n\nO `main` lê uma palavra formada por letras `c` (carro) e `m` (moto).\n\nPara a entrada `cmcc`:\n\n```text\nCarros: 3\nMotos: 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String letras = teclado.next();
        Veiculo[] garagem = new Veiculo[letras.length()];
        for (int i = 0; i < letras.length(); i++) {
            garagem[i] = letras.charAt(i) == 'c' ? new Carro() : new Moto();
        }

        int carros = 0;
        int motos = 0;
        // Conte com instanceof

        System.out.println("Carros: " + carros);
        System.out.println("Motos: " + motos);
    }
}

class Veiculo { }

class Carro extends Veiculo { }

class Moto extends Veiculo { }
`,
    hint: '`for (Veiculo v : garagem) { if (v instanceof Carro) { carros++; } else if (v instanceof Moto) { motos++; } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String letras = teclado.next();
        Veiculo[] garagem = new Veiculo[letras.length()];
        for (int i = 0; i < letras.length(); i++) {
            garagem[i] = letras.charAt(i) == 'c' ? new Carro() : new Moto();
        }

        int carros = 0;
        int motos = 0;
        for (Veiculo v : garagem) {
            if (v instanceof Carro) {
                carros++;
            } else if (v instanceof Moto) {
                motos++;
            }
        }

        System.out.println("Carros: " + carros);
        System.out.println("Motos: " + motos);
    }
}

class Veiculo { }

class Carro extends Veiculo { }

class Moto extends Veiculo { }
`,
    require: [{ pattern: 'instanceof', message: 'Use `instanceof` para distinguir os tipos.' }],
    tests: [
      { name: 'Mistura', stdin: 'cmcc\n', expected: 'Carros: 3\nMotos: 1\n' },
      { name: 'Só motos', stdin: 'mmmmm\n', expected: 'Carros: 0\nMotos: 5\n' },
      { name: 'Um de cada', stdin: 'mc\n', expected: 'Carros: 1\nMotos: 1\n' },
    ],
  },
  {
    id: 'casting-3',
    type: 'code',
    title: 'Só os que podem',
    prompt:
      'Alguns funcionários são `Chefe`, e só os chefes têm o método `int getEquipe()` (quantas pessoas eles dirigem). Escreva o método estático `int totalDirigidos(Funcionario[] equipe)`, que some a equipe de todos os chefes. Use `instanceof` com *pattern matching*.\n\nO `main` lê os funcionários: `F` (funcionário normal) ou `C` seguido do tamanho da sua equipe.\n\nPara a entrada `4 F C 5 F C 3`:\n\n```text\n8\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Funcionario[] equipe = new Funcionario[n];
        for (int i = 0; i < n; i++) {
            if (teclado.next().equals("C")) {
                equipe[i] = new Chefe(teclado.nextInt());
            } else {
                equipe[i] = new Funcionario();
            }
        }
        System.out.println(totalDirigidos(equipe));
    }

    // Escreva aqui totalDirigidos

}

class Funcionario { }

class Chefe extends Funcionario {
    private int equipe;

    Chefe(int equipe) {
        this.equipe = equipe;
    }

    int getEquipe() {
        return equipe;
    }
}
`,
    hint: '`if (f instanceof Chefe c) { total += c.getEquipe(); }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Funcionario[] equipe = new Funcionario[n];
        for (int i = 0; i < n; i++) {
            if (teclado.next().equals("C")) {
                equipe[i] = new Chefe(teclado.nextInt());
            } else {
                equipe[i] = new Funcionario();
            }
        }
        System.out.println(totalDirigidos(equipe));
    }

    static int totalDirigidos(Funcionario[] equipe) {
        int total = 0;
        for (Funcionario f : equipe) {
            if (f instanceof Chefe c) {
                total += c.getEquipe();
            }
        }
        return total;
    }
}

class Funcionario { }

class Chefe extends Funcionario {
    private int equipe;

    Chefe(int equipe) {
        this.equipe = equipe;
    }

    int getEquipe() {
        return equipe;
    }
}
`,
    require: [
      { pattern: 'int\\s+totalDirigidos\\s*\\(\\s*Funcionario\\s*\\[\\s*\\]\\s*\\w+\\s*\\)', message: 'Defina `static int totalDirigidos(Funcionario[] equipe)`.' },
      { pattern: 'instanceof\\s+Chefe\\s+\\w+', message: 'Use `instanceof Chefe c` (pattern matching).' },
    ],
    tests: [
      { name: 'Dois chefes', stdin: '4 F C 5 F C 3\n', expected: '8\n' },
      { name: 'Sem chefes', stdin: '3 F F F\n', expected: '0\n' },
      { name: 'Só um chefe', stdin: '1 C 12\n', expected: '12\n' },
    ],
  },
  {
    id: 'casting-4',
    type: 'quiz',
    title: 'Um cast que falha',
    prompt: '`Cachorro` e `Gato` herdam de `Animal`. O que acontece com este código?\n\n```java\nAnimal a = new Gato();\nCachorro c = (Cachorro) a;\n```',
    options: ['Não compila', 'Compila, mas lança `ClassCastException` ao executar', 'Converte o gato em cachorro', '`c` vale `null`'],
    answer: 1,
    explanation: 'O compilador não sabe o que há dentro de `a` e aceita o cast; ao executar, o objeto acaba sendo um `Gato`.',
  },
  {
    id: 'casting-5',
    type: 'quiz',
    title: 'instanceof e a herança',
    prompt: 'Com `Animal a = new Cachorro();` (e `Cachorro extends Animal`), quanto vale `a instanceof Animal`?',
    options: ['`true`', '`false`', 'Não compila', 'Depende de `Animal` ser abstrata'],
    answer: 0,
    explanation: '`instanceof` é `true` para o tipo exato e para todas as suas superclasses e interfaces: um cachorro é um animal.',
  },
  {
    id: 'casting-6',
    type: 'quiz',
    title: 'instanceof com null',
    prompt: 'Se `Animal a = null;`, o que acontece ao avaliar `a instanceof Cachorro`?',
    options: ['Lança `NullPointerException`', 'Devolve `true`', 'Devolve `false`', 'Não compila'],
    answer: 2,
    explanation: '`null` não é uma instância de nada: `instanceof` devolve `false` sem lançar nenhuma exceção.',
  },
];
