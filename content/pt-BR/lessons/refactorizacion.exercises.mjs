import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'refactor-1',
    type: 'code',
    title: 'Eliminar o código duplicado',
    prompt:
      'O programa calcula a área de três cômodos com o mesmo cálculo copiado três vezes. **Refatore-o** extraindo um método `static double area(double comprimento, double largura)` que seja chamado três vezes. A saída deve ser **exatamente a mesma**.\n\nPara a entrada `4 3 5 2,5 3 3`:\n\n```text\nSala: 12,00 m²\nCozinha: 12,50 m²\nBanheiro: 9,00 m²\nTotal: 33,50 m²\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double c1 = teclado.nextDouble(), l1 = teclado.nextDouble();
        double c2 = teclado.nextDouble(), l2 = teclado.nextDouble();
        double c3 = teclado.nextDouble(), l3 = teclado.nextDouble();

        double s1 = c1 * l1;
        if (s1 < 0) s1 = 0;
        System.out.printf("Sala: %.2f m²%n", s1);

        double s2 = c2 * l2;
        if (s2 < 0) s2 = 0;
        System.out.printf("Cozinha: %.2f m²%n", s2);

        double s3 = c3 * l3;
        if (s3 < 0) s3 = 0;
        System.out.printf("Banheiro: %.2f m²%n", s3);

        System.out.printf("Total: %.2f m²%n", s1 + s2 + s3);
    }
}
`,
    hint: '`static double area(double comprimento, double largura) { double s = comprimento * largura; return s < 0 ? 0 : s; }` e no `main`: `double s1 = area(c1, l1);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double c1 = teclado.nextDouble(), l1 = teclado.nextDouble();
        double c2 = teclado.nextDouble(), l2 = teclado.nextDouble();
        double c3 = teclado.nextDouble(), l3 = teclado.nextDouble();

        double s1 = area(c1, l1);
        double s2 = area(c2, l2);
        double s3 = area(c3, l3);
        System.out.printf("Sala: %.2f m²%n", s1);
        System.out.printf("Cozinha: %.2f m²%n", s2);
        System.out.printf("Banheiro: %.2f m²%n", s3);
        System.out.printf("Total: %.2f m²%n", s1 + s2 + s3);
    }

    static double area(double comprimento, double largura) {
        double superficie = comprimento * largura;
        return superficie < 0 ? 0 : superficie;
    }
}
`,
    require: [
      { pattern: 'static\\s+double\\s+area\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)', message: 'Extraia o método `static double area(double comprimento, double largura)`.' },
      { pattern: 'area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\(', message: 'Chame `area` para cada cômodo.' },
    ],
    forbid: [{ pattern: 'if\\s*\\(\\s*s[123]\\s*<\\s*0\\s*\\)', message: 'A verificação do negativo deve ficar só dentro de `area`.' }],
    tests: [
      { name: 'Exemplo', stdin: '4 3 5 2,5 3 3\n', expected: 'Sala: 12,00 m²\nCozinha: 12,50 m²\nBanheiro: 9,00 m²\nTotal: 33,50 m²\n' },
      { name: 'Com um negativo', stdin: '2 2 -1 4 1 1\n', expected: 'Sala: 4,00 m²\nCozinha: 0,00 m²\nBanheiro: 1,00 m²\nTotal: 5,00 m²\n' },
    ],
  },
  {
    id: 'refactor-2',
    type: 'code',
    title: 'Nomes e números mágicos',
    prompt:
      'Este método calcula o preço final de uma passagem, mas ninguém entende o que ele faz. Refatore-o **sem mudar o seu resultado**:\n\n- Renomeie o método para `precoPassagem` e os seus parâmetros para `quilometros` e `idade`.\n- Substitua os números mágicos pelas constantes `PRECO_KM` (0.12), `IDADE_INFANTIL` (12), `IDADE_IDOSO` (65) e `DESCONTO` (0.5), declaradas `static final`.\n\nPara a entrada `100 8`:\n\n```text\n6,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int km = teclado.nextInt();
        int idade = teclado.nextInt();
        System.out.printf("%.2f%n", calc(km, idade));
    }

    static double calc(int a, int b) {
        double r = a * 0.12;
        if (b < 12 || b >= 65) {
            r = r * 0.5;
        }
        return r;
    }
}
`,
    hint: '`static final double PRECO_KM = 0.12;` e assim com as outras. Lembre-se de mudar também a chamada no `main`.',
    solution: java`
