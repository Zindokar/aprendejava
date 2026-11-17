import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'gui-1',
    type: 'code',
    title: 'Registrar ouvintes',
    prompt:
      'Este programa imita como funciona um botão do Swing, sem tela: a classe `Botao` guarda uma lista de ouvintes e, ao chamar `clicar()`, avisa todos. Complete os dois métodos de `Botao` e, no `main`, registre com **lambdas** dois ouvintes: um que imprima `Salvando...` e outro que conte os cliques no contador.\n\nPara a entrada `3` (cliques):\n\n```text\nSalvando...\nSalvando...\nSalvando...\nClicado 3 vezes\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int vezes = teclado.nextInt();
        int[] contador = { 0 };

        Botao salvar = new Botao("Salvar");
        // Registre aqui os dois ouvintes

        for (int i = 0; i < vezes; i++) {
            salvar.clicar();
        }
        System.out.println("Clicado " + contador[0] + " vezes");
    }
}

interface OuvinteAcao {
    void acaoRealizada(String origem);
}

class Botao {
    private String texto;
    private List<OuvinteAcao> ouvintes = new ArrayList<>();

    Botao(String texto) {
        this.texto = texto;
    }

    void adicionarOuvinte(OuvinteAcao o) {
        // Complete
    }

    void clicar() {
        // Complete: avise todos os ouvintes, passando-lhes o texto do botão
    }
}
`,
    hint: '`adicionarOuvinte` faz `ouvintes.add(o);` e `clicar` percorre a lista chamando `o.acaoRealizada(texto)`. No `main`: `salvar.adicionarOuvinte(origem -> System.out.println("Salvando..."));` e `salvar.adicionarOuvinte(origem -> contador[0]++);`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int vezes = teclado.nextInt();
        int[] contador = { 0 };

        Botao salvar = new Botao("Salvar");
        salvar.adicionarOuvinte(origem -> System.out.println("Salvando..."));
        salvar.adicionarOuvinte(origem -> contador[0]++);

        for (int i = 0; i < vezes; i++) {
            salvar.clicar();
        }
        System.out.println("Clicado " + contador[0] + " vezes");
    }
}

interface OuvinteAcao {
    void acaoRealizada(String origem);
}

class Botao {
    private String texto;
    private List<OuvinteAcao> ouvintes = new ArrayList<>();

    Botao(String texto) {
        this.texto = texto;
    }

    void adicionarOuvinte(OuvinteAcao o) {
        ouvintes.add(o);
    }

    void clicar() {
        for (OuvinteAcao o : ouvintes) {
            o.acaoRealizada(texto);
        }
    }
}
`,
    require: [{ pattern: 'adicionarOuvinte\\s*\\([^)]*->[\\s\\S]*adicionarOuvinte\\s*\\([^)]*->', message: 'Registre os dois ouvintes com lambdas.' }],
    tests: [
      { name: 'Três cliques', stdin: '3\n', expected: 'Salvando...\nSalvando...\nSalvando...\nClicado 3 vezes\n' },
      { name: 'Nenhum', stdin: '0\n', expected: 'Clicado 0 vezes\n' },
    ],
  },
  {
    id: 'gui-2',
    type: 'code',
    title: 'O modelo de uma calculadora',
    prompt:
      'Antes de desenhar uma calculadora é preciso ter o seu **modelo**, sem nada de interface. Complete a classe `Calculadora`, que recebe as teclas uma a uma com `pressionar(String tecla)`:\n\n- Um dígito (`0`-`9`) é acrescentado ao número que está sendo digitado.\n- `+` ou `-` guarda a operação pendente.\n- `=` aplica a operação pendente.\n- `C` apaga tudo.\n\n`getVisor()` devolve o que o visor mostraria: o número que está sendo digitado ou o último resultado (`0` no início).\n\nO `main` simula as teclas da entrada e mostra o visor depois de cada `=`.\n\nPara a entrada `1 2 + 3 0 = - 2 =`:\n\n```text\n42\n40\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Calculadora calc = new Calculadora();
        while (teclado.hasNext()) {
            String tecla = teclado.next();
            calc.pressionar(tecla);
            if (tecla.equals("=")) {
                System.out.println(calc.getVisor());
            }
        }
    }
}

class Calculadora {
    private long acumulado = 0;     // resultado até agora
    private String digitado = "";   // número que está sendo digitado
    private char pendente = ' ';    // operação pendente: '+', '-' ou ' '

