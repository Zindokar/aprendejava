Quando o programa está terminado é preciso **entregá-lo**. Distribuir uma pasta cheia de `.class` não é prático: o Java empacota os aplicativos em um único arquivo **JAR**, que pode ser executado com um clique duplo ou com um comando.

## O que é um JAR

Um **JAR** (*Java ARchive*) é um arquivo **ZIP** com extensão `.jar` que contém:

- As classes compiladas (`.class`), com a sua estrutura de pacotes.
- Os recursos: imagens, arquivos de configuração, textos traduzidos…
- Uma pasta especial, `META-INF`, com o **manifesto** (`MANIFEST.MF`), que descreve o JAR.

```text
agenda.jar
├── META-INF/
│   └── MANIFEST.MF
├── es/aleprofe/agenda/
│   ├── Main.class
│   └── Contato.class
└── mensagens.properties
```

Como é um ZIP, você pode abri-lo com qualquer descompactador para ver o que há dentro.

## O manifesto

O manifesto é um arquivo de texto com linhas `Chave: valor`. A mais importante é **`Main-Class`**, que indica qual classe tem o `main` que deve ser executado:

```text
Manifest-Version: 1.0
Main-Class: es.aleprofe.agenda.Main
Created-By: 21 (Eclipse Adoptium)
```

Um JAR com `Main-Class` é um **JAR executável**: é iniciado com

```text
java -jar agenda.jar
```

Sem essa linha, o JAR é uma **biblioteca**: contém classes para que outros programas as usem, acrescentando-o ao classpath.

## Criar um JAR

### Com a ferramenta jar do JDK

```text
javac -d out src/es/aleprofe/agenda/*.java
jar --create --file agenda.jar --main-class es.aleprofe.agenda.Main -C out .
java -jar agenda.jar
```

`-C out .` significa «entre em `out` e acrescente tudo o que houver». Com `jar --list --file agenda.jar` você vê o conteúdo.

### Pela IDE

- **IntelliJ IDEA**: *File → Project Structure → Artifacts → + → JAR → From modules with dependencies*, escolhendo a classe principal; depois *Build → Build Artifacts*.
- **Eclipse**: *File → Export → Java → Runnable JAR file*.

### Com Maven ou Gradle

É a forma habitual em projetos reais: `mvn package` ou `gradle jar` geram o JAR em `target/` ou `build/libs/`. A classe principal é indicada no `pom.xml` ou no `build.gradle`.

## As dependências

Se o seu programa usa bibliotecas externas (por exemplo, um conector de banco de dados), o JAR também precisa delas ao ser executado. Há duas opções:

- **JAR com as dependências à parte**: os JARs das bibliotecas são distribuídos junto com o seu e indicados no manifesto com `Class-Path: lib/gson.jar lib/outra.jar`.
- **Fat JAR** (*uber JAR*): um único JAR que leva dentro também as classes de todas as bibliotecas. É o mais cômodo de distribuir. É gerado com plugins como *Maven Shade* ou *Maven Assembly*.

## Criar um JAR a partir do Java

O pacote `java.util.jar` permite criar e ler JARs a partir de um programa. Este exemplo cria um com um manifesto e um arquivo de recursos, e depois o inspeciona:

```java-run
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.jar.Attributes;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.jar.JarOutputStream;
import java.util.jar.Manifest;

public class Main {
    public static void main(String[] args) throws IOException {
        Manifest manifesto = new Manifest();
        manifesto.getMainAttributes().put(Attributes.Name.MANIFEST_VERSION, "1.0");
        manifesto.getMainAttributes().put(Attributes.Name.MAIN_CLASS, "es.aleprofe.agenda.Main");

        try (JarOutputStream jar = new JarOutputStream(new FileOutputStream("agenda.jar"), manifesto)) {
            jar.putNextEntry(new JarEntry("mensagens.properties"));
            jar.write("saudacao=Oi\n".getBytes(StandardCharsets.UTF_8));
            jar.closeEntry();
        }

        try (JarFile jar = new JarFile("agenda.jar")) {
            System.out.println("Classe principal: " + jar.getManifest().getMainAttributes().getValue("Main-Class"));
            jar.stream().forEach(e -> System.out.println("  " + e.getName() + " (" + e.getSize() + " bytes)"));
        }
    }
}
```

## Outras formas de distribuir

- **jlink**: cria uma versão reduzida do ambiente de execução só com os módulos que o seu aplicativo usa, para distribuí-la junto com ele sem que o usuário precise instalar o Java.
- **jpackage**: gera um **instalador nativo** (`.exe`/`.msi` no Windows, `.dmg` no macOS, `.deb` no Linux) que inclui o aplicativo e o seu próprio ambiente de execução.
- **WAR**: o formato para aplicações web Java que são implantadas em um servidor de aplicações.
- **Imagens de contêiner** (Docker): o JAR e o ambiente de execução empacotados para implantar em servidores.

> **Atenção:** Se ao executar `java -jar` aparecer `no main manifest attribute`, o manifesto não tem a linha `Main-Class`. E se aparecer `NoClassDefFoundError`, falta alguma dependência no classpath.

> **Moka:** O seu programa não está terminado até que outra pessoa consiga executá-lo sem a sua ajuda. Empacotar bem é o último passo do desenvolvimento.
