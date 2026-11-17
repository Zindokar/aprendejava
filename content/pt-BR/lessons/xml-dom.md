Muitos programas trocam dados em arquivos de texto com estrutura: configurações, catálogos, notas fiscais eletrônicas, os próprios projetos do Maven. Um dos formatos mais difundidos é o **XML**. O Java já traz o necessário para lê-lo e criá-lo, e a forma mais direta é o **DOM**, que carrega o documento como uma árvore de objetos que se percorre do mesmo jeito que uma coleção.

## Um documento XML

```xml
<?xml version="1.0" encoding="UTF-8"?>
<biblioteca>
    <livro id="1" emprestado="nao">
        <titulo>Dune</titulo>
        <autor>Frank Herbert</autor>
        <paginas>612</paginas>
    </livro>
    <livro id="2" emprestado="sim">
        <titulo>Momo</titulo>
        <autor>Michael Ende</autor>
        <paginas>304</paginas>
    </livro>
</biblioteca>
```

As peças de um XML:

- **Elementos**: uma tag de abertura e outra de fechamento, `<titulo>...</titulo>`. Podem conter texto ou outros elementos.
- **Atributos**: pares `nome="valor"` dentro da tag de abertura: `id="1"`.
- **Elemento raiz**: o único que envolve todos os demais (`<biblioteca>`).
- **Declaração**: a primeira linha, opcional, com a versão e a codificação.

Um XML é **bem formado** se cumpre as regras: um único elemento raiz, toda tag fechada, aninhamento correto (o que se abre dentro se fecha dentro) e valores de atributos entre aspas. Se não for, nenhum programa vai conseguir lê-lo.

## A árvore DOM

**DOM** (*Document Object Model*) representa o documento como uma **árvore de nós**:

```text
Document
└── biblioteca                 (Element)
    ├── livro  id=1            (Element com atributos)
    │   ├── titulo  → "Dune"   (Element com um nó Text dentro)
    │   ├── autor   → "Frank Herbert"
    │   └── paginas → "612"
    └── livro  id=2
        └── ...
```

As classes estão em `org.w3c.dom` (`Document`, `Element`, `Node`, `NodeList`) e em `javax.xml.parsers`, que contém o **analisador** (*parser*) que lê o texto e constrói a árvore.

## Ler um documento

Nestes exemplos o XML está em uma `String` para não depender de arquivos; na unidade de arquivos você vai trocar o texto por um `File` e o resto será igual.

```java-run
import java.io.StringReader;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;
import org.xml.sax.InputSource;

public class Main {
    public static void main(String[] args) throws Exception {
        String xml = """
                <biblioteca>
                    <livro id="1" emprestado="nao">
                        <titulo>Dune</titulo>
                        <paginas>612</paginas>
                    </livro>
                    <livro id="2" emprestado="sim">
                        <titulo>Momo</titulo>
                        <paginas>304</paginas>
                    </livro>
                </biblioteca>
                """;

        // 1. Criar o analisador e construir a árvore
        DocumentBuilder builder = DocumentBuilderFactory.newInstance().newDocumentBuilder();
        Document doc = builder.parse(new InputSource(new StringReader(xml)));

        // 2. Elemento raiz
        Element raiz = doc.getDocumentElement();
        System.out.println("Raiz: " + raiz.getTagName());

        // 3. Todos os elementos <livro>
        NodeList livros = doc.getElementsByTagName("livro");
        for (int i = 0; i < livros.getLength(); i++) {
            Element livro = (Element) livros.item(i);

            String id = livro.getAttribute("id");
            String titulo = livro.getElementsByTagName("titulo").item(0).getTextContent();
            int paginas = Integer.parseInt(livro.getElementsByTagName("paginas").item(0).getTextContent());

            System.out.println(id + ": " + titulo + " (" + paginas + " páginas)");
        }
    }
}
```

O texto entre `"""` é um **bloco de texto** (Java 15+): uma `String` de várias linhas sem precisar escapar as aspas.

Os métodos que você mais vai usar:

