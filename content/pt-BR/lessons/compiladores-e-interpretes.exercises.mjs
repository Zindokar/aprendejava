import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'compilador-1',
    type: 'code',
    title: 'Um analisador léxico em miniatura',
    prompt:
      'A primeira fase de um compilador divide o texto em **tokens**. Escreva um analisador léxico muito simples para expressões aritméticas: percorra a linha caractere por caractere e mostre cada token em uma linha, com o seu tipo:\n\n- Uma sequência de dígitos seguidos é um `NUMERO`.\n- Uma sequência de letras seguidas é um `IDENT` (identificador).\n- `+ - * / ( ) =` são `OPERADOR`.\n- Os espaços são ignorados.\n\nPara a entrada `total = 12*(preco+3)`:\n\n```text\nIDENT total\nOPERADOR =\nNUMERO 12\nOPERADOR *\nOPERADOR (\nIDENT preco\nOPERADOR +\nNUMERO 3\nOPERADOR )\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linha = teclado.nextLine();

    }
}
`,
    hint: 'Use um índice `i`. Se `linha.charAt(i)` for dígito, avance outro índice `j` enquanto continuar havendo dígitos e mostre `linha.substring(i, j)`; o mesmo com as letras (`Character.isLetter`). Se for um operador, mostre-o e avance um.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linha = teclado.nextLine();

        int i = 0;
        while (i < linha.length()) {
            char c = linha.charAt(i);
            if (Character.isDigit(c)) {
                int j = i;
                while (j < linha.length() && Character.isDigit(linha.charAt(j))) {
                    j++;
                }
                System.out.println("NUMERO " + linha.substring(i, j));
                i = j;
            } else if (Character.isLetter(c)) {
                int j = i;
                while (j < linha.length() && Character.isLetter(linha.charAt(j))) {
                    j++;
                }
                System.out.println("IDENT " + linha.substring(i, j));
                i = j;
            } else {
                if ("+-*/()=".indexOf(c) >= 0) {
                    System.out.println("OPERADOR " + c);
                }
                i++;
            }
        }
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'total = 12*(preco+3)\n', expected: 'IDENT total\nOPERADOR =\nNUMERO 12\nOPERADOR *\nOPERADOR (\nIDENT preco\nOPERADOR +\nNUMERO 3\nOPERADOR )\n' },
      { name: 'Sem espaços', stdin: 'a=b/250\n', expected: 'IDENT a\nOPERADOR =\nIDENT b\nOPERADOR /\nNUMERO 250\n' },
      { name: 'Só um número', stdin: '  2025  \n', expected: 'NUMERO 2025\n' },
    ],
  },
  {
    id: 'compilador-2',
    type: 'quiz',
    title: 'Fases do compilador',
    prompt: 'Em que fase do compilador é detectado o erro de `int idade = "vinte";`?',
    options: ['Análise léxica', 'Análise sintática', 'Análise semântica', 'Otimização'],
    answer: 2,
    explanation: 'Os tokens e a estrutura estão corretos; o problema é que os tipos não são compatíveis, e isso é verificado pela análise semântica.',
  },
  {
    id: 'compilador-3',
    type: 'quiz',
    title: 'Compilar ou interpretar',
    prompt: 'Qual é uma vantagem de um **interpretador** em relação a um compilador?',
    options: [
      'O programa é executado mais rápido',
      'Todos os erros são detectados antes de executar',
      'O mesmo código-fonte é executado em qualquer plataforma com interpretador, sem gerar executáveis',
      'Não é preciso ter nada instalado para executar',
    ],
    answer: 2,
    explanation: 'Em troca, a execução é mais lenta e os erros aparecem ao chegar à linha que falha.',
  },
  {
    id: 'compilador-4',
    type: 'quiz',
    title: 'O JIT',
    prompt: 'O que faz o compilador JIT da JVM?',
    options: [
      'Compila o `.java` para `.class`',
      'Traduz para código de máquina nativo, durante a execução, as partes do bytecode mais usadas',
      'Elimina os objetos que não são mais usados',
      'Verifica se o bytecode não foi manipulado',
    ],
    answer: 1,
    explanation: 'A passagem de `.java` para `.class` é feita pelo `javac`; liberar memória, pelo coletor de lixo; verificar, pelo verificador.',
  },
  {
    id: 'compilador-5',
    type: 'quiz',
    title: 'JDK, JRE e JVM',
    prompt: 'O que o **JDK** inclui que o ambiente de execução (JRE) não inclui?',
    options: [
      'A máquina virtual',
      'As bibliotecas padrão',
      'As ferramentas de desenvolvimento, como o compilador `javac`',
      'O coletor de lixo',
    ],
    answer: 2,
    explanation: 'O JDK é o JRE mais as ferramentas para criar programas: `javac`, `jar`, `javadoc`, o depurador…',
  },
  {
    id: 'compilador-6',
    type: 'quiz',
    title: 'Memória em Java',
    prompt: 'Quem libera a memória dos objetos que não são mais usados em um programa Java?',
    options: ['O programador, com `delete`', 'O coletor de lixo da JVM', 'O compilador', 'O sistema operacional ao desligar o computador'],
    answer: 1,
    explanation: 'O *garbage collector* libera automaticamente os objetos para os quais nenhuma referência aponta.',
  },
];
