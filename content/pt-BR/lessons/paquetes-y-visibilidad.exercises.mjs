import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'visibilidad-1',
    type: 'code',
    title: 'O que é privado não se toca',
    prompt:
      'Este programa não compila: o `main` tenta usar diretamente um atributo e um método privados de `Caixa`. Corrija **só o `main`** para que ele use os métodos públicos da classe.\n\n```text\n15\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Caixa caixa = new Caixa();

        caixa.conteudo = 10;
        caixa.somar(5);
        System.out.println(caixa.conteudo);
    }
}

class Caixa {
    private int conteudo;

    public void colocar(int quantidade) {
        if (quantidade > 0) {
            somar(quantidade);
        }
    }

    public int getConteudo() {
        return conteudo;
    }

    private void somar(int quantidade) {
        conteudo += quantidade;
    }
}
`,
    hint: 'Use `caixa.colocar(10);`, `caixa.colocar(5);` e `caixa.getConteudo()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Caixa caixa = new Caixa();

        caixa.colocar(10);
        caixa.colocar(5);
        System.out.println(caixa.getConteudo());
    }
}

class Caixa {
    private int conteudo;

    public void colocar(int quantidade) {
        if (quantidade > 0) {
            somar(quantidade);
        }
    }

    public int getConteudo() {
        return conteudo;
    }

    private void somar(int quantidade) {
        conteudo += quantidade;
    }
}
`,
    require: [
      { pattern: 'private\\s+int\\s+conteudo', message: 'Não mude a classe: `conteudo` deve continuar sendo `private`.' },
      { pattern: 'private\\s+void\\s+somar', message: 'Não mude a classe: `somar` deve continuar sendo `private`.' },
    ],
    tests: [{ name: 'Usa a interface pública', expected: '15\n' }],
  },
  {
    id: 'visibilidad-2',
    type: 'code',
    title: 'Um ajudante privado',
    prompt:
      'A classe `Validador` repete a mesma verificação em dois métodos. Extraia-a para um método **privado** `boolean noIntervalo(int valor, int min, int max)` e use-o em `horaValida` (0–23) e `minutoValido` (0–59).\n\nO `main` lê uma hora e um minuto.\n\nPara a entrada `23 60`:\n\n```text\ntrue\nfalse\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Validador v = new Validador();

        System.out.println(v.horaValida(teclado.nextInt()));
        System.out.println(v.minutoValido(teclado.nextInt()));
    }
}

class Validador {
    public boolean horaValida(int hora) {
        return hora >= 0 && hora <= 23;
    }

    public boolean minutoValido(int minuto) {
        return minuto >= 0 && minuto <= 59;
    }
}
`,
    hint: '`private boolean noIntervalo(int valor, int min, int max) { return valor >= min && valor <= max; }` e `return noIntervalo(hora, 0, 23);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Validador v = new Validador();

        System.out.println(v.horaValida(teclado.nextInt()));
        System.out.println(v.minutoValido(teclado.nextInt()));
    }
}

class Validador {
    public boolean horaValida(int hora) {
        return noIntervalo(hora, 0, 23);
    }

    public boolean minutoValido(int minuto) {
        return noIntervalo(minuto, 0, 59);
    }

    private boolean noIntervalo(int valor, int min, int max) {
        return valor >= min && valor <= max;
    }
}
`,
    require: [
      { pattern: 'private\\s+boolean\\s+noIntervalo\\s*\\(', message: 'Defina o método `private boolean noIntervalo(...)`.' },
      { pattern: 'noIntervalo\\s*\\([^)]*\\)[\\s\\S]*noIntervalo\\s*\\([^)]*\\)[\\s\\S]*noIntervalo\\s*\\(', message: 'Use `noIntervalo` nos dois métodos públicos.' },
    ],
    tests: [
      { name: 'Hora válida, minuto não', stdin: '23 60\n', expected: 'true\nfalse\n' },
      { name: 'Os dois válidos', stdin: '0 0\n', expected: 'true\ntrue\n' },
      { name: 'Hora inválida', stdin: '24 59\n', expected: 'false\ntrue\n' },
      { name: 'Negativos', stdin: '-1 -1\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'visibilidad-3',
    type: 'quiz',
    title: 'Sem modificador',
    prompt: 'Um método declarado sem nenhum modificador de acesso, `void calcular()`, é acessível a partir de…',
    options: ['Só sua própria classe', 'As classes do seu mesmo pacote', 'Qualquer classe do programa', 'Só as classes que o importarem'],
    answer: 1,
    explanation: 'É o nível «de pacote» (package-private): visível dentro do pacote e invisível fora.',
  },
  {
    id: 'visibilidad-4',
    type: 'quiz',
    title: 'Pacotes e pastas',
    prompt: 'A classe `Fatura` começa com `package br.loja.vendas;`. Onde deve estar seu arquivo, dentro da pasta de código-fonte?',
    options: ['`Fatura.java`, na raiz', '`br.loja.vendas/Fatura.java`', '`br/loja/vendas/Fatura.java`', '`vendas/loja/br/Fatura.java`'],
    answer: 2,
    explanation: 'Cada parte do nome do pacote é uma pasta, na mesma ordem.',
  },
  {
    id: 'visibilidad-5',
    type: 'quiz',
    title: 'O que precisa de import',
    prompt: 'A classe `loja.Main` usa `loja.Cesta`, `loja.modelo.Produto` e `String`. Quais ela precisa importar?',
    options: ['As três', 'Só `loja.modelo.Produto`', '`loja.Cesta` e `loja.modelo.Produto`', 'Nenhuma'],
    answer: 1,
    explanation: '`Cesta` está no mesmo pacote e `String` pertence a `java.lang`, que é importado sozinho. `loja.modelo` é outro pacote, mesmo que seu nome comece igual.',
  },
  {
    id: 'visibilidad-6',
    type: 'quiz',
    title: 'O mínimo acesso',
    prompt: 'Um método auxiliar só é usado por outros métodos da sua mesma classe. Que visibilidade lhe corresponde?',
    options: ['`public`, para o caso de ser necessário mais adiante', '`private`', 'Sem modificador', '`protected`'],
    answer: 1,
    explanation: 'Dá-se sempre o mínimo acesso que funcione. Abri-lo depois é fácil; fechá-lo quando outros já o usam, não.',
  },
];
