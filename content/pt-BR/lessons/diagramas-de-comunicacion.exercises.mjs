import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'comunicacion-1',
    type: 'code',
    title: 'Ordenar as mensagens',
    prompt:
      'Em um diagrama de comunicação, as mensagens aparecem espalhadas pelo desenho com os seus números de sequência. Escreva um programa que as **ordene** segundo a numeração decimal da UML: compara-se nível a nível como números (`2.10` vem depois de `2.9`), e uma mensagem vem antes das suas aninhadas (`2` antes de `2.1`). Mostre as mensagens ordenadas com uma **indentação** de dois espaços para cada nível de aninhamento.\n\nCada linha da entrada tem o número e a mensagem separados por `: `.\n\nPara a entrada:\n\n```text\n2.1: getSaldo()\n1: validarSenha(senha)\n2.10: registrar()\n2: sacar(50)\n2.2: debitar(50)\n3: imprimirRecibo()\n2.2.1: verificarLimite()\n```\n\nA saída é:\n\n```text\n1: validarSenha(senha)\n2: sacar(50)\n  2.1: getSaldo()\n  2.2: debitar(50)\n    2.2.1: verificarLimite()\n  2.10: registrar()\n3: imprimirRecibo()\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> mensagens = new ArrayList<>();
        String linha;
        while ((linha = in.readLine()) != null) {
            if (!linha.isBlank()) mensagens.add(linha.trim());
        }

        // Ordene com um Comparator e mostre com indentação

    }

    // Devolve um número negativo, zero ou positivo, como compareTo
    static int comparar(String a, String b) {
        // Complete: compare "2.10" com "2.9" nível a nível
        return a.compareTo(b);
    }
}
`,
    hint: 'Separe cada número por pontos (`split("\\\\.")`) e compare as partes uma a uma como inteiros; se todas coincidirem, vem antes a que tem menos níveis. A indentação é `"  ".repeat(niveis - 1)`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> mensagens = new ArrayList<>();
        String linha;
        while ((linha = in.readLine()) != null) {
            if (!linha.isBlank()) mensagens.add(linha.trim());
        }

        mensagens.sort((x, y) -> comparar(numero(x), numero(y)));
        for (String m : mensagens) {
            int niveis = numero(m).split("\\.").length;
            System.out.println("  ".repeat(niveis - 1) + m);
        }
    }

    static String numero(String mensagem) {
        return mensagem.substring(0, mensagem.indexOf(':')).trim();
    }

    static int comparar(String a, String b) {
        String[] pa = a.split("\\.");
        String[] pb = b.split("\\.");
        for (int i = 0; i < Math.min(pa.length, pb.length); i++) {
            int c = Integer.compare(Integer.parseInt(pa[i]), Integer.parseInt(pb[i]));
            if (c != 0) return c;
        }
        return Integer.compare(pa.length, pb.length);
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: '2.1: getSaldo()\n1: validarSenha(senha)\n2.10: registrar()\n2: sacar(50)\n2.2: debitar(50)\n3: imprimirRecibo()\n2.2.1: verificarLimite()\n',
        expected: '1: validarSenha(senha)\n2: sacar(50)\n  2.1: getSaldo()\n  2.2: debitar(50)\n    2.2.1: verificarLimite()\n  2.10: registrar()\n3: imprimirRecibo()\n',
      },
      { name: 'Do 9 ao 11', stdin: '11: c()\n9: a()\n10: b()\n', expected: '9: a()\n10: b()\n11: c()\n' },
    ],
  },
  {
    id: 'comunicacion-2',
    type: 'quiz',
    title: 'Numeração',
    prompt: 'Em um diagrama de comunicação, o que indica o número `3.2` em uma mensagem?',
    options: [
      'Que é a mensagem número 3,2 em decimal',
      'Que é a segunda mensagem enviada durante a execução da mensagem 3',
      'Que ela é enviada 3 vezes e meia',
      'Que ela é enviada pelo objeto 3 ao objeto 2',
    ],
    answer: 1,
    explanation: 'A numeração decimal reflete o aninhamento das chamadas.',
  },
  {
    id: 'comunicacion-3',
    type: 'quiz',
    title: 'Equivalência',
    prompt: 'Que relação há entre um diagrama de sequência e um de comunicação?',
    options: [
      'Nenhuma: descrevem coisas diferentes',
      'Contêm a mesma informação sobre as mensagens, mas o de sequência destaca o tempo e o de comunicação as ligações',
      'O de comunicação é um tipo de diagrama de classes',
      'O de sequência só serve para atores',
    ],
    answer: 1,
    explanation: 'As ferramentas conseguem converter um no outro.',
  },
  {
    id: 'comunicacion-4',
    type: 'quiz',
    title: 'Ligações e classes',
    prompt: 'Em um diagrama de comunicação há uma ligação entre `:Pedido` e `:Cliente` pela qual são enviadas mensagens. O que deve existir no diagrama de classes?',
    options: [
      'Nada',
      'Algum relacionamento (associação ou dependência) que permita a um objeto chegar ao outro',
      'Uma herança entre `Pedido` e `Cliente`',
      'Uma interface comum',
    ],
    answer: 1,
    explanation: 'Se um objeto envia uma mensagem para outro, ele precisa conhecê-lo: por um atributo, um parâmetro ou uma variável local.',
  },
  {
    id: 'comunicacion-5',
    type: 'quiz',
    title: 'Ordem',
    prompt: 'Em que ordem são executadas as mensagens `1`, `1.2`, `1.10`, `1.1` e `2`?',
    options: ['1, 1.1, 1.10, 1.2, 2', '1, 1.1, 1.2, 1.10, 2', '1.1, 1.2, 1.10, 1, 2', '1, 2, 1.1, 1.2, 1.10'],
    answer: 1,
    explanation: 'Compara-se nível a nível como números inteiros, e cada mensagem vem antes das enviadas durante a sua execução.',
  },
  {
    id: 'comunicacion-6',
    type: 'quiz',
    title: 'Quando usá-lo',
    prompt: 'Para que um diagrama de comunicação é especialmente útil?',
    options: [
      'Para mostrar laços e alternativas complexas',
      'Para ver de relance que objetos colaboram com quais e detectar objetos com conexões demais',
      'Para levantar requisitos com o cliente',
      'Para descrever os estados de um objeto',
    ],
    answer: 1,
    explanation: 'Para a ordem detalhada e os fragmentos `alt` ou `loop`, o de sequência é mais claro.',
  },
];