import java.util.Scanner;

public class Main {
    static final double PRECO_KM = 0.12;
    static final int IDADE_INFANTIL = 12;
    static final int IDADE_IDOSO = 65;
    static final double DESCONTO = 0.5;

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int km = teclado.nextInt();
        int idade = teclado.nextInt();
        System.out.printf("%.2f%n", precoPassagem(km, idade));
    }

    static double precoPassagem(int quilometros, int idade) {
        double preco = quilometros * PRECO_KM;
        if (idade < IDADE_INFANTIL || idade >= IDADE_IDOSO) {
            preco = preco * DESCONTO;
        }
        return preco;
    }
}
`,
    require: [
      { pattern: 'static\\s+double\\s+precoPassagem\\s*\\(\\s*int\\s+quilometros\\s*,\\s*int\\s+idade\\s*\\)', message: 'Renomeie o método para `precoPassagem(int quilometros, int idade)`.' },
      { pattern: 'static\\s+final\\s+double\\s+PRECO_KM', message: 'Declare a constante `PRECO_KM`.' },
      { pattern: 'static\\s+final\\s+int\\s+IDADE_INFANTIL', message: 'Declare a constante `IDADE_INFANTIL`.' },
      { pattern: 'static\\s+final\\s+int\\s+IDADE_IDOSO', message: 'Declare a constante `IDADE_IDOSO`.' },
      { pattern: 'static\\s+final\\s+double\\s+DESCONTO', message: 'Declare a constante `DESCONTO`.' },
    ],
    forbid: [{ pattern: 'precoPassagem\\s*\\([^)]*\\)\\s*\\{[^}]*(0\\.12|0\\.5|\\b12\\b|\\b65\\b)', message: 'Dentro do método não devem sobrar números mágicos: use as constantes.' }],
    tests: [
      { name: 'Infantil', stdin: '100 8\n', expected: '6,00\n' },
      { name: 'Adulto', stdin: '250 30\n', expected: '30,00\n' },
      { name: 'Idoso no limite', stdin: '50 65\n', expected: '3,00\n' },
      { name: 'Limite infantil', stdin: '10 12\n', expected: '1,20\n' },
    ],
  },
  {
    id: 'refactor-3',
    type: 'quiz',
    title: 'O que é refatorar',
    prompt: 'Qual destas mudanças é uma refatoração?',
    options: [
      'Corrigir um cálculo que dava um resultado errado',
      'Acrescentar a opção de exportar para PDF',
      'Dividir um método longo em três métodos menores, sem mudar o que ele faz',
      'Mudar a cor dos botões a pedido do cliente',
    ],
    answer: 2,
    explanation: 'Refatorar melhora a estrutura sem alterar o comportamento observável.',
  },
  {
    id: 'refactor-4',
    type: 'quiz',
    title: 'Identificar o mau cheiro',
    prompt: 'Em uma classe aparece `if (tipo == 3) { preco = preco * 0.85; }`. Que mau cheiro se detecta?',
    options: ['Código morto', 'Números mágicos', 'Classe grande', 'Generalidade especulativa'],
    answer: 1,
    explanation: 'O que é o tipo 3? O que é 0,85? Deveriam ser constantes com nome, ou um `enum`.',
  },
  {
    id: 'refactor-5',
    type: 'quiz',
    title: 'A rede de segurança',
    prompt: 'O que é imprescindível ter antes de refatorar um código?',
    options: ['Um diagrama UML', 'Testes automáticos que passem', 'Permissão do cliente', 'Uma cópia impressa do código'],
    answer: 1,
    explanation: 'Os testes confirmam que o comportamento não mudou depois de cada passo.',
  },
  {
    id: 'refactor-6',
    type: 'quiz',
    title: 'Dívida técnica',
    prompt: 'O que é a dívida técnica?',
    options: [
      'O dinheiro devido aos fornecedores de software',
      'O custo futuro dos atalhos e das más soluções tomados para ir mais rápido, que encarecem cada mudança',
      'As licenças ainda não pagas',
      'O tempo que falta para terminar o projeto',
    ],
    answer: 1,
    explanation: 'Como uma dívida, gera juros até ser «paga» com refatoração.',
  },
];