| Método | O que devolve |
| --- | --- |
| `doc.getDocumentElement()` | O elemento raiz |
| `elemento.getElementsByTagName("x")` | Todos os descendentes `<x>`, em ordem, como `NodeList` |
| `lista.getLength()`, `lista.item(i)` | Percorrer um `NodeList` (não é uma coleção: não aceita for-each) |
| `elemento.getAttribute("a")` | O valor do atributo, ou `""` se não existir |
| `no.getTextContent()` | Todo o texto que o nó contém |
| `elemento.getTagName()` | O nome da tag |

`item(i)` devolve um `Node`. Como você sabe que é um elemento, ele é convertido para `Element` com um cast para poder usar `getAttribute` e `getElementsByTagName`.

## Nós de texto e espaços

`getElementsByTagName` busca em **todos os níveis** abaixo do elemento. Se você quiser só os filhos diretos, é preciso percorrer `getChildNodes()`, e aí aparece uma surpresa: as quebras de linha e os espaços de indentação entre tags também são nós, do tipo texto. Por isso eles são filtrados por tipo:

```java
NodeList filhos = raiz.getChildNodes();
for (int i = 0; i < filhos.getLength(); i++) {
    if (filhos.item(i).getNodeType() == Node.ELEMENT_NODE) {
        Element filho = (Element) filhos.item(i);
        // ...
    }
}
```

## Criar um documento

O caminho inverso: cria-se um `Document` vazio, fabricam-se os elementos com ele e penduram-se uns nos outros com `appendChild`. Depois, um **`Transformer`** converte a árvore em texto:

```java-run
import java.io.StringWriter;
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
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().newDocument();

        Element raiz = doc.createElement("turma");
        raiz.setAttribute("curso", "DAM");
        doc.appendChild(raiz);

        String[] nomes = { "Ada", "Alan" };
        double[] notas = { 9.5, 7.0 };
        for (int i = 0; i < nomes.length; i++) {
            Element aluno = doc.createElement("aluno");
            aluno.setAttribute("nota", String.valueOf(notas[i]));
            aluno.setTextContent(nomes[i]);
            raiz.appendChild(aluno);
        }

        Transformer t = TransformerFactory.newInstance().newTransformer();
        t.setOutputProperty(OutputKeys.INDENT, "yes");
        t.setOutputProperty(OutputKeys.OMIT_XML_DECLARATION, "yes");

        StringWriter saida = new StringWriter();
        t.transform(new DOMSource(doc), new StreamResult(saida));
        System.out.println(saida);
    }
}
```

| Método | O que faz |
| --- | --- |
| `doc.createElement("x")` | Cria um elemento `<x>` (ainda sem pendurar na árvore) |
| `pai.appendChild(filho)` | Acrescenta-o como último filho |
| `elemento.setAttribute("a", "v")` | Coloca ou muda um atributo |
| `elemento.setTextContent("t")` | Coloca o texto do elemento |
| `pai.removeChild(filho)` | Tira-o da árvore |

Para salvá-lo em disco bastaria trocar o `StringWriter` por `new StreamResult(new File("turma.xml"))`.

## Modificar um documento

Como a árvore está na memória, modificá-la é ler e escrever ao mesmo tempo: localizar os nós, mudar seus atributos ou textos e transformá-la de novo em texto. Por exemplo, marcar todos os livros como devolvidos:

```java
NodeList livros = doc.getElementsByTagName("livro");
for (int i = 0; i < livros.getLength(); i++) {
    ((Element) livros.item(i)).setAttribute("emprestado", "nao");
}
```

## DOM e outras opções

O DOM carrega **o documento inteiro na memória**: é cômodo porque permite ir para frente e para trás e modificá-lo, mas com arquivos enormes consome muita memória. Para esses casos existem **SAX** e **StAX**, que leem o documento de forma sequencial, elemento por elemento, sem construir a árvore. E em projetos reais usam-se com frequência bibliotecas como JAXB ou Jackson, que convertem diretamente entre XML e objetos Java.

> **Atenção:** As exceções dos analisadores XML (`ParserConfigurationException`, `SAXException`, `IOException`) são **checked**. Nestes exemplos elas são declaradas com `throws Exception` no `main` para não distrair; em um programa real, capture-as e avise que o arquivo não é válido.

> **Moka:** Um XML é uma árvore. Se você sabe percorrer a árvore (raiz, filhos, atributos, texto), sabe ler qualquer XML, por mais complicado que pareça.
