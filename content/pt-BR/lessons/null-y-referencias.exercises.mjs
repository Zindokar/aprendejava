import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'referencias-1',
    type: 'code',
    title: 'Uma cópia de verdade',
    prompt:
      'O programa quer conservar o texto original e trabalhar com uma cópia, mas como `copia = original` só copia a referência, os dois são modificados. Corrija-o para que `copia` seja um **objeto diferente** com o mesmo conteúdo inicial.\n\n```text\nOriginal: plano\nCópia: plano B\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder original = new StringBuilder("plano");
        StringBuilder copia = original;

        copia.append(" B");

        System.out.println("Original: " + original);
        System.out.println("Cópia: " + copia);
    }
}
`,
    hint: 'Crie outro objeto a partir do primeiro: `new StringBuilder(original)`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        StringBuilder original = new StringBuilder("plano");
        StringBuilder copia = new StringBuilder(original);

        copia.append(" B");

        System.out.println("Original: " + original);
        System.out.println("Cópia: " + copia);
    }
}
`,
    require: [{ pattern: 'new\\s+StringBuilder[\\s\\S]*new\\s+StringBuilder', message: 'São necessários dois objetos: crie a cópia com outro `new StringBuilder(...)`.' }],
    tests: [{ name: 'O original não muda', expected: 'Original: plano\nCópia: plano B\n' }],
  },
  {
    id: 'referencias-2',
    type: 'code',
    title: 'Antes de usar, verificar',
    prompt:
      'O método `comprimento` falha com uma `NullPointerException` quando recebe `null`. Modifique-o para que, nesse caso, devolva `0`. O `main` não deve ser alterado.\n\n```text\n4\n0\n0\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(comprimento("Java"));
        System.out.println(comprimento(""));
        System.out.println(comprimento(null));
    }

    static int comprimento(String texto) {
        return texto.length();
    }
}
`,
    hint: 'Antes de chamar `length()`, verifique `if (texto == null) { return 0; }`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println(comprimento("Java"));
        System.out.println(comprimento(""));
        System.out.println(comprimento(null));
    }

    static int comprimento(String texto) {
        if (texto == null) {
            return 0;
        }
        return texto.length();
    }
}
`,
    require: [{ pattern: 'null', message: 'Verifique se o texto é `null`.' }],
    forbid: [{ pattern: '\\btry\\b', message: 'Não use `try`: verifique o `null` antes de usar o objeto.' }],
    tests: [{ name: 'Sem NullPointerException', expected: '4\n0\n0\n' }],
  },
  {
    id: 'referencias-3',
    type: 'quiz',
    title: 'Dois nomes, um objeto',
    prompt:
      'O que este código imprime?\n\n```java\nStringBuilder a = new StringBuilder("x");\nStringBuilder b = a;\nb.append("y");\na.append("z");\nSystem.out.println(b);\n```',
    options: ['`xy`', '`xyz`', '`xz`', '`x`'],
    answer: 1,
    explanation: 'Há só um `new`, então `a` e `b` são o mesmo objeto: os dois `append` atuam sobre ele.',
  },
  {
    id: 'referencias-4',
    type: 'quiz',
    title: 'Comparar com ==',
    prompt:
      'O que este código imprime?\n\n```java\nStringBuilder a = new StringBuilder("olá");\nStringBuilder b = new StringBuilder("olá");\nSystem.out.println(a == b);\n```',
    options: ['`true`, porque têm o mesmo texto', '`false`, porque são dois objetos diferentes', 'Não compila', 'Depende da JVM'],
    answer: 1,
    explanation: 'Com objetos, `==` compara referências. Cada `new` cria um objeto diferente, mesmo que o conteúdo coincida.',
  },
  {
    id: 'referencias-5',
    type: 'quiz',
    title: 'O coletor de lixo',
    prompt: 'Quando o coletor de lixo pode eliminar um objeto?',
    options: [
      'Quando o programador chama `delete`',
      'Quando não resta nenhuma referência que aponte para ele',
      'Logo ao terminar a linha em que ele foi criado',
      'Nunca: os objetos vivem até o programa terminar',
    ],
    answer: 1,
    explanation: 'Um objeto inalcançável é candidato a ser coletado. É automático e a JVM decide quando fazê-lo.',
  },
  {
    id: 'referencias-6',
    type: 'quiz',
    title: 'NullPointerException',
    prompt: 'Qual destas linhas provoca uma `NullPointerException`?\n\n```java\nString s = null;\n```',
    options: ['`System.out.println(s);`', '`if (s == null) { ... }`', '`int n = s.length();`', '`String t = s;`'],
    answer: 2,
    explanation: 'A exceção é lançada ao chamar um método (ou acessar um membro) por meio de uma referência nula. Imprimir, comparar ou copiar um `null` não dá erro.',
  },
];
