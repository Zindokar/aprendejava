import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'sobrecarga-1',
    type: 'code',
    title: 'Duas formas de calcular a área',
    prompt:
      'Defina **dois** métodos chamados `area`:\n\n- `static int area(int lado)`: área de um quadrado.\n- `static int area(int base, int altura)`: área de um retângulo.\n\nO `main` já está escrito. Saída esperada:\n\n```text\n25\n12\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(3, 4));
    }

    // Defina aqui os dois métodos area

}
`,
    hint: 'Os dois têm o mesmo nome; mude o número de parâmetros.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(3, 4));
    }

    static int area(int lado) {
        return lado * lado;
    }

    static int area(int base, int altura) {
        return base * altura;
    }
}
`,
    require: [
      { pattern: 'static\\s+int\\s+area\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Falta a versão `area(int lado)`.' },
      { pattern: 'static\\s+int\\s+area\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)', message: 'Falta a versão `area(int base, int altura)`.' },
    ],
    tests: [{ name: 'Quadrado e retângulo', expected: '25\n12\n' }],
  },
  {
    id: 'sobrecarga-2',
    type: 'code',
    title: 'Descrever qualquer coisa',
    prompt:
      'Sobrecarregue o método `descrever` com três versões que imprimam uma linha cada:\n\n- `descrever(int n)` → `Inteiro: 7`\n- `descrever(String s)` → `Texto: olá`\n- `descrever(boolean b)` → `Lógico: true`\n\nO `main` já está escrito. Saída esperada:\n\n```text\nInteiro: 7\nTexto: olá\nLógico: true\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        descrever(7);
        descrever("olá");
        descrever(true);
    }

    // Defina aqui as três versões de descrever

}
`,
    hint: 'Três métodos `static void descrever(...)`, cada um com um parâmetro de um tipo diferente.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        descrever(7);
        descrever("olá");
        descrever(true);
    }

    static void descrever(int n) {
        System.out.println("Inteiro: " + n);
    }

    static void descrever(String s) {
        System.out.println("Texto: " + s);
    }

    static void descrever(boolean b) {
        System.out.println("Lógico: " + b);
    }
}
`,
    require: [
      { pattern: 'descrever\\s*\\(\\s*int\\s+\\w+\\s*\\)', message: 'Falta a versão `descrever(int n)`.' },
      { pattern: 'descrever\\s*\\(\\s*String\\s+\\w+\\s*\\)', message: 'Falta a versão `descrever(String s)`.' },
      { pattern: 'descrever\\s*\\(\\s*boolean\\s+\\w+\\s*\\)', message: 'Falta a versão `descrever(boolean b)`.' },
    ],
    tests: [{ name: 'As três versões', expected: 'Inteiro: 7\nTexto: olá\nLógico: true\n' }],
  },
  {
    id: 'sobrecarga-3',
    type: 'code',
    title: 'Um valor padrão',
    prompt:
      'Já existe `saudar(String nome, int vezes)`. Acrescente uma versão `saudar(String nome)` que cumprimente **uma única vez** chamando a outra versão (sem repetir o laço nem o `println`).\n\nSaída esperada:\n\n```text\nOlá, Ada\nOlá, Alan\nOlá, Alan\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        saudar("Ada");
        saudar("Alan", 2);
    }

    static void saudar(String nome, int vezes) {
        for (int i = 0; i < vezes; i++) {
            System.out.println("Olá, " + nome);
        }
    }

    // Acrescente aqui a versão com um único parâmetro

}
`,
    hint: 'O corpo da nova versão é uma única linha: `saudar(nome, 1);`',
    solution: java`
public class Main {
    public static void main(String[] args) {
        saudar("Ada");
        saudar("Alan", 2);
    }

    static void saudar(String nome, int vezes) {
        for (int i = 0; i < vezes; i++) {
            System.out.println("Olá, " + nome);
        }
    }

    static void saudar(String nome) {
        saudar(nome, 1);
    }
}
`,
    require: [{ pattern: 'static\\s+void\\s+saudar\\s*\\(\\s*String\\s+\\w+\\s*\\)', message: 'Acrescente a versão `saudar(String nome)`.' }],
    forbid: [{ pattern: 'println[\\s\\S]*println', message: 'Não repita o `println`: a versão nova deve chamar a que já existe.' }],
    tests: [{ name: 'Cumprimenta uma e duas vezes', expected: 'Olá, Ada\nOlá, Alan\nOlá, Alan\n' }],
  },
  {
    id: 'sobrecarga-4',
    type: 'quiz',
    title: 'Compila?',
    prompt: 'Qual destes pares de métodos **não** pode estar na mesma classe?',
    options: [
      '`int dobro(int n)` e `double dobro(double n)`',
      '`void pintar(int largura)` e `void pintar(int largura, int altura)`',
      '`int ler()` e `double ler()`',
      '`void mostrar(String s, int n)` e `void mostrar(int n, String s)`',
    ],
    answer: 2,
    explanation: 'Dois métodos não podem diferir só no tipo de retorno: diante da chamada `ler()`, o compilador não saberia qual escolher.',
  },
  {
    id: 'sobrecarga-5',
    type: 'quiz',
    title: 'Que versão é executada',
    prompt:
      'O que `mostrar(3);` imprime?\n\n```java\nstatic void mostrar(double x) {\n    System.out.println("double");\n}\n\nstatic void mostrar(long x) {\n    System.out.println("long");\n}\n```',
    options: ['`double`', '`long`', 'Não compila: não há versão para `int`', 'As duas linhas'],
    answer: 1,
    explanation: 'Não há versão exata para `int`, então Java aplica a conversão implícita mais próxima: de `int` para `long` antes de para `double`.',
  },
];
