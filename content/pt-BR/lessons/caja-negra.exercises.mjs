import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'cajanegra-1',
    type: 'code',
    title: 'Gerar os valores-limite',
    prompt:
      'Escreva um programa que, dado um intervalo válido `a`–`b` (com `a < b`), gere os **valores-limite** que é preciso testar: `a-1, a, a+1, b-1, b, b+1`, indicando se cada um é válido. Se dois valores coincidirem (por exemplo, quando o intervalo é muito pequeno), não o repita: mostre cada valor uma vez, em ordem crescente.\n\nPara a entrada `18 64`:\n\n```text\n17 inválido\n18 válido\n19 válido\n63 válido\n64 válido\n65 inválido\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

    }
}
`,
    hint: 'Coloque os seis valores em um `TreeSet<Integer>`: ele elimina os repetidos e os ordena. Depois, cada valor é válido se `a <= v && v <= b`.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int a = teclado.nextInt();
        int b = teclado.nextInt();

        TreeSet<Integer> valores = new TreeSet<>();
        valores.add(a - 1);
        valores.add(a);
        valores.add(a + 1);
        valores.add(b - 1);
        valores.add(b);
        valores.add(b + 1);

        for (int v : valores) {
            System.out.println(v + (v >= a && v <= b ? " válido" : " inválido"));
        }
    }
}
`,
    tests: [
      { name: 'Idade adulta', stdin: '18 64\n', expected: '17 inválido\n18 válido\n19 válido\n63 válido\n64 válido\n65 inválido\n' },
      { name: 'Intervalo pequeno', stdin: '1 2\n', expected: '0 inválido\n1 válido\n2 válido\n3 inválido\n' },
      { name: 'Negativos', stdin: '-10 10\n', expected: '-11 inválido\n-10 válido\n-9 válido\n9 válido\n10 válido\n11 inválido\n' },
    ],
  },
  {
    id: 'cajanegra-2',
    type: 'code',
    title: 'Encontrar o defeito com os limites',
    prompt:
      'Segundo a sua especificação, `precoIngresso(idade)` custa **R$ 0** para menores de 4 anos (0 a 3), **R$ 5** de 4 a 12, **R$ 9** de 13 a 64 e **R$ 6** de 65 em diante; para idades negativas, `-1`. A implementação tem **defeitos nos limites**. Execute todos os valores-limite da entrada, compare com o que diz a especificação (calcule-o em `esperado`) e mostre os que falham no formato `idade: esperado X, obtido Y`.\n\nA entrada é a lista de idades a testar.\n\nPara a entrada `-1 0 3 4 12 13 64 65`:\n\n```text\n4: esperado 5, obtido 0\n65: esperado 6, obtido 9\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNextInt()) {
            int idade = teclado.nextInt();
            // Compare esperado(idade) com precoIngresso(idade)

        }
    }

    // O que diz a especificação: complete
    static int esperado(int idade) {
        return 0;
    }

    // Implementação com defeitos: não a corrija
    static int precoIngresso(int idade) {
        if (idade < 0) return -1;
        if (idade <= 4) return 0;
        if (idade <= 12) return 5;
        if (idade <= 65) return 9;
        return 6;
    }
}
`,
    hint: 'Em `esperado`: `if (idade < 0) return -1; if (idade <= 3) return 0; if (idade <= 12) return 5; if (idade <= 64) return 9; return 6;`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        while (teclado.hasNextInt()) {
            int idade = teclado.nextInt();
            int e = esperado(idade);
            int o = precoIngresso(idade);
            if (e != o) {
                System.out.println(idade + ": esperado " + e + ", obtido " + o);
            }
        }
    }

    static int esperado(int idade) {
        if (idade < 0) return -1;
        if (idade <= 3) return 0;
        if (idade <= 12) return 5;
        if (idade <= 64) return 9;
        return 6;
    }

    static int precoIngresso(int idade) {
        if (idade < 0) return -1;
        if (idade <= 4) return 0;
        if (idade <= 12) return 5;
        if (idade <= 65) return 9;
        return 6;
    }
}
`,
    require: [{ pattern: 'if\\s*\\(\\s*idade\\s*<=\\s*65\\s*\\)\\s*return\\s+9\\s*;', message: 'Não corrija `precoIngresso`: os testes devem detectar os seus defeitos.' }],
    tests: [
      { name: 'Exemplo', stdin: '-1 0 3 4 12 13 64 65\n', expected: '4: esperado 5, obtido 0\n65: esperado 6, obtido 9\n' },
      { name: 'Valores centrais', stdin: '2 8 30 80\n', expected: '' },
      { name: 'Limites altos', stdin: '64 65 66\n', expected: '65: esperado 6, obtido 9\n' },
    ],
  },
  {
    id: 'cajanegra-3',
    type: 'quiz',
    title: 'Classes para um intervalo',
    prompt: 'Um campo aceita uma quantidade de **1 a 99** unidades. Quantas classes de equivalência existem?',
    options: ['Uma válida', 'Uma válida e uma inválida', 'Uma válida e duas inválidas', 'Noventa e nove válidas'],
    answer: 2,
    explanation: 'Válida: de 1 a 99. Inválidas: menor que 1 e maior que 99.',
  },
  {
    id: 'cajanegra-4',
    type: 'quiz',
    title: 'Valores-limite',
    prompt: 'Para o intervalo de 1 a 99, que conjunto de valores corresponde à análise de valores-limite?',
    options: ['1, 50, 99', '0, 1, 2, 98, 99, 100', '-1, 0, 100', '1, 99'],
    answer: 1,
    explanation: 'Testam-se os extremos e os valores de cada lado: a−1, a, a+1, b−1, b, b+1.',
  },
  {
    id: 'cajanegra-5',
    type: 'quiz',
    title: 'Casos inválidos',
    prompt: 'Ao projetar casos de teste com classes de equivalência, quantas classes **inválidas** cada caso deve cobrir?',
    options: ['Todas as possíveis', 'Exatamente uma', 'Nenhuma', 'Duas'],
    answer: 1,
    explanation: 'Se um caso tem dois dados incorretos e o programa o rejeita, você não sabe qual dos dois foi detectado.',
  },
  {
    id: 'cajanegra-6',
    type: 'quiz',
    title: 'Caixa-preta',
    prompt: 'Em que se baseiam os testes de caixa-preta para projetar os casos?',
    options: ['No código-fonte', 'Na especificação: entradas e saídas esperadas', 'Na estrutura do banco de dados', 'Na experiência do usuário final'],
    answer: 1,
    explanation: 'O programa é tratado como uma caixa fechada; por isso eles podem ser preparados antes de programar.',
  },
];
