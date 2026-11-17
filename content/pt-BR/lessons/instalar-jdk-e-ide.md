Antes de programar no seu computador você precisa de duas coisas: o **JDK**, que compila e executa Java, e uma **IDE** que o use. Nesta lição você verá o que instalar, de onde e como verificar se tudo funciona. Os passos exatos mudam a cada versão, então aqui estão os conceitos e o que você deve verificar.

## Passo 1: o JDK

O **JDK** (*Java Development Kit*) contém o compilador `javac`, a máquina virtual e as bibliotecas. Há várias **distribuições** do OpenJDK, todas com o mesmo Java:

| Distribuição | Quem a mantém |
| --- | --- |
| **Eclipse Temurin** (Adoptium) | Fundação Eclipse; gratuita e muito usada |
| **Oracle OpenJDK** / **Oracle JDK** | Oracle |
| **Microsoft Build of OpenJDK**, **Amazon Corretto** | Microsoft, Amazon |

Escolha uma versão **LTS** (*Long Term Support*): são as que recebem atualizações durante anos. As LTS recentes são a **17**, a **21** e a **25**. Este curso usa o Java 21.

### Verificar a instalação

Abra um terminal e digite:

```text
java -version
javac -version
```

Os dois comandos devem responder com a versão instalada. Se o `javac` não for encontrado, você tem só um ambiente de execução ou o JDK não está no `PATH`.

### Variáveis de ambiente

Duas variáveis do sistema entram em jogo:

- **`PATH`**: a lista de pastas onde o sistema procura os programas que você digita no terminal. Deve incluir a pasta `bin` do JDK para que `java` e `javac` funcionem.
- **`JAVA_HOME`**: a pasta raiz do JDK (por exemplo, `C:\Program Files\Eclipse Adoptium\jdk-21`). É usada pelo Maven, pelo Gradle e por outras ferramentas para encontrar o Java.

Os instaladores costumam configurá-las sozinhos (no Temurin, marcando a opção correspondente). Um programa Java pode consultá-las:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("java.home: " + System.getProperty("java.home"));
        System.out.println("JAVA_HOME: " + System.getenv("JAVA_HOME"));
        String path = System.getenv("PATH");
        System.out.println("Pastas no PATH: " + (path == null ? 0 : path.split(java.io.File.pathSeparator).length));
    }
}
```

## Passo 2: a IDE

| IDE | Como instalar |
| --- | --- |
| **IntelliJ IDEA** | Baixar de jetbrains.com (edição *Community*, ou *Ultimate* com licença educacional). Ela mesma pode baixar um JDK em *Project Structure → SDK* |
| **Eclipse** | Baixar o instalador de eclipse.org e escolher *Eclipse IDE for Java Developers* |
| **Visual Studio Code** | Instalar o VS Code e, dentro dele, o *Extension Pack for Java* da Microsoft |
| **NetBeans** | Baixar de netbeans.apache.org |

Todas precisam saber **qual JDK usar**. Normalmente elas o detectam; se não, isso é indicado na configuração do projeto ou da IDE.

## Passo 3: o primeiro projeto

Verifique se tudo funciona com o programa de sempre:

1. Crie um projeto Java novo (no IntelliJ: *New Project → Java*, escolhendo o JDK).
2. Crie uma classe `Main` com um `main` que imprima alguma coisa.
3. Execute-a com o botão ▶ ou com o atalho de execução.
4. Verifique a saída no console da IDE.

Se a janela de saída mostrar a sua mensagem, o JDK e a IDE estão bem configurados.

## Problemas comuns

| Sintoma | Causa provável |
| --- | --- |
| `'javac' não é reconhecido como um comando` | O JDK não está no `PATH`, ou foi instalado só um JRE |
| A IDE diz *Project JDK is not defined* | Nenhum JDK foi escolhido para o projeto |
| `UnsupportedClassVersionError` ao executar | Compilou-se com uma versão do Java mais nova que a que executa |
| Funciona na IDE mas não no terminal | A IDE usa um JDK diferente do que está no `PATH` |

O caso do `UnsupportedClassVersionError` é instrutivo: um `.class` compilado com Java 21 não pode ser executado em uma JVM 17, porque o bytecode leva a versão com que foi compilado. O contrário funciona.

> **Atenção:** Ter várias versões do Java instaladas é normal, mas é preciso saber qual cada coisa usa. Diante de um erro estranho, verifique com `java -version` no terminal e na configuração do projeto da IDE.

> **Moka:** Instalar bem o ambiente é a primeira tarefa de cada projeto. Faça isso com calma e verifique cada passo; você vai economizar horas de erros misteriosos.
