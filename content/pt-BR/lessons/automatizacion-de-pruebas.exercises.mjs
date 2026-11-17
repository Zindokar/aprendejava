import { java } from '../../_helpers.mjs';

const RELATORIO = `<testsuites>
  <testsuite name="CalculadoraTest">
    <testcase name="somaDoisPositivos"/>
    <testcase name="somaComNegativo">
      <failure message="esperado -1 mas foi 5"/>
    </testcase>
    <testcase name="dividirPorZero"/>
  </testsuite>
  <testsuite name="AgendaTest">
    <testcase name="buscarContato"/>
    <testcase name="apagarInexistente">
      <error message="NullPointerException"/>
    </testcase>
    <testcase name="exportar">
      <skipped/>
    </testcase>
  </testsuite>
</testsuites>
`;

export default [
  {
    id: 'automatizar-1',
    type: 'code',
    title: 'Resumir um relatório de testes',
    prompt:
      'Um servidor de integração contínua gera um relatório de testes em XML. Leia-o com DOM (UT9 de Programação) e mostre, para cada `<testcase>` que **não** tenha passado, a sua suíte, o seu nome, o tipo (`FALHA` se contém `<failure>`, `ERRO` se contém `<error>`) e a mensagem. Os que contêm `<skipped>` não passaram, mas também não falharam: não são listados. No final, o resumo no formato do exemplo e `VERDE` ou `VERMELHO` conforme haja ou não falhas e erros.\n\nPara a entrada:\n\n```xml\n' + RELATORIO + '```\n\nA saída é:\n\n```text\nFALHA CalculadoraTest.somaComNegativo: esperado -1 mas foi 5\nERRO AgendaTest.apagarInexistente: NullPointerException\nTotal: 6, passaram: 3, falhas: 1, erros: 1, ignorados: 1\nVERMELHO\n```',
    starter: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList casos = doc.getElementsByTagName("testcase");

    }
}
`,
    hint: 'Para cada `testcase`, verifique `caso.getElementsByTagName("failure").getLength() > 0` (e o mesmo com `error` e `skipped`). A suíte é o pai: `((Element) caso.getParentNode()).getAttribute("name")`.',
    solution: java`
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

public class Main {
    public static void main(String[] args) throws Exception {
        Document doc = DocumentBuilderFactory.newInstance().newDocumentBuilder().parse(System.in);
        NodeList casos = doc.getElementsByTagName("testcase");

        int falhas = 0, erros = 0, ignorados = 0;
        for (int i = 0; i < casos.getLength(); i++) {
            Element caso = (Element) casos.item(i);
            String nome = ((Element) caso.getParentNode()).getAttribute("name") + "." + caso.getAttribute("name");
            NodeList f = caso.getElementsByTagName("failure");
            NodeList e = caso.getElementsByTagName("error");
            if (f.getLength() > 0) {
                falhas++;
                System.out.println("FALHA " + nome + ": " + ((Element) f.item(0)).getAttribute("message"));
            } else if (e.getLength() > 0) {
                erros++;
                System.out.println("ERRO " + nome + ": " + ((Element) e.item(0)).getAttribute("message"));
            } else if (caso.getElementsByTagName("skipped").getLength() > 0) {
                ignorados++;
            }
        }
        int total = casos.getLength();
        int passaram = total - falhas - erros - ignorados;
        System.out.println("Total: " + total + ", passaram: " + passaram + ", falhas: " + falhas
                + ", erros: " + erros + ", ignorados: " + ignorados);
        System.out.println(falhas + erros == 0 ? "VERDE" : "VERMELHO");
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: RELATORIO, expected: 'FALHA CalculadoraTest.somaComNegativo: esperado -1 mas foi 5\nERRO AgendaTest.apagarInexistente: NullPointerException\nTotal: 6, passaram: 3, falhas: 1, erros: 1, ignorados: 1\nVERMELHO\n' },
      {
        name: 'Tudo verde',
        stdin: '<testsuites><testsuite name="A"><testcase name="x"/><testcase name="y"/></testsuite></testsuites>\n',
        expected: 'Total: 2, passaram: 2, falhas: 0, erros: 0, ignorados: 0\nVERDE\n',
      },
    ],
  },
  {
    id: 'automatizar-2',
    type: 'quiz',
    title: 'Integração contínua',
    prompt: 'O que faz um sistema de integração contínua?',
    options: [
      'Escreve os testes automaticamente',
      'Cada vez que se envia código ao repositório, compila-o e executa os testes, e avisa se algo falhar',
      'Substitui os testes unitários',
      'Une os branches do Git sem conflitos',
    ],
    answer: 1,
    explanation: 'Detectar a falha minutos depois da mudança que a causou torna muito mais fácil corrigi-la.',
  },
  {
    id: 'automatizar-3',
    type: 'quiz',
    title: 'Falha ou erro',
    prompt: 'Em um relatório do JUnit, que diferença há entre um *failure* e um *error*?',
    options: [
      'Nenhuma',
      '*Failure*: uma asserção não é cumprida; *error*: uma exceção inesperada é lançada durante o teste',
      '*Failure*: o teste não compila; *error*: demora demais',
      'O *failure* é produzido pelo programador e o *error*, pelo cliente',
    ],
    answer: 1,
    explanation: 'Os dois deixam o teste vermelho, mas indicam problemas diferentes.',
  },
  {
    id: 'automatizar-4',
    type: 'quiz',
    title: 'Plano de testes',
    prompt: 'Que documento descreve o que será testado, com que estratégia, recursos e cronograma, e quando os testes serão dados por terminados?',
    options: ['O relatório de incidentes', 'O plano de testes', 'O registro de execução', 'O manual do usuário'],
    answer: 1,
    explanation: 'O plano de testes é redigido no início e guia todo o processo.',
  },
  {
    id: 'automatizar-5',
    type: 'quiz',
    title: 'Relatório de incidente',
    prompt: 'O que é mais importante em um relatório de incidente?',
    options: [
      'Que seja curto',
      'Que permita reproduzir a falha: passos, dados, resultado esperado e obtido',
      'Que proponha a solução',
      'Que indique quem tem a culpa',
    ],
    answer: 1,
    explanation: 'Se ninguém consegue reproduzir a falha, ninguém consegue corrigi-la nem verificar que foi corrigida.',
  },
  {
    id: 'automatizar-6',
    type: 'quiz',
    title: 'Testes instáveis',
    prompt: 'Um teste falha de vez em quando sem que o código tenha mudado. O que convém fazer?',
    options: [
      'Ignorá-lo quando falhar',
      'Apagá-lo',
      'Investigar de que ele depende (hora, ordem, rede…) e torná-lo determinístico',
      'Executá-lo várias vezes até passar',
    ],
    answer: 2,
    explanation: 'Os testes instáveis ensinam a equipe a ignorar o vermelho, e então deixam de servir.',
  },
];
