import { java } from '../../_helpers.mjs';

const BIBLIOTECA = `<biblioteca>
  <livro id="1" emprestado="nao"><titulo>Dune</titulo><paginas>612</paginas></livro>
  <livro id="2" emprestado="sim"><titulo>Momo</titulo><paginas>304</paginas></livro>
  <livro id="3" emprestado="sim"><titulo>Ensaio sobre a cegueira</titulo><paginas>448</paginas></livro>
</biblioteca>
`;

const LOJA = `<loja>
  <produto preco="30" unidades="2">teclado</produto>
  <produto preco="4.5" unidades="10">cabo</produto>
  <produto preco="150" unidades="1">monitor</produto>
</loja>
`;

const LER = java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;
`;

export default [
  {
    id: 'xml-1',
    type: 'code',
    title: 'Os títulos do catálogo',
    prompt:
      'O programa recebe pela entrada padrão um documento XML com livros e já constrói a árvore DOM. Percorra todos os elementos `<titulo>` com `getElementsByTagName` e mostre o seu texto, um por linha.\n\nPara a entrada:\n\n```xml\n' + BIBLIOTECA + '```\n\nA saída é:\n\n```text\nDune\nMomo\nEnsaio sobre a cegueira\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

        // Mostre o texto de cada <titulo>

    }
}
`,
    hint: '`NodeList titulos = doc.getElementsByTagName("titulo");` e um `for` até `titulos.getLength()` imprimindo `titulos.item(i).getTextContent()`.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

        NodeList titulos = doc.getElementsByTagName("titulo");
        for (int i = 0; i < titulos.getLength(); i++) {
            System.out.println(titulos.item(i).getTextContent());
        }
    }
}
`,
    require: [{ pattern: 'getElementsByTagName\\s*\\(\\s*"titulo"\\s*\\)', message: 'Busque os elementos com `getElementsByTagName("titulo")`.' }],
    tests: [
      { name: 'Três livros', stdin: BIBLIOTECA, expected: 'Dune\nMomo\nEnsaio sobre a cegueira\n' },
      { name: 'Sem livros', stdin: '<biblioteca/>\n', expected: '' },
    ],
  },
  {
    id: 'xml-2',
    type: 'code',
    title: 'Livros emprestados',
    prompt:
      'Percorra os elementos `<livro>` e, para os que têm o **atributo** `emprestado="sim"`, mostre o seu `id` e o seu título. No final mostre quantas páginas somam **todos** os livros.\n\nPara a entrada:\n\n```xml\n' + BIBLIOTECA + '```\n\nA saída é:\n\n```text\n2: Momo\n3: Ensaio sobre a cegueira\nPáginas no total: 1364\n```',
    starter: LER + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList livros = doc.getElementsByTagName("livro");

        // Complete

    }
}
`,
    hint: 'Converta cada nó com `Element livro = (Element) livros.item(i);`. O atributo: `livro.getAttribute("emprestado")`. Um filho: `livro.getElementsByTagName("titulo").item(0).getTextContent()`.',
    solution: LER + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList livros = doc.getElementsByTagName("livro");

        int paginas = 0;
        for (int i = 0; i < livros.getLength(); i++) {
            Element livro = (Element) livros.item(i);
            String titulo = livro.getElementsByTagName("titulo").item(0).getTextContent();
            paginas += Integer.parseInt(livro.getElementsByTagName("paginas").item(0).getTextContent());
            if (livro.getAttribute("emprestado").equals("sim")) {
                System.out.println(livro.getAttribute("id") + ": " + titulo);
            }
        }
        System.out.println("Páginas no total: " + paginas);
    }
}
`,
    require: [{ pattern: '\\.\\s*getAttribute\\s*\\(\\s*"emprestado"\\s*\\)', message: 'Leia o atributo com `getAttribute("emprestado")`.' }],
    tests: [
      { name: 'Exemplo', stdin: BIBLIOTECA, expected: '2: Momo\n3: Ensaio sobre a cegueira\nPáginas no total: 1364\n' },
      {
        name: 'Nenhum emprestado',
        stdin: '<biblioteca><livro id="7" emprestado="nao"><titulo>X</titulo><paginas>10</paginas></livro></biblioteca>\n',
        expected: 'Páginas no total: 10\n',
      },
    ],
  },
  {
    id: 'xml-3',
    type: 'code',
    title: 'Valor do estoque',
    prompt:
      'Cada `<produto>` tem os atributos `preco` e `unidades`, e o seu nome como texto. Mostre cada produto com o seu valor (preço × unidades) e, no final, o valor total do estoque. Os preços usam ponto decimal: converta-os com `Double.parseDouble`.\n\nPara a entrada:\n\n```xml\n' + LOJA + '```\n\nA saída é:\n\n```text\nteclado: 60,00\ncabo: 45,00\nmonitor: 150,00\nTotal: 255,00\n```',
    starter: LER + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);

    }
}
`,
    hint: '`double preco = Double.parseDouble(p.getAttribute("preco"));`, `int unidades = Integer.parseInt(p.getAttribute("unidades"));` e o nome com `p.getTextContent()`.',
    solution: LER + java`
