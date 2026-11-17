import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'tiposprueba-1',
    type: 'code',
    title: 'Executar uma bateria de casos',
    prompt:
      'O método `ehBissexto` tem um **defeito**. Complete o `main` para que ele execute os casos de teste que chegam pela entrada (cada um: identificador, ano e resultado esperado `true`/`false`) e mostre `id: OK` ou `id: FALHA (esperado X, obtido Y)`. No final, mostre quantos falharam. **Não corrija** `ehBissexto`: o objetivo é que os testes o detectem.\n\nLembre-se: um ano é bissexto se é divisível por 4, exceto os divisíveis por 100 que não são divisíveis por 400.\n\nPara a entrada `3 CT1 2024 true CT2 1900 false CT3 2000 true`:\n\n```text\nCT1: OK\nCT2: OK\nCT3: FALHA (esperado true, obtido false)\nFalhas: 1\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int falhas = 0;

        for (int i = 0; i < n; i++) {
            String id = teclado.next();
            int ano = teclado.nextInt();
            boolean esperado = teclado.nextBoolean();
            // Complete

        }
        System.out.println("Falhas: " + falhas);
    }

    // Não o corrija: ele tem um defeito que os testes devem detectar
    static boolean ehBissexto(int ano) {
        return ano % 4 == 0 && ano % 100 != 0;
    }
}
`,
    hint: '`boolean obtido = ehBissexto(ano);` e compare-o com `esperado`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        int falhas = 0;

        for (int i = 0; i < n; i++) {
            String id = teclado.next();
            int ano = teclado.nextInt();
            boolean esperado = teclado.nextBoolean();
            boolean obtido = ehBissexto(ano);
            if (obtido == esperado) {
                System.out.println(id + ": OK");
            } else {
                System.out.println(id + ": FALHA (esperado " + esperado + ", obtido " + obtido + ")");
                falhas++;
            }
        }
        System.out.println("Falhas: " + falhas);
    }

    static boolean ehBissexto(int ano) {
        return ano % 4 == 0 && ano % 100 != 0;
    }
}
`,
    require: [{ pattern: 'return\\s+ano\\s*%\\s*4\\s*==\\s*0\\s*&&\\s*ano\\s*%\\s*100\\s*!=\\s*0\\s*;', message: 'Não corrija `ehBissexto`: os testes precisam detectar o seu defeito.' }],
    tests: [
      { name: 'Exemplo', stdin: '3 CT1 2024 true CT2 1900 false CT3 2000 true\n', expected: 'CT1: OK\nCT2: OK\nCT3: FALHA (esperado true, obtido false)\nFalhas: 1\n' },
      { name: 'Sem falhas', stdin: '2 A 2023 false B 2028 true\n', expected: 'A: OK\nB: OK\nFalhas: 0\n' },
    ],
  },
  {
    id: 'tiposprueba-2',
    type: 'quiz',
    title: 'Um teste bem-sucedido',
    prompt: 'Segundo a definição clássica, quando um teste é bem-sucedido?',
    options: ['Quando não encontra erros', 'Quando encontra um erro', 'Quando demora pouco', 'Quando é feito pelo cliente'],
    answer: 1,
    explanation: 'Testar é executar com a intenção de encontrar erros: se consegue, o teste cumpriu o seu objetivo.',
  },
  {
    id: 'tiposprueba-3',
    type: 'quiz',
    title: 'Níveis',
    prompt: 'Verifica-se se o módulo de matrícula guarda corretamente os dados no banco de dados e se o módulo de notas consegue lê-los. Que nível de teste é esse?',
    options: ['Unitário', 'De integração', 'De aceitação', 'De usabilidade'],
    answer: 1,
    explanation: 'Testa-se a colaboração entre várias partes do sistema.',
  },
  {
    id: 'tiposprueba-4',
    type: 'quiz',
    title: 'Regressão',
    prompt: 'O que são os testes de regressão?',
    options: [
      'Testes feitos no início do projeto',
      'Executar de novo os testes existentes depois de uma mudança para verificar que nada foi quebrado',
      'Testes que medem o desempenho',
      'Testes feitos pelo cliente',
    ],
    answer: 1,
    explanation: 'Por isso convém automatizá-los: eles se repetem a cada mudança.',
  },
  {
    id: 'tiposprueba-5',
    type: 'quiz',
    title: 'Erro, defeito e falha',
    prompt: 'Ao executar o programa, um usuário vê que o total da nota fiscal está incorreto. O que ele observou?',
    options: ['Um erro', 'Um defeito', 'Uma falha', 'Uma regressão'],
    answer: 2,
    explanation: 'A falha é a manifestação visível; o defeito está no código e o erro foi o engano de quem o escreveu.',
  },
  {
    id: 'tiposprueba-6',
    type: 'quiz',
    title: 'O resultado esperado',
    prompt: 'Quando é preciso decidir o resultado esperado de um caso de teste?',
    options: [
      'Depois de executá-lo, copiando o que sai',
      'Antes de executá-lo, a partir da especificação',
      'Não é preciso: basta não haver exceções',
      'O compilador decide',
    ],
    answer: 1,
    explanation: 'Se o resultado esperado é copiado da saída, o teste vai confirmar os defeitos em vez de detectá-los.',
  },
];