    void pressionar(String tecla) {
        // Complete
    }

    String getVisor() {
        return digitado.isEmpty() ? String.valueOf(acumulado) : digitado;
    }
}
`,
    hint: 'Escreva um método privado `aplicar()` que, se houver algo digitado, combine `acumulado` com esse número segundo `pendente` (se não houver operação, o número passa a ser o acumulado) e esvazie `digitado`. Chame-o ao pressionar `+`, `-` ou `=`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Calculadora calc = new Calculadora();
        while (teclado.hasNext()) {
            String tecla = teclado.next();
            calc.pressionar(tecla);
            if (tecla.equals("=")) {
                System.out.println(calc.getVisor());
            }
        }
    }
}

class Calculadora {
    private long acumulado = 0;
    private String digitado = "";
    private char pendente = ' ';

    void pressionar(String tecla) {
        char c = tecla.charAt(0);
        if (Character.isDigit(c)) {
            digitado += c;
        } else if (c == '+' || c == '-') {
            aplicar();
            pendente = c;
        } else if (c == '=') {
            aplicar();
            pendente = ' ';
        } else if (c == 'C') {
            acumulado = 0;
            digitado = "";
            pendente = ' ';
        }
    }

    private void aplicar() {
        if (digitado.isEmpty()) {
            return;
        }
        long n = Long.parseLong(digitado);
        if (pendente == '+') {
            acumulado += n;
        } else if (pendente == '-') {
            acumulado -= n;
        } else {
            acumulado = n;
        }
        digitado = "";
    }

    String getVisor() {
        return digitado.isEmpty() ? String.valueOf(acumulado) : digitado;
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '1 2 + 3 0 = - 2 =\n', expected: '42\n40\n' },
      { name: 'Apagar', stdin: '9 + 1 = C 5 =\n', expected: '10\n5\n' },
      { name: 'Encadeadas', stdin: '1 0 0 - 1 + 1 0 =\n', expected: '109\n' },
      { name: 'Resultado negativo', stdin: '3 - 1 0 =\n', expected: '-7\n' },
    ],
  },
  {
    id: 'gui-3',
    type: 'quiz',
    title: 'Orientado a eventos',
    prompt: 'O que caracteriza um programa com interface gráfica em comparação com um de console?',
    options: [
      'Ele executa mais rápido',
      'Ele monta a interface e espera que o usuário gere eventos, aos quais reage',
      'Ele não precisa de método `main`',
      'Ele não pode ler arquivos',
    ],
    answer: 1,
    explanation: 'É programação orientada a eventos: a ordem de execução é marcada pelas ações do usuário.',
  },
  {
    id: 'gui-4',
    type: 'quiz',
    title: 'Reagir a um botão',
    prompt: 'Como se indica o que deve acontecer ao clicar em um `JButton`?',
    options: [
      'Sobrescrevendo o método `click()` de `JButton`',
      'Registrando um `ActionListener` com `addActionListener`',
      'Com um laço que verifica se o botão está pressionado',
      'Chamando `botao.setVisible(true)`',
    ],
    answer: 1,
    explanation: 'Registra-se um ouvinte; o Swing chama o seu `actionPerformed` a cada clique. Com uma lambda: `botao.addActionListener(e -> ...)`.',
  },
  {
    id: 'gui-5',
    type: 'quiz',
    title: 'Layouts',
    prompt: 'Qual gerenciador de layout posiciona os componentes em uma grade de células do mesmo tamanho, como o teclado de uma calculadora?',
    options: ['`FlowLayout`', '`BorderLayout`', '`GridLayout`', '`BoxLayout`'],
    answer: 2,
    explanation: '`new GridLayout(linhas, colunas)` divide o espaço em células iguais.',
  },
  {
    id: 'gui-6',
    type: 'quiz',
    title: 'Onde fica a lógica',
    prompt: 'Onde deveria ficar o cálculo dos juros em uma aplicação bancária com interface gráfica?',
    options: [
      'Dentro do `actionPerformed` do botão «Calcular»',
      'Em uma classe do modelo, sem nada de Swing, chamada pelo ouvinte',
      'No método `main`',
      'No construtor da janela',
    ],
    answer: 1,
    explanation: 'Separar o modelo da visão permite testá-lo sem tela e trocar a interface sem mexer na lógica.',
  },
];