public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList produtos = doc.getElementsByTagName("produto");

        double total = 0;
        for (int i = 0; i < produtos.getLength(); i++) {
            Element p = (Element) produtos.item(i);
            double preco = Double.parseDouble(p.getAttribute("preco"));
            int unidades = Integer.parseInt(p.getAttribute("unidades"));
            double valor = preco * unidades;
            total += valor;
            System.out.printf("%s: %.2f%n", p.getTextContent(), valor);
        }
        System.out.printf("Total: %.2f%n", total);
    }
}
`,
    require: [{ pattern: 'getAttribute\\s*\\(\\s*"preco"\\s*\\)', message: 'Leia o atributo `preco`.' }],
    tests: [
      { name: 'Exemplo', stdin: LOJA, expected: 'teclado: 60,00\ncabo: 45,00\nmonitor: 150,00\nTotal: 255,00\n' },
      { name: 'Loja vazia', stdin: '<loja></loja>\n', expected: 'Total: 0,00\n' },
    ],
  },
  {
    id: 'xml-4',
    type: 'code',
    title: 'Gerar um XML',
    prompt:
      'O programa lê alunos no formato `nome nota` e deve construir um documento DOM com esta estrutura (o elemento raiz `<turma>` com um atributo `total` que indica quantos alunos há):\n\n```xml\n<turma total="2"><aluno nota="9">Ada</aluno><aluno nota="7">Alan</aluno></turma>\n```\n\nO código que converte a árvore em texto já está escrito. Complete a construção com `createElement`, `setAttribute`, `setTextContent` e `appendChild`.\n\nPara a entrada `2 Ada 9 Alan 7`, a saída é a linha acima.',
    starter: java`
import java.io.StringWriter;
import java.util.Scanner;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.transform.OutputKeys;
import javax.xml.transform.Transformer;
import javax.xml.transform.TransformerFactory;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.stream.StreamResult;
import org.w3c.dom.Document;
import org.w3c.dom.Element;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().newDocument();

        // Construa a árvore

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");
        StringWriter saida = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(saida));
        System.out.println(saida);
    }
}
`,
    hint: '`Element raiz = doc.createElement("turma"); raiz.setAttribute("total", String.valueOf(n)); doc.appendChild(raiz);` e no laço crie cada `aluno` e pendure-o em `raiz`.',
    solution: java`
import java.io.StringWriter;
import java.util.Scanner;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.transform.OutputKeys;
import javax.xml.transform.Transformer;
import javax.xml.transform.TransformerFactory;
import javax.xml.transform.dom.DOMSource;
import javax.xml.transform.stream.StreamResult;
import org.w3c.dom.Document;
import org.w3c.dom.Element;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().newDocument();

        Element raiz = doc.createElement("turma");
        raiz.setAttribute("total", String.valueOf(n));
        doc.appendChild(raiz);
        for (int i = 0; i < n; i++) {
            Element aluno = doc.createElement("aluno");
            aluno.setTextContent(teclado.next());
            aluno.setAttribute("nota", teclado.next());
            raiz.appendChild(aluno);
        }

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");
        StringWriter saida = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(saida));
        System.out.println(saida);
    }
}
`,
    require: [
      { pattern: 'createElement\\s*\\(\\s*"turma"\\s*\\)', message: 'Crie o elemento raiz `turma`.' },
      { pattern: 'createElement\\s*\\(\\s*"aluno"\\s*\\)', message: 'Crie os elementos `aluno`.' },
      { pattern: '\\.\\s*appendChild\\s*\\(', message: 'Pendure os elementos com `appendChild`.' },
    ],
    tests: [
      { name: 'Dois alunos', stdin: '2 Ada 9 Alan 7\n', expected: '<turma total="2"><aluno nota="9">Ada</aluno><aluno nota="7">Alan</aluno></turma>\n' },
      { name: 'Nenhum', stdin: '0\n', expected: '<turma total="0"/>\n' },
    ],
  },
  {
    id: 'xml-5',
    type: 'quiz',
    title: 'Bem formado',
    prompt: 'Qual destes fragmentos é um XML **bem formado**?',
    options: [
      '`<a><b>texto</a></b>`',
      '`<a id=1>texto</a>`',
      '`<a><b>um</b><b>dois</b></a>`',
      '`<a>um</a><a>dois</a>`',
    ],
    answer: 2,
    explanation: 'O primeiro fecha na ordem errada, o segundo tem o atributo sem aspas e o quarto tem dois elementos raiz.',
  },
  {
    id: 'xml-6',
    type: 'quiz',
    title: 'Como funciona o DOM',
    prompt: 'O que caracteriza o modelo DOM em comparação com SAX ou StAX?',
    options: [
      'Lê o documento elemento por elemento sem guardá-lo',
      'Carrega o documento inteiro na memória como uma árvore que pode ser percorrida e modificada',
      'Só serve para criar documentos, não para lê-los',
      'Converte o XML automaticamente em objetos das suas classes',
    ],
    answer: 1,
    explanation: 'O DOM constrói a árvore completa: é cômodo, mas consome mais memória com documentos grandes.',
  },
];
