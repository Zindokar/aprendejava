import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'instalar-1',
    type: 'code',
    title: 'Pode ser executado aqui?',
    prompt:
      'Cada versão do Java compila bytecode com um número de versão: o Java 8 gera a 52, e cada versão seguinte soma um (Java 9 → 53, …, Java 21 → 65). Uma JVM pode executar classes da **sua mesma versão ou anteriores**.\n\nLeia pares de números: a versão do Java com que uma classe foi **compilada** e a da JVM que a **executa**. Mostre o número de versão do bytecode e se ela pode ser executada (`sim`) ou se ocorreria um `UnsupportedClassVersionError` (`não`).\n\nPara a entrada `3 17 21 21 17 8 11`:\n\n```text\n61 sim\n65 não\n52 sim\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            int compilado = teclado.nextInt();
            int jvm = teclado.nextInt();

        }
    }
}
`,
    hint: 'O número de versão é `compilado + 44`. Pode ser executada se `compilado <= jvm`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        for (int i = 0; i < n; i++) {
            int compilado = teclado.nextInt();
            int jvm = teclado.nextInt();
            System.out.println((compilado + 44) + " " + (compilado <= jvm ? "sim" : "não"));
        }
    }
}
`,
    tests: [
      { name: 'Exemplo', stdin: '3 17 21 21 17 8 11\n', expected: '61 sim\n65 não\n52 sim\n' },
      { name: 'Mesma versão', stdin: '1 25 25\n', expected: '69 sim\n' },
    ],
  },
  {
    id: 'instalar-2',
    type: 'quiz',
    title: 'JAVA_HOME',
    prompt: 'Para que serve a variável de ambiente `JAVA_HOME`?',
    options: [
      'Para guardar os projetos Java',
      'Para indicar a pasta raiz do JDK a ferramentas como Maven ou Gradle',
      'Para definir a pasta pessoal do usuário',
      'Para acelerar a JVM',
    ],
    answer: 1,
    explanation: 'Muitas ferramentas procuram o JDK por meio de `JAVA_HOME`; o `PATH` é o que permite digitar `java` no terminal.',
  },
  {
    id: 'instalar-3',
    type: 'quiz',
    title: 'javac não encontrado',
    prompt: 'No terminal, `java -version` funciona, mas `javac -version` responde que o comando não existe. O que provavelmente está acontecendo?',
    options: [
      'A IDE não está instalada',
      'Há só um ambiente de execução, ou a pasta `bin` do JDK não está no `PATH`',
      'O código tem erros',
      'É preciso reiniciar o Java',
    ],
    answer: 1,
    explanation: 'Para compilar é preciso o JDK, e a sua pasta `bin` deve estar no `PATH`.',
  },
  {
    id: 'instalar-4',
    type: 'quiz',
    title: 'Versões LTS',
    prompt: 'Por que se recomenda instalar uma versão LTS do Java?',
    options: [
      'Porque são as únicas gratuitas',
      'Porque recebem atualizações de segurança e correções durante anos',
      'Porque são mais rápidas',
      'Porque incluem uma IDE',
    ],
    answer: 1,
    explanation: 'LTS significa *Long Term Support*: suporte prolongado, ideal para projetos que devem durar.',
  },
  {
    id: 'instalar-5',
    type: 'quiz',
    title: 'UnsupportedClassVersionError',
    prompt: 'Você compila com Java 21 e um colega tenta executar o seu `.class` com Java 17. O que acontece?',
    options: [
      'Funciona sem problemas',
      'Falha com `UnsupportedClassVersionError`',
      'Funciona, mas mais devagar',
      'O Java 17 o recompila automaticamente',
    ],
    answer: 1,
    explanation: 'Uma JVM não pode executar bytecode de uma versão posterior à sua.',
  },
  {
    id: 'instalar-6',
    type: 'quiz',
    title: 'Distribuições',
    prompt: 'Eclipse Temurin, Amazon Corretto e Microsoft Build of OpenJDK são…',
    options: ['Três linguagens diferentes', 'Três IDEs', 'Distribuições do mesmo JDK baseadas no OpenJDK', 'Versões pagas do Java'],
    answer: 2,
    explanation: 'Todas compilam e executam o mesmo Java; muda quem as empacota e dá suporte.',
  },
];
