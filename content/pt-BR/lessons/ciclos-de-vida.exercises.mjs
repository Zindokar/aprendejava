import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ciclos-1',
    type: 'code',
    title: 'Planejar com a velocidade',
    prompt:
      'Uma equipe Scrum concluiu nos seus últimos sprints os pontos de história indicados na primeira linha da entrada. A sua **velocidade** é a média desses pontos, **arredondada para baixo**. A segunda linha é o backlog: os pontos de cada história, em ordem de prioridade.\n\nSimule o planejamento: em cada sprint pegam-se histórias **em ordem de prioridade** enquanto couberem na velocidade. Assim que uma não couber, o sprint é fechado e essa história passa para o seguinte (histórias menos prioritárias não são adiantadas). Mostre a velocidade e as histórias de cada sprint. Nenhuma história supera a velocidade.\n\nPara a entrada:\n\n```text\n18 22 20\n8 5 8 3 13 2\n```\n\nA saída é:\n\n```text\nVelocidade: 20\nSprint 1: 8 5\nSprint 2: 8 3\nSprint 3: 13 2\n```\n\n(No sprint 1, o segundo 8 já não cabe: 8 + 5 + 8 = 21.)',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] historicos = teclado.nextLine().split(" ");
        String[] backlog = teclado.nextLine().split(" ");

    }
}
`,
    hint: 'Calcule a velocidade com uma divisão inteira. Depois percorra o backlog acumulando pontos no sprint atual; se a próxima história não couber, imprima o sprint, comece um novo e coloque a história nele.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String[] historicos = teclado.nextLine().split(" ");
        String[] backlog = teclado.nextLine().split(" ");

        int soma = 0;
        for (String h : historicos) {
            soma += Integer.parseInt(h);
        }
        int velocidade = soma / historicos.length;
        System.out.println("Velocidade: " + velocidade);

        int sprint = 1;
        int ocupado = 0;
        StringBuilder atual = new StringBuilder();
        for (String b : backlog) {
            int pontos = Integer.parseInt(b);
            if (ocupado + pontos > velocidade) {
                System.out.println("Sprint " + sprint + ":" + atual);
                sprint++;
                ocupado = 0;
                atual = new StringBuilder();
            }
            ocupado += pontos;
            atual.append(' ').append(pontos);
        }
        System.out.println("Sprint " + sprint + ":" + atual);
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '18 22 20\n8 5 8 3 13 2\n', expected: 'Velocidade: 20\nSprint 1: 8 5\nSprint 2: 8 3\nSprint 3: 13 2\n' },
      { name: 'Tudo em um sprint', stdin: '30\n10 10 10\n', expected: 'Velocidade: 30\nSprint 1: 10 10 10\n' },
      { name: 'Arredondamento para baixo', stdin: '10 11\n5 5 5\n', expected: 'Velocidade: 10\nSprint 1: 5 5\nSprint 2: 5\n' },
    ],
  },
  {
    id: 'ciclos-2',
    type: 'quiz',
    title: 'Cascata',
    prompt: 'Qual é a principal desvantagem do modelo em cascata?',
    options: [
      'Que ele não tem fase de testes',
      'Que o cliente não vê o produto até o final e as mudanças de requisitos são muito caras',
      'Que ele não gera documentação',
      'Que só serve para projetos pequenos',
    ],
    answer: 1,
    explanation: 'Cada fase depende de que a anterior esteja fechada; um erro de requisitos é descoberto muito tarde.',
  },
  {
    id: 'ciclos-3',
    type: 'quiz',
    title: 'Espiral',
    prompt: 'O que caracteriza o modelo em espiral?',
    options: [
      'Ele não tem iterações',
      'Ele é iterativo e põe o foco na análise de riscos em cada volta',
      'Ele proíbe a documentação',
      'Ele só é usado com Kanban',
    ],
    answer: 1,
    explanation: 'Cada volta inclui objetivos, análise de riscos, desenvolvimento e planejamento da seguinte.',
  },
  {
    id: 'ciclos-4',
    type: 'quiz',
    title: 'Reuniões do Scrum',
    prompt: 'Em qual reunião do Scrum se mostra ao cliente o que foi construído durante o sprint?',
    options: ['Daily scrum', 'Sprint planning', 'Sprint review', 'Sprint retrospective'],
    answer: 2,
    explanation: 'Na *review* mostra-se o incremento; na *retrospective* a equipe reflete sobre como trabalhou.',
  },
  {
    id: 'ciclos-5',
    type: 'quiz',
    title: 'Histórias de usuário',
    prompt: 'Qual destas é uma história de usuário bem formulada?',
    options: [
      'Criar a tabela ALUNOS no banco de dados',
      'Como aluno, quero consultar as minhas notas pelo celular para saber como estou sem esperar o boletim',
      'Corrigir o bug 342',
      'Usar Java 21',
    ],
    answer: 1,
    explanation: 'Segue o padrão «Como [papel], quero [funcionalidade] para [benefício]» e descreve valor para o usuário, não tarefas técnicas.',
  },
  {
    id: 'ciclos-6',
    type: 'quiz',
    title: 'Kanban',
    prompt: 'Qual é a regra fundamental do Kanban?',
    options: [
      'Trabalhar em sprints de duas semanas',
      'Limitar o trabalho em andamento',
      'Programar sempre em pares',
      'Escrever primeiro os testes',
    ],
    answer: 1,
    explanation: 'Limitar o WIP (*work in progress*) evita começar muitas coisas e não terminar nenhuma. Os pares e o TDD são práticas do XP.',
  },
];
