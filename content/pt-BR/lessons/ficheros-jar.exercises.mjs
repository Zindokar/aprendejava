import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'jar-1',
    type: 'code',
    title: 'Empacotar com manifesto',
    prompt:
      'Crie o arquivo `app.jar` com um **manifesto** cuja classe principal (`Main-Class`) seja a lida na primeira linha da entrada, e com uma entrada (arquivo) para cada um dos nomes da segunda linha; o conteúdo de cada arquivo é o seu próprio nome. O programa (já escrito) abre o JAR e mostra o que ele contém.\n\nPara a entrada:\n\n```text\nes.aleprofe.Jogo\nlogo.txt config.properties\n```\n\nA saída é:\n\n```text\nMain-Class: es.aleprofe.Jogo\nMETA-INF/MANIFEST.MF\nlogo.txt\nconfig.properties\n```',
    starter: java`
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String classePrincipal = teclado.nextLine().trim();
        String[] arquivos = teclado.nextLine().trim().split(" ");

        // Crie app.jar

        try (JarFile jar = new JarFile("app.jar")) {
            System.out.println("Main-Class: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println(e.getName()));
        }
    }
}
`,
    hint: 'Crie um `Manifest`, defina `Attributes.Name.MANIFEST_VERSION` como `"1.0"` e `Attributes.Name.MAIN_CLASS` como a classe. Com `new JarOutputStream(new FileOutputStream("app.jar"), manifesto)`, para cada arquivo: `putNextEntry(new JarEntry(nome))`, `write(...)` e `closeEntry()`.',
    solution: java`
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String classePrincipal = teclado.nextLine().trim();
        String[] arquivos = teclado.nextLine().trim().split(" ");

        Manifest manifesto = new Manifest();
        manifesto.getMainAttributes().put(Attributes.Name.MANIFEST_VERSION, "1.0");
        manifesto.getMainAttributes().put(Attributes.Name.MAIN_CLASS, classePrincipal);
        try (JarOutputStream jar = new JarOutputStream(new FileOutputStream("app.jar"), manifesto)) {
            for (String a : arquivos) {
                jar.putNextEntry(new JarEntry(a));
                jar.write(a.getBytes(StandardCharsets.UTF_8));
                jar.closeEntry();
            }
        }

        try (JarFile jar = new JarFile("app.jar")) {
            System.out.println("Main-Class: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println(e.getName()));
        }
    }
}
`,
    require: [{ pattern: 'MAIN_CLASS', message: 'Indique a classe principal no manifesto com `Attributes.Name.MAIN_CLASS`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'es.aleprofe.Jogo\nlogo.txt config.properties\n', expected: 'Main-Class: es.aleprofe.Jogo\nMETA-INF/MANIFEST.MF\nlogo.txt\nconfig.properties\n' },
      { name: 'Um arquivo', stdin: 'Main\nleiame.md\n', expected: 'Main-Class: Main\nMETA-INF/MANIFEST.MF\nleiame.md\n' },
    ],
  },
  {
    id: 'jar-2',
    type: 'quiz',
    title: 'O que é um JAR',
    prompt: 'O que é, tecnicamente, um arquivo `.jar`?',
    options: ['Um executável nativo do Windows', 'Um arquivo ZIP com classes, recursos e um manifesto', 'Um arquivo de texto com o código-fonte', 'Uma imagem de disco'],
    answer: 1,
    explanation: 'Por isso ele pode ser aberto com qualquer descompactador.',
  },
  {
    id: 'jar-3',
    type: 'quiz',
    title: 'JAR executável',
    prompt: 'Ao executar `java -jar agenda.jar` aparece `no main manifest attribute`. O que está faltando?',
    options: ['O JDK', 'A linha `Main-Class` no manifesto', 'As dependências', 'O código-fonte dentro do JAR'],
    answer: 1,
    explanation: 'Sem `Main-Class`, a JVM não sabe qual classe executar: o JAR é só uma biblioteca.',
  },
  {
    id: 'jar-4',
    type: 'quiz',
    title: 'Fat JAR',
    prompt: 'O que é um *fat JAR*?',
    options: [
      'Um JAR compactado ao máximo',
      'Um único JAR que inclui as classes do aplicativo e as de todas as suas dependências',
      'Um JAR com o código-fonte',
      'Um JAR que só funciona em servidores',
    ],
    answer: 1,
    explanation: 'Distribui-se um único arquivo que funciona sem precisar gerenciar as bibliotecas à parte.',
  },
  {
    id: 'jar-5',
    type: 'quiz',
    title: 'Instaladores nativos',
    prompt: 'Você quer distribuir o seu aplicativo como um instalador `.msi` do Windows que não obrigue o usuário a instalar o Java. Que ferramenta do JDK você usa?',
    options: ['`javac`', '`javadoc`', '`jpackage`', '`jar`'],
    answer: 2,
    explanation: 'O `jpackage` gera instaladores nativos que incluem o seu próprio ambiente de execução.',
  },
  {
    id: 'jar-6',
    type: 'quiz',
    title: 'Dependências que faltam',
    prompt: 'O JAR inicia, mas ao chegar a certa parte falha com `NoClassDefFoundError: com/google/gson/Gson`. O que está acontecendo?',
    options: [
      'O código tem um erro de sintaxe',
      'Falta a biblioteca Gson no classpath ao executar',
      'A versão do Java é nova demais',
      'O manifesto não tem `Main-Class`',
    ],
    answer: 1,
    explanation: 'Compilou porque a biblioteca estava disponível ao compilar, mas não foi incluída ao distribuir.',
  },
];
