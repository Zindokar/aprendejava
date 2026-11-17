import { java } from '../../_helpers.mjs';

const POM = `<project>
  <groupId>es.aleprofe</groupId>
  <artifactId>agenda</artifactId>
  <version>1.0.0</version>
  <dependencies>
    <dependency>
      <groupId>com.google.code.gson</groupId>
      <artifactId>gson</artifactId>
      <version>2.11.0</version>
    </dependency>
    <dependency>
      <groupId>org.junit.jupiter</groupId>
      <artifactId>junit-jupiter</artifactId>
      <version>5.11.0</version>
      <scope>test</scope>
    </dependency>
  </dependencies>
</project>
`;

export default [
  {
    id: 'maven-1',
    type: 'code',
    title: 'Ler um pom.xml',
    prompt:
      'Use o que você aprendeu de XML na UT9 de Programação: o programa recebe um `pom.xml` pela entrada padrão. Mostre as coordenadas do projeto (`groupId:artifactId:version`) e, depois, cada dependência com o mesmo formato e o seu escopo entre colchetes (`compile` se ela não tiver `<scope>`).\n\nAtenção: as tags `<groupId>` também aparecem dentro das dependências. Para as do projeto, procure os **filhos diretos** do elemento raiz.\n\nPara a entrada:\n\n```xml\n' + POM + '```\n\nA saída é:\n\n```text\nProjeto: es.aleprofe:agenda:1.0.0\ncom.google.code.gson:gson:2.11.0 [compile]\norg.junit.jupiter:junit-jupiter:5.11.0 [test]\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        Element raiz = doc.getDocumentElement();

    }

    // Devolve o texto do primeiro filho DIRETO de pai com esse nome, ou null
    static String filho(Element pai, String nome) {
        NodeList filhos = pai.getChildNodes();
        for (int i = 0; i < filhos.getLength(); i++) {
            Node n = filhos.item(i);
            if (n.getNodeType() == Node.ELEMENT_NODE && n.getNodeName().equals(nome)) {
                return n.getTextContent().trim();
            }
        }
        return null;
    }
}
`,
    hint: 'O método `filho` já está pronto: use-o com a raiz para as coordenadas do projeto, e com cada elemento de `doc.getElementsByTagName("dependency")` para as dependências.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        Element raiz = doc.getDocumentElement();

        System.out.println("Projeto: " + filho(raiz, "groupId") + ":" + filho(raiz, "artifactId") + ":" + filho(raiz, "version"));

        NodeList deps = doc.getElementsByTagName("dependency");
        for (int i = 0; i < deps.getLength(); i++) {
            Element d = (Element) deps.item(i);
            String scope = filho(d, "scope");
            System.out.println(filho(d, "groupId") + ":" + filho(d, "artifactId") + ":" + filho(d, "version")
                    + " [" + (scope == null ? "compile" : scope) + "]");
        }
    }

    static String filho(Element pai, String nome) {
        NodeList filhos = pai.getChildNodes();
        for (int i = 0; i < filhos.getLength(); i++) {
            Node n = filhos.item(i);
            if (n.getNodeType() == Node.ELEMENT_NODE && n.getNodeName().equals(nome)) {
                return n.getTextContent().trim();
            }
        }
        return null;
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: POM, expected: 'Projeto: es.aleprofe:agenda:1.0.0\ncom.google.code.gson:gson:2.11.0 [compile]\norg.junit.jupiter:junit-jupiter:5.11.0 [test]\n' },
      { name: 'Sem dependências', stdin: '<project><groupId>a</groupId><artifactId>b</artifactId><version>0.1</version></project>\n', expected: 'Projeto: a:b:0.1\n' },
    ],
  },
  {
    id: 'maven-2',
    type: 'quiz',
    title: 'Coordenadas',
    prompt: 'Que três dados identificam uma dependência no Maven?',
    options: ['Nome, autor e data', '`groupId`, `artifactId` e `version`', 'Pacote, classe e método', 'URL, usuário e senha'],
    answer: 1,
    explanation: 'São as coordenadas com que qualquer biblioteca é localizada no Maven Central.',
  },
  {
    id: 'maven-3',
    type: 'quiz',
    title: 'Fases',
    prompt: 'O que faz `mvn package`?',
    options: [
      'Só compila',
      'Compila, executa os testes e, se eles passarem, gera o JAR em `target`',
      'Envia o projeto para o Maven Central',
      'Apaga a pasta `target`',
    ],
    answer: 1,
    explanation: 'Ao pedir uma fase, todas as anteriores do ciclo de vida são executadas: validar, compilar, testar e empacotar.',
  },
  {
    id: 'maven-4',
    type: 'quiz',
    title: 'Escopo test',
    prompt: 'Uma dependência tem `<scope>test</scope>`. O que isso significa?',
    options: [
      'Que ela está em testes e pode ter erros',
      'Que ela só é usada para compilar e executar os testes, e não é incluída no aplicativo',
      'Que ela só é baixada se a compilação falhar',
      'Que é preciso instalá-la à mão',
    ],
    answer: 1,
    explanation: 'É o caso do JUnit: o programa final não precisa dele.',
  },
  {
    id: 'maven-5',
    type: 'quiz',
    title: 'Dependências transitivas',
    prompt: 'O seu projeto usa a biblioteca A, que por sua vez precisa da biblioteca B. O que o Maven faz?',
    options: [
      'Dá um erro: é preciso acrescentar B à mão',
      'Baixa também B automaticamente: é uma dependência transitiva',
      'Ignora B',
      'Copia o código de B para dentro de A',
    ],
    answer: 1,
    explanation: 'Resolver as dependências das dependências é uma das grandes vantagens do Maven e do Gradle.',
  },
  {
    id: 'maven-6',
    type: 'quiz',
    title: 'O wrapper',
    prompt: 'Para que serve o *wrapper* (`mvnw`, `gradlew`) incluído em um projeto?',
    options: [
      'Para compactar o projeto',
      'Para usar a versão exata do Maven ou do Gradle de que o projeto precisa, sem tê-la instalada',
      'Para executar o programa sem JVM',
      'Para criptografar o código',
    ],
    answer: 1,
    explanation: 'Garante que toda a equipe e o servidor façam o build com a mesma versão da ferramenta.',
  },
];
