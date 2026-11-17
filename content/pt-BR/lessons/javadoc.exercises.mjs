import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'javadoc-1',
    type: 'code',
    title: 'Documentar um método',
    prompt:
      'Escreva o comentário **Javadoc** do método `calcularDigito`, logo acima dele, com:\n\n- Uma frase de resumo.\n- Um `@param` para `numero`.\n- Um `@return` que diga o que ele devolve.\n- Um `@throws IllegalArgumentException` que indique quando ela é lançada.\n\nO programa já funciona: não mude o código, só documente-o.\n\nPara a entrada `123456789`:\n\n```text\n123456789-0\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();
        System.out.println(numero + "-" + calcularDigito(numero));
    }

    static int calcularDigito(int numero) {
        if (numero < 0 || numero > 999_999_999) {
            throw new IllegalArgumentException("Base do CPF fora do intervalo");
        }
        String base = String.format("%09d", numero);
        int soma = 0;
        for (int i = 0; i < 9; i++) {
            soma += (base.charAt(i) - '0') * (10 - i);
        }
        int resto = soma % 11;
        return resto < 2 ? 0 : 11 - resto;
    }
}
`,
    hint: 'Comece com `/**`, uma linha por tag começando com ` * `, e feche com ` */`. Por exemplo: ` * @param numero os 9 primeiros dígitos do CPF, entre 0 e 999 999 999`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero = teclado.nextInt();
        System.out.println(numero + "-" + calcularDigito(numero));
    }

    /**
     * Calcula o primeiro dígito verificador de um CPF.
     *
     * @param numero os 9 primeiros dígitos do CPF, entre 0 e 999 999 999
     * @return o dígito verificador, de 0 a 9
     * @throws IllegalArgumentException se o número estiver fora do intervalo
     */
    static int calcularDigito(int numero) {
        if (numero < 0 || numero > 999_999_999) {
            throw new IllegalArgumentException("Base do CPF fora do intervalo");
        }
        String base = String.format("%09d", numero);
        int soma = 0;
        for (int i = 0; i < 9; i++) {
            soma += (base.charAt(i) - '0') * (10 - i);
        }
        int resto = soma % 11;
        return resto < 2 ? 0 : 11 - resto;
    }
}
`,
    require: [
      { pattern: '/\\*\\*[\\s\\S]*?\\*/\\s*static\\s+int\\s+calcularDigito', message: 'Escreva um comentário `/** ... */` logo acima de `calcularDigito`.', raw: true },
      { pattern: '@param\\s+numero\\s+\\S', message: 'Documente o parâmetro com `@param numero ...`.', raw: true },
      { pattern: '@return\\s+\\S', message: 'Documente o valor devolvido com `@return ...`.', raw: true },
      { pattern: '@throws\\s+IllegalArgumentException\\s+\\S', message: 'Documente a exceção com `@throws IllegalArgumentException ...`.', raw: true },
    ],
    tests: [
      { name: 'Exemplo', stdin: '123456789\n', expected: '123456789-0\n' },
      { name: 'Outro', stdin: '7\n', expected: '7-8\n' },
    ],
  },
  {
    id: 'javadoc-2',
    type: 'code',
    title: 'Verificar a documentação',
    prompt:
      'Escreva um verificador de documentação, como os que os analisadores de código incluem. Leia da entrada o código de **um** método com o seu comentário Javadoc e verifique se há um `@param` para cada parâmetro do método. Mostre os parâmetros não documentados, em ordem, com `Falta @param nome`, ou `Documentação completa` se não faltar nenhum.\n\nPara simplificar: o cabeçalho do método é a primeira linha que contém `(` e não começa com `*` nem com `/`, e os parâmetros são separados por vírgulas, cada um com o seu tipo e o seu nome (`int a`).\n\nPara a entrada:\n\n```text\n/**\n * Calcula o preço final.\n * @param preco preço sem imposto\n */\npublic double precoFinal(double preco, int unidades, boolean vip) {\n```\n\nA saída é:\n\n```text\nFalta @param unidades\nFalta @param vip\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> documentados = new ArrayList<>();
        String cabecalho = null;

        String linha;
        while ((linha = in.readLine()) != null) {
            String l = linha.trim();
            // Complete: recolha os @param e localize o cabeçalho

        }

        // Complete: extraia os parâmetros do cabeçalho e compare

    }
}
`,
    hint: 'Se a linha contém `@param`, o nome é a palavra seguinte: `l.split("\\\\s+")` e procure a posição de `@param`. Os parâmetros estão entre `(` e `)`: separe-os por vírgulas e fique com a última palavra de cada um.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> documentados = new ArrayList<>();
        String cabecalho = null;

        String linha;
        while ((linha = in.readLine()) != null) {
            String l = linha.trim();
            if (l.contains("@param")) {
                String[] palavras = l.split("\\s+");
                for (int i = 0; i < palavras.length - 1; i++) {
                    if (palavras[i].equals("@param")) {
                        documentados.add(palavras[i + 1]);
                    }
                }
            } else if (cabecalho == null && l.contains("(") && !l.startsWith("*") && !l.startsWith("/")) {
                cabecalho = l;
            }
        }

        String dentro = cabecalho.substring(cabecalho.indexOf('(') + 1, cabecalho.indexOf(')')).trim();
        boolean completa = true;
        if (!dentro.isEmpty()) {
            for (String p : dentro.split(",")) {
                String[] partes = p.trim().split("\\s+");
                String nome = partes[partes.length - 1];
                if (!documentados.contains(nome)) {
                    System.out.println("Falta @param " + nome);
                    completa = false;
                }
            }
        }
        if (completa) {
            System.out.println("Documentação completa");
        }
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: '/**\n * Calcula o preço final.\n * @param preco preço sem imposto\n */\npublic double precoFinal(double preco, int unidades, boolean vip) {\n',
        expected: 'Falta @param unidades\nFalta @param vip\n',
      },
      {
        name: 'Completa',
        stdin: '/**\n * Soma.\n * @param a primeiro\n * @param b segundo\n * @return a soma\n */\nint somar(int a, int b) {\n',
        expected: 'Documentação completa\n',
      },
      { name: 'Sem parâmetros', stdin: '/** Cumprimenta. */\nvoid cumprimentar() {\n', expected: 'Documentação completa\n' },
    ],
  },
  {
    id: 'javadoc-3',
    type: 'quiz',
    title: 'Comentário de documentação',
    prompt: 'Que comentário a ferramenta `javadoc` processa?',
    options: ['`// texto`', '`/* texto */`', '`/** texto */`', '`# texto`'],
    answer: 2,
    explanation: 'Só os que começam com `/**`, colocados logo antes do que documentam.',
  },
  {
    id: 'javadoc-4',
    type: 'quiz',
    title: 'Tags',
    prompt: 'Que tag do Javadoc descreve uma exceção que um método pode lançar?',
    options: ['`@return`', '`@exception` ou `@throws`', '`@error`', '`@see`'],
    answer: 1,
    explanation: '`@throws` (e o seu sinônimo antigo `@exception`) indica o tipo de exceção e quando ela é lançada.',
  },
  {
    id: 'javadoc-5',
    type: 'quiz',
    title: 'A primeira frase',
    prompt: 'Que papel tem a primeira frase de um comentário Javadoc?',
    options: [
      'Nenhum especial',
      'É o resumo: aparece nas listas da documentação e nas sugestões da IDE',
      'Indica o autor',
      'É ignorada ao gerar a documentação',
    ],
    answer: 1,
    explanation: 'Por isso ela deve ser breve, completa e terminar em ponto.',
  },
  {
    id: 'javadoc-6',
    type: 'quiz',
    title: 'O que documentar',
    prompt: 'Que elementos de uma classe é mais importante documentar com Javadoc?',
    options: [
      'As variáveis locais',
      'Os elementos `public` e `protected`, que outras classes vão usar',
      'Só os `private`',
      'Apenas o método `main`',
    ],
    answer: 1,
    explanation: 'São a interface da classe: quem a usa precisa saber como eles funcionam sem ler o seu código.',
  },
];
