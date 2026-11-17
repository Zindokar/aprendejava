import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'analizador-1',
    type: 'code',
    title: 'O seu próprio analisador de estilo',
    prompt:
      'Escreva um pequeno analisador de estilo, como o Checkstyle. Leia código Java linha por linha pela entrada padrão e aplique três regras, mostrando cada aviso no formato `Linha N: mensagem` (uma linha pode ter vários avisos; mostre-os na ordem das regras):\n\n1. Linha com mais de **80** caracteres → `linha longa demais (L caracteres)`.\n2. Linha com uma **tabulação** → `use espaços em vez de tabulações`.\n3. Linha que termina em espaços → `espaços no final da linha`.\n\nNo final, `N avisos`.\n\nPara a entrada (a linha 2 começa com uma tabulação e a 3 termina com dois espaços):\n\n```text\npublic class A {\n\tint x;\n    int y;  \n}\n```\n\nA saída é:\n\n```text\nLinha 2: use espaços em vez de tabulações\nLinha 3: espaços no final da linha\n2 avisos\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Mantenha um contador de linhas e outro de avisos. Para as regras: `linha.length() > 80`, `linha.contains("\\t")` e `linha.endsWith(" ")`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String linha;
        int numero = 0;
        int avisos = 0;
        while ((linha = in.readLine()) != null) {
            numero++;
            if (linha.length() > 80) {
                System.out.println("Linha " + numero + ": linha longa demais (" + linha.length() + " caracteres)");
                avisos++;
            }
            if (linha.contains("\t")) {
                System.out.println("Linha " + numero + ": use espaços em vez de tabulações");
                avisos++;
            }
            if (linha.endsWith(" ")) {
                System.out.println("Linha " + numero + ": espaços no final da linha");
                avisos++;
            }
        }
        System.out.println(avisos + " avisos");
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'public class A {\n\tint x;\n    int y;  \n}\n', expected: 'Linha 2: use espaços em vez de tabulações\nLinha 3: espaços no final da linha\n2 avisos\n' },
      { name: 'Linha longa com tabulação', stdin: '\t' + 'x'.repeat(85) + '\n', expected: 'Linha 1: linha longa demais (86 caracteres)\nLinha 1: use espaços em vez de tabulações\n2 avisos\n' },
      { name: 'Código limpo', stdin: 'class B {\n}\n', expected: '0 avisos\n' },
    ],
  },
  {
    id: 'analizador-2',
    type: 'code',
    title: 'Corrigir os avisos',
    prompt:
      'Um analisador marcou três problemas neste código: ele **compara textos com `==`**, tem um **`catch` vazio** e uma **variável sem uso** (`temporaria`). Corrija-os: use `equals`, faça o `catch` mostrar `Número inválido: ` seguido do texto, e elimine a variável. O comportamento com entradas válidas não deve mudar.\n\nPara a entrada `admin 42`:\n\n```text\nBem-vindo, administrador\nO dobro é 84\n```\n\nPara a entrada `ada x`:\n\n```text\nOlá, ada\nNúmero inválido: x\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String usuario = teclado.next();
        String texto = teclado.next();
        int temporaria = 0;

        if (usuario == "admin") {
            System.out.println("Bem-vindo, administrador");
        } else {
            System.out.println("Olá, " + usuario);
        }

        try {
            System.out.println("O dobro é " + Integer.parseInt(texto) * 2);
        } catch (NumberFormatException e) {
        }
    }
}
`,
    hint: '`usuario.equals("admin")` e, dentro do `catch`, `System.out.println("Número inválido: " + texto);`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String usuario = teclado.next();
        String texto = teclado.next();

        if (usuario.equals("admin")) {
            System.out.println("Bem-vindo, administrador");
        } else {
            System.out.println("Olá, " + usuario);
        }

        try {
            System.out.println("O dobro é " + Integer.parseInt(texto) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Número inválido: " + texto);
        }
    }
}
`,
    forbid: [
      { pattern: '\\btemporaria\\b', message: 'Elimine a variável sem uso `temporaria`.' },
      { pattern: '==\\s*"', message: 'Compare os textos com `equals`.' },
    ],
    tests: [
      { name: 'Administrador', stdin: 'admin 42\n', expected: 'Bem-vindo, administrador\nO dobro é 84\n' },
      { name: 'Número inválido', stdin: 'ada x\n', expected: 'Olá, ada\nNúmero inválido: x\n' },
    ],
  },
  {
    id: 'analizador-3',
    type: 'quiz',
    title: 'Estático',
    prompt: 'O que caracteriza a análise **estática** de código?',
    options: ['Que ela é feita executando o programa', 'Que ela examina o código sem executá-lo', 'Que ela só mede o desempenho', 'Que ela é feita pelo usuário final'],
    answer: 1,
    explanation: 'Os testes e os profilers são análise dinâmica; os analisadores como PMD ou SonarQube, estática.',
  },
  {
    id: 'analizador-4',
    type: 'quiz',
    title: 'Escolher a ferramenta',
    prompt: 'A equipe quer que o build falhe se o código não seguir o guia de estilo do Google. Que ferramenta é a mais indicada?',
    options: ['Checkstyle', 'JUnit', 'JaCoCo', 'Git'],
    answer: 0,
    explanation: 'O Checkstyle verifica as convenções de estilo e pode ser integrado ao Maven ou ao Gradle.',
  },
  {
    id: 'analizador-5',
    type: 'quiz',
    title: 'Barreira de qualidade',
    prompt: 'O que é uma barreira de qualidade (*quality gate*) no SonarQube?',
    options: [
      'Um firewall que protege o servidor',
      'Um conjunto de condições que o código deve cumprir (erros, cobertura, duplicação…) para ser considerado bom',
      'Uma senha para acessar o relatório',
      'O número máximo de linhas de um arquivo',
    ],
    answer: 1,
    explanation: 'Se elas não forem cumpridas, a integração contínua pode bloquear a mesclagem da mudança.',
  },
  {
    id: 'analizador-6',
    type: 'quiz',
    title: 'Falsos positivos',
    prompt: 'O analisador marca um aviso que, depois de revisado, não é um problema real. O que é correto fazer?',
    options: [
      'Desativar essa regra em todo o projeto',
      'Suprimir o aviso só nesse ponto, justificando com um comentário',
      'Desinstalar o analisador',
      'Mudar o código mesmo que ele piore',
    ],
    answer: 1,
    explanation: 'A supressão local e justificada registra a decisão sem perder a regra no resto do código.',
  },
];
