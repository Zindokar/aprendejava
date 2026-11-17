import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'fases-1',
    type: 'code',
    title: 'Implementar um requisito',
    prompt:
      'Implemente exatamente este requisito, incluindo os seus casos-limite:\n\n> **RF-07.** O sistema calculará os dois dígitos verificadores de um CPF a partir dos seus 9 primeiros dígitos (um número entre 0 e 999 999 999, ambos incluídos). O primeiro dígito se calcula multiplicando os 9 dígitos pelos pesos 10, 9, …, 2 e somando; se o resto da soma por 11 for menor que 2, o dígito é 0, e senão é 11 menos o resto. O segundo se calcula igual, sobre os 10 dígitos (os 9 e o primeiro verificador) e com os pesos 11, 10, …, 2. Se o número estiver fora do intervalo, será indicado que ele é inválido.\n\nO `main` lê vários números e mostra, para cada um, o CPF completo no formato `000.000.000-00` (com zeros à esquerda) ou `inválido`.\n\nPara a entrada `3 123456789 7 1000000000`:\n\n```text\n123.456.789-09\n000.000.007-87\ninválido\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            long numero = teclado.nextLong();
            // Complete

        }
    }
}
`,
    hint: 'Com `String base = String.format("%09d", numero)` você tem os 9 dígitos com zeros à esquerda. Escreva um método `digito(String s, int pesoInicial)` que some `(s.charAt(i) - \'0\') * (pesoInicial - i)` e aplique a regra do resto; chame-o com `base` e 10, e depois com `base + d1` e 11.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            long numero = teclado.nextLong();
            if (numero < 0 || numero > 999_999_999) {
                System.out.println("inválido");
            } else {
                String base = String.format("%09d", numero);
                int d1 = digito(base, 10);
                int d2 = digito(base + d1, 11);
                System.out.println(base.substring(0, 3) + "." + base.substring(3, 6) + "."
                        + base.substring(6) + "-" + d1 + d2);
            }
        }
    }

    static int digito(String s, int pesoInicial) {
        int soma = 0;
        for (int i = 0; i < s.length(); i++) {
            soma += (s.charAt(i) - '0') * (pesoInicial - i);
        }
        int resto = soma % 11;
        return resto < 2 ? 0 : 11 - resto;
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '3 123456789 7 1000000000\n', expected: '123.456.789-09\n000.000.007-87\ninválido\n' },
      { name: 'Limites', stdin: '4 0 999999999 111444777 -1\n', expected: '000.000.000-00\n999.999.999-99\n111.444.777-35\ninválido\n' },
    ],
  },
  {
    id: 'fases-2',
    type: 'quiz',
    title: 'Funcional ou não funcional',
    prompt: 'Qual destes é um requisito **não funcional**?',
    options: [
      'O sistema permitirá ao aluno consultar as suas notas',
      'O professor poderá exportar as notas para uma planilha',
      'Qualquer consulta deverá responder em menos de 2 segundos',
      'O sistema calculará a média de cada bimestre',
    ],
    answer: 2,
    explanation: 'Os não funcionais são restrições de qualidade: desempenho, segurança, usabilidade… Os outros descrevem o que o sistema faz.',
  },
  {
    id: 'fases-3',
    type: 'quiz',
    title: 'Ordem das fases',
    prompt: 'Em que fase se decide a arquitetura do sistema, as suas classes e a estrutura do banco de dados?',
    options: ['Análise', 'Projeto', 'Codificação', 'Implantação'],
    answer: 1,
    explanation: 'A análise define o que o sistema deve fazer; o projeto, como ele será construído.',
  },
  {
    id: 'fases-4',
    type: 'quiz',
    title: 'Tipos de manutenção',
    prompt: 'Um aplicativo é modificado porque a legislação tributária mudou. Que tipo de manutenção é essa?',
    options: ['Corretiva', 'Adaptativa', 'Perfectiva', 'Preventiva'],
    answer: 1,
    explanation: 'O software não tinha um erro: ele se adapta a uma mudança do seu ambiente.',
  },
  {
    id: 'fases-5',
    type: 'quiz',
    title: 'Verificar e validar',
    prompt: 'O aplicativo faz exatamente o que diz a especificação, mas o cliente descobre que ele não serve porque a especificação estava mal formulada. O que falhou?',
    options: ['A verificação', 'A validação', 'A compilação', 'A codificação'],
    answer: 1,
    explanation: 'O produto foi construído corretamente (verificado), mas não é o produto correto (não validado).',
  },
  {
    id: 'fases-6',
    type: 'quiz',
    title: 'A fase mais longa',
    prompt: 'Ao longo da vida de um aplicativo, qual fase costuma consumir mais tempo e dinheiro?',
    options: ['Análise', 'Codificação', 'Testes', 'Manutenção'],
    answer: 3,
    explanation: 'Um aplicativo é usado e modificado durante anos; a manutenção costuma superar com folga o desenvolvimento inicial.',
  },
];
