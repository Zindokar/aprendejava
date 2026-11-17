import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'plugins-1',
    type: 'code',
    title: 'Ler um .editorconfig',
    prompt:
      'O arquivo `.editorconfig` tem seções entre colchetes (`[*.java]`) e, abaixo delas, linhas `chave = valor`. As linhas vazias e as que começam com `#` são ignoradas. Leia o arquivo da entrada e mostre o valor de `indent_size` para a seção `[*.java]`. Se ele não aparecer, mostre `não definido`.\n\nPara a entrada:\n\n```text\nroot = true\n\n[*]\ncharset = utf-8\nindent_size = 2\n\n[*.java]\n# Java com 4 espaços\nindent_size = 4\n```\n\nA saída é:\n\n```text\n4\n```',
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
    hint: 'Guarde em uma variável a seção atual (quando a linha começar com `[`). Se a seção for `[*.java]` e a linha for `indent_size = …`, fique com o que vem depois do `=`, com `trim()`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String secao = "";
        String valor = "não definido";
        String linha;
        while ((linha = in.readLine()) != null) {
            linha = linha.trim();
            if (linha.isEmpty() || linha.startsWith("#")) {
                continue;
            }
            if (linha.startsWith("[")) {
                secao = linha;
            } else if (secao.equals("[*.java]")) {
                String[] partes = linha.split("=", 2);
                if (partes.length == 2 && partes[0].trim().equals("indent_size")) {
                    valor = partes[1].trim();
                }
            }
        }
        System.out.println(valor);
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'root = true\n\n[*]\ncharset = utf-8\nindent_size = 2\n\n[*.java]\n# Java com 4 espaços\nindent_size = 4\n', expected: '4\n' },
      { name: 'Só na seção geral', stdin: '[*]\nindent_size = 2\n[*.md]\nindent_size = 3\n', expected: 'não definido\n' },
      { name: 'Sem espaços', stdin: '[*.java]\nindent_size=8\n', expected: '8\n' },
    ],
  },
  {
    id: 'plugins-2',
    type: 'quiz',
    title: 'Para que um plugin',
    prompt: 'Você quer que a IDE avise, enquanto você digita, sobre possíveis erros e código que não segue boas práticas. Que tipo de plugin você instala?',
    options: ['Um tema visual', 'Um analisador de código como SonarLint ou Checkstyle', 'Um plugin de Markdown', 'Um cliente de banco de dados'],
    answer: 1,
    explanation: 'Os analisadores estáticos revisam o código sem executá-lo; você os verá na UT4.',
  },
  {
    id: 'plugins-3',
    type: 'quiz',
    title: 'Fontes para programar',
    prompt: 'Por que se usam fontes monoespaçadas no editor de código?',
    options: [
      'Porque ocupam menos memória',
      'Porque todas as letras ocupam o mesmo espaço, o código fica alinhado e caracteres parecidos são mais bem distinguidos',
      'Porque são as únicas que aceitam acentos',
      'Porque o compilador exige',
    ],
    answer: 1,
    explanation: 'Fontes como JetBrains Mono ou Consolas facilitam a leitura do código.',
  },
  {
    id: 'plugins-4',
    type: 'quiz',
    title: 'Configuração compartilhada',
    prompt: 'Qual destas opções deveria ser **igual para toda a equipe** e guardada no repositório?',
    options: ['O tema de cores', 'O tamanho da fonte', 'A indentação e a codificação dos arquivos', 'Os atalhos de teclado'],
    answer: 2,
    explanation: 'O que afeta o código é compartilhado (por exemplo, com `.editorconfig`); o resto é preferência pessoal.',
  },
  {
    id: 'plugins-5',
    type: 'quiz',
    title: 'Codificação',
    prompt: 'Que codificação de caracteres se recomenda configurar para os arquivos do projeto?',
    options: ['ASCII', 'ISO-8859-1', 'UTF-8', 'A que cada computador tiver'],
    answer: 2,
    explanation: 'O UTF-8 representa todos os caracteres e é o padrão atual; usar a de cada computador corrompe os acentos ao compartilhar.',
  },
  {
    id: 'plugins-6',
    type: 'quiz',
    title: 'Segurança',
    prompt: 'Que precaução é preciso ter com os plugins da IDE?',
    options: [
      'Nenhuma: eles não podem fazer nada fora da IDE',
      'Instalá-los só de fontes confiáveis, porque têm acesso ao código e ao sistema',
      'Instalar todos os possíveis para ter mais funções',
      'Atualizá-los só uma vez por ano',
    ],
    answer: 1,
    explanation: 'Um plugin é executado com as suas permissões. Além disso, quanto menos plugins, mais ágil fica a IDE.',
  },
];
