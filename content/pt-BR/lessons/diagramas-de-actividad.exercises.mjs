import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'actividad-1',
    type: 'code',
    title: 'Programar o caixa eletrônico',
    prompt:
      'Implemente o processo do caixa eletrônico do diagrama da lição, mostrando cada ação em uma linha. A senha correta é `1234` e o saldo, `100`. A entrada são as senhas que o usuário digita e, se chegar até lá, o valor.\n\n1. `Inserir cartão`.\n2. `Pedir senha` (até **3** tentativas).\n3. Se as três estiverem incorretas: `Reter cartão` e termina.\n4. Se não: `Pedir valor`. Se houver saldo: `Entregar cédulas`; se não, `Mostrar erro`.\n5. `Devolver cartão`.\n\nPara a entrada `1111 1234 80`:\n\n```text\nInserir cartão\nPedir senha\nPedir senha\nPedir valor\nEntregar cédulas\nDevolver cartão\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        final int SENHA = 1234;
        double saldo = 100;

    }
}
`,
    hint: 'Um `while (!correta && tentativas < 3)` para pedir a senha; depois, um `if (!correta)` com `return` (nó final) e uma decisão para o saldo.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        final int SENHA = 1234;
        double saldo = 100;

        System.out.println("Inserir cartão");
        int tentativas = 0;
        boolean correta = false;
        while (!correta && tentativas < 3) {
            System.out.println("Pedir senha");
            correta = teclado.nextInt() == SENHA;
            tentativas++;
        }
        if (!correta) {
            System.out.println("Reter cartão");
            return;
        }
        System.out.println("Pedir valor");
        double valor = teclado.nextDouble();
        if (valor <= saldo) {
            System.out.println("Entregar cédulas");
        } else {
            System.out.println("Mostrar erro");
        }
        System.out.println("Devolver cartão");
    }
}
`,
    tests: [
      { name: 'Segunda tentativa', stdin: '1111 1234 80\n', expected: 'Inserir cartão\nPedir senha\nPedir senha\nPedir valor\nEntregar cédulas\nDevolver cartão\n' },
      { name: 'Cartão retido', stdin: '1 2 3\n', expected: 'Inserir cartão\nPedir senha\nPedir senha\nPedir senha\nReter cartão\n' },
      { name: 'Sem saldo', stdin: '1234 150\n', expected: 'Inserir cartão\nPedir senha\nPedir valor\nMostrar erro\nDevolver cartão\n' },
      { name: 'Na terceira tentativa, saldo exato', stdin: '0 0 1234 100\n', expected: 'Inserir cartão\nPedir senha\nPedir senha\nPedir senha\nPedir valor\nEntregar cédulas\nDevolver cartão\n' },
    ],
  },
  {
    id: 'actividad-2',
    type: 'code',
    title: 'Do código ao diagrama',
    prompt:
      'Escreva a descrição do diagrama de atividades do método `avaliar`, em **PlantUML**, imprimindo-a com `System.out.println`. Ela deve conter exatamente, nesta ordem: `start`, a ação `:Ler nota;`, uma decisão `if (nota >= 5) then (sim)` com a ação `:Aprovado;`, `else (não)`, a ação `:Reprovado;`, `endif` e `stop`. Uma instrução por linha, sem indentação.\n\n```java\nstatic void avaliar(Scanner teclado) {\n    double nota = teclado.nextDouble();\n    if (nota >= 5) {\n        System.out.println("Aprovado");\n    } else {\n        System.out.println("Reprovado");\n    }\n}\n```\n\nA saída é:\n\n```text\nstart\n:Ler nota;\nif (nota >= 5) then (sim)\n:Aprovado;\nelse (não)\n:Reprovado;\nendif\nstop\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("start");

    }
}
`,
    hint: 'Uma linha `System.out.println(...)` para cada elemento do diagrama, na ordem do enunciado.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("start");
        System.out.println(":Ler nota;");
        System.out.println("if (nota >= 5) then (sim)");
        System.out.println(":Aprovado;");
        System.out.println("else (não)");
        System.out.println(":Reprovado;");
        System.out.println("endif");
        System.out.println("stop");
    }
}
`,
    tests: [{ name: 'Diagrama', expected: 'start\n:Ler nota;\nif (nota >= 5) then (sim)\n:Aprovado;\nelse (não)\n:Reprovado;\nendif\nstop\n' }],
  },
  {
    id: 'actividad-3',
    type: 'quiz',
    title: 'Losango ou barra',
    prompt: 'Que elemento indica que várias ações são realizadas **em paralelo**?',
    options: ['Um losango de decisão', 'Uma barra de bifurcação (*fork*)', 'Um nó final de fluxo', 'Uma raia'],
    answer: 1,
    explanation: 'Todos os caminhos que saem da barra são executados; a barra de união (*join*) espera que todos terminem.',
  },
  {
    id: 'actividad-4',
    type: 'quiz',
    title: 'Guardas',
    prompt: 'O que as guardas das saídas de uma decisão devem cumprir?',
    options: [
      'Ser todas verdadeiras ao mesmo tempo',
      'Ser mutuamente exclusivas e cobrir todos os casos (por isso se usa `[else]`)',
      'Estar escritas em Java',
      'Nenhuma regra especial',
    ],
    answer: 1,
    explanation: 'Se duas guardas fossem verdadeiras ao mesmo tempo, não se saberia que caminho seguir; se nenhuma fosse, o processo ficaria bloqueado.',
  },
  {
    id: 'actividad-5',
    type: 'quiz',
    title: 'Raias',
    prompt: 'Para que servem as raias (*swimlanes*) em um diagrama de atividades?',
    options: ['Para indicar a ordem das ações', 'Para mostrar quem é responsável por cada ação', 'Para marcar os laços', 'Para separar os diagramas de casos de uso diferentes'],
    answer: 1,
    explanation: 'Cada raia é um participante: um papel, um departamento ou um sistema.',
  },
  {
    id: 'actividad-6',
    type: 'quiz',
    title: 'Finais',
    prompt: 'Que diferença há entre o nó final de atividade (◉) e o nó final de fluxo (⊗)?',
    options: [
      'Nenhuma',
      'O de atividade termina todo o processo; o de fluxo só termina esse caminho, e os outros continuam',
      'O de fluxo termina todo o processo',
      'O de atividade só é usado com raias',
    ],
    answer: 1,
    explanation: 'Isso é importante quando há caminhos em paralelo.',
  },
];
