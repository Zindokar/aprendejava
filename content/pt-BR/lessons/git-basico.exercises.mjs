import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'git-1',
    type: 'code',
    title: 'Um .gitignore em miniatura',
    prompt:
      'Implemente uma versão simplificada das regras do `.gitignore`. A entrada tem primeiro as linhas do `.gitignore`, depois uma linha `---` e depois caminhos de arquivos (com `/` como separador). Para cada caminho, mostre `ignorado` ou `versionado`.\n\nRegras a implementar:\n\n- As linhas vazias e as que começam com `#` não contam.\n- `*.ext` ignora qualquer arquivo cujo nome termine em `.ext`, esteja onde estiver.\n- `pasta/` ignora tudo o que estiver dentro de uma pasta com esse nome, em qualquer nível.\n- Qualquer outro padrão ignora os arquivos cujo **nome** (a última parte do caminho) seja exatamente esse.\n\nPara a entrada:\n\n```text\n# gerados\n*.class\ntarget/\n.env\n---\nsrc/Main.java\ntarget/classes/Main.class\nsrc/Main.class\n.env\nconfig/.env\nREADME.md\n```\n\nA saída é:\n\n```text\nsrc/Main.java: versionado\ntarget/classes/Main.class: ignorado\nsrc/Main.class: ignorado\n.env: ignorado\nconfig/.env: ignorado\nREADME.md: versionado\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> padroes = new ArrayList<>();
        String linha;
        while (!(linha = in.readLine()).equals("---")) {
            linha = linha.trim();
            if (!linha.isEmpty() && !linha.startsWith("#")) {
                padroes.add(linha);
            }
        }
        while ((linha = in.readLine()) != null) {
            System.out.println(linha + ": " + (ignorado(linha, padroes) ? "ignorado" : "versionado"));
        }
    }

    static boolean ignorado(String caminho, List<String> padroes) {
        // Complete
        return false;
    }
}
`,
    hint: 'Separe o caminho: `String[] partes = caminho.split("/")`; o nome é a última parte. Para `pasta/`, veja se alguma das partes anteriores à última é igual a `pasta`. Para `*.ext`, `nome.endsWith(padrao.substring(1))`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        List<String> padroes = new ArrayList<>();
        String linha;
        while (!(linha = in.readLine()).equals("---")) {
            linha = linha.trim();
            if (!linha.isEmpty() && !linha.startsWith("#")) {
                padroes.add(linha);
            }
        }
        while ((linha = in.readLine()) != null) {
            System.out.println(linha + ": " + (ignorado(linha, padroes) ? "ignorado" : "versionado"));
        }
    }

    static boolean ignorado(String caminho, List<String> padroes) {
        String[] partes = caminho.split("/");
        String nome = partes[partes.length - 1];
        for (String p : padroes) {
            if (p.startsWith("*.")) {
                if (nome.endsWith(p.substring(1))) return true;
            } else if (p.endsWith("/")) {
                String pasta = p.substring(0, p.length() - 1);
                for (int i = 0; i < partes.length - 1; i++) {
                    if (partes[i].equals(pasta)) return true;
                }
            } else if (nome.equals(p)) {
                return true;
            }
        }
        return false;
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: '# gerados\n*.class\ntarget/\n.env\n---\nsrc/Main.java\ntarget/classes/Main.class\nsrc/Main.class\n.env\nconfig/.env\nREADME.md\n',
        expected: 'src/Main.java: versionado\ntarget/classes/Main.class: ignorado\nsrc/Main.class: ignorado\n.env: ignorado\nconfig/.env: ignorado\nREADME.md: versionado\n',
      },
      {
        name: 'Pasta em qualquer nível, não arquivo com esse nome',
        stdin: 'build/\n---\nmodulo/build/app.jar\nbuild\nsrc/builder/A.java\n',
        expected: 'modulo/build/app.jar: ignorado\nbuild: versionado\nsrc/builder/A.java: versionado\n',
      },
    ],
  },
  {
    id: 'git-2',
    type: 'code',
    title: 'Interpretar o git status',
    prompt:
      'O comando `git status --short` mostra cada arquivo com duas letras: a primeira é o seu estado na **área de preparação** e a segunda no **diretório de trabalho** (`M` modificado, `A` acrescentado, `D` apagado, espaço sem mudanças); `??` significa não rastreado. Leia essa saída e conte quantos arquivos estão **preparados** (primeira letra diferente de espaço e de `?`), quantos têm **mudanças não preparadas** (segunda letra diferente de espaço e de `?`) e quantos estão **não rastreados**. Um arquivo pode contar nos dois primeiros grupos.\n\nPara a entrada:\n\n```text\nM  src/Notas.java\n M src/Aluno.java\nMM src/Main.java\nA  src/Boletim.java\n?? anotacoes.txt\n```\n\nA saída é:\n\n```text\nPreparados: 3\nNão preparados: 2\nNão rastreados: 1\n```',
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
    hint: 'Para cada linha, `char x = linha.charAt(0)` e `char y = linha.charAt(1)`. Se `x == \'?\'`, é não rastreado; senão, conte `x != \' \'` e `y != \' \'` separadamente.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        int preparados = 0, naoPreparados = 0, naoRastreados = 0;
        String linha;
        while ((linha = in.readLine()) != null) {
            if (linha.length() < 3) continue;
            char x = linha.charAt(0);
            char y = linha.charAt(1);
            if (x == '?') {
                naoRastreados++;
            } else {
                if (x != ' ') preparados++;
                if (y != ' ') naoPreparados++;
            }
        }
        System.out.println("Preparados: " + preparados);
        System.out.println("Não preparados: " + naoPreparados);
        System.out.println("Não rastreados: " + naoRastreados);
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: 'M  src/Notas.java\n M src/Aluno.java\nMM src/Main.java\nA  src/Boletim.java\n?? anotacoes.txt\n', expected: 'Preparados: 3\nNão preparados: 2\nNão rastreados: 1\n' },
      { name: 'Apagados', stdin: 'D  antigo.java\n D outro.java\n', expected: 'Preparados: 1\nNão preparados: 1\nNão rastreados: 0\n' },
    ],
  },
  {
    id: 'git-3',
    type: 'quiz',
    title: 'As três áreas',
    prompt: 'Você modificou `Main.java` e executou `git add Main.java`. Onde está a mudança agora?',
    options: ['Só no diretório de trabalho', 'Na área de preparação, pronta para o próximo commit', 'Já no repositório', 'No GitHub'],
    answer: 1,
    explanation: '`git add` prepara a mudança; até o `git commit` ela não passa para o repositório, e até o `git push` não sai do seu computador.',
  },
  {
    id: 'git-4',
    type: 'quiz',
    title: 'Distribuído',
    prompt: 'O que significa o Git ser um sistema de controle de versões **distribuído**?',
    options: [
      'Que ele só funciona em rede',
      'Que cada cópia do repositório contém a história completa do projeto',
      'Que os arquivos são repartidos entre vários servidores',
      'Que ele é gratuito',
    ],
    answer: 1,
    explanation: 'É possível trabalhar sem conexão e qualquer cópia serve de backup.',
  },
  {
    id: 'git-5',
    type: 'quiz',
    title: 'Uma boa mensagem',
    prompt: 'Qual é a melhor mensagem de commit?',
    options: ['`mudanças`', '`ajustes diversos`', '`Corrige a média quando um aluno não tem notas`', '`commit 27`'],
    answer: 2,
    explanation: 'Uma boa mensagem diz o que muda e por quê, para entender a história sem abrir o código.',
  },
  {
    id: 'git-6',
    type: 'quiz',
    title: 'Um segredo na história',
    prompt: 'Você enviou por engano um arquivo com uma senha e, no commit seguinte, o apagou. A senha está segura?',
    options: [
      'Sim: ela não está mais no repositório',
      'Não: ela continua na história do Git e é preciso trocá-la',
      'Sim, se o repositório for privado',
      'Só se ela também for apagada localmente',
    ],
    answer: 1,
    explanation: 'O Git guarda todas as versões. O seguro é trocar a senha e, desde o início, excluir os segredos com `.gitignore`.',
  },
];
