Compilar um projeto com três classes na IDE é imediato. Mas um projeto real usa dezenas de **bibliotecas externas** (para conectar-se a bancos de dados, para testes, para ler JSON…), cada uma com a sua versão e com as suas próprias dependências, e precisa ser compilado do mesmo jeito no computador de cada programador e no servidor. Para isso existem as **ferramentas de build** (*build tools*): **Maven** e **Gradle**.

## O que elas automatizam

Uma ferramenta de build se encarrega de:

- **Gerenciar as dependências**: baixar as bibliotecas que o projeto usa, na versão indicada, e as que elas por sua vez precisam (*dependências transitivas*).
- **Compilar** o código do aplicativo e o dos testes.
- **Executar os testes** automaticamente.
- **Empacotar** o resultado em um JAR.
- Gerar **documentação** e **relatórios** (cobertura de testes, qualidade do código).

Tudo é descrito em um arquivo do projeto, de forma que qualquer pessoa pode construí-lo com um único comando, sem depender da configuração de uma IDE específica.

## Maven

O **Maven** descreve o projeto em um arquivo XML, o **`pom.xml`** (*Project Object Model*):

```xml
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>

    <groupId>es.aleprofe</groupId>          <!-- organização -->
    <artifactId>agenda</artifactId>         <!-- nome do projeto -->
    <version>1.0.0</version>
    <packaging>jar</packaging>

    <properties>
        <maven.compiler.release>21</maven.compiler.release>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>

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
            <scope>test</scope>                 <!-- só para os testes -->
        </dependency>
    </dependencies>
</project>
```

Cada biblioteca é identificada pelas suas **coordenadas**: `groupId`, `artifactId` e `version`. O Maven as baixa do **repositório central** (Maven Central) e as guarda em um repositório local (`~/.m2/repository`), para não baixá-las de novo.

O **escopo** (`scope`) indica quando uma dependência é necessária: `compile` (o padrão, sempre), `test` (só para compilar e executar os testes), `provided` (fornecida pelo ambiente de execução), `runtime` (só ao executar).

### O ciclo de vida do Maven

O Maven organiza o build em **fases**, e ao pedir uma, todas as anteriores são executadas:

| Comando | O que faz |
| --- | --- |
| `mvn validate` | Verifica se o projeto está correto |
| `mvn compile` | Compila o código de `src/main/java` |
| `mvn test` | Compila e executa os testes de `src/test/java` |
| `mvn package` | Empacota em um JAR dentro de `target/` |
| `mvn verify` | Verificações adicionais (testes de integração) |
| `mvn install` | Copia o JAR para o repositório local, para usá-lo em outros projetos |
| `mvn clean` | Apaga a pasta `target` |

`mvn clean package` é o comando mais comum: apaga o anterior, compila, testa e empacota. Se algum teste falhar, o build para: não se gera um JAR com erros conhecidos.

O Maven segue o princípio de **convenção sobre configuração**: se você respeita a estrutura padrão (`src/main/java`, `src/test/java`…), não é preciso dizer a ele onde fica nada.

## Gradle

O **Gradle** faz a mesma coisa, mas descreve o projeto com um **script** em vez de XML, em Groovy (`build.gradle`) ou Kotlin (`build.gradle.kts`):

```kotlin
plugins {
    java
    application
}

group = "es.aleprofe"
version = "1.0.0"

java {
    toolchain { languageVersion = JavaLanguageVersion.of(21) }
}

repositories {
    mavenCentral()
}

dependencies {
    implementation("com.google.code.gson:gson:2.11.0")
    testImplementation("org.junit.jupiter:junit-jupiter:5.11.0")
}

application {
    mainClass = "es.aleprofe.agenda.Main"
}
```

Os comandos equivalentes são `gradle build`, `gradle test`, `gradle run` ou `gradle clean`. O Gradle é mais flexível e costuma ser mais rápido em projetos grandes, porque só refaz o que mudou. É a ferramenta oficial dos projetos Android.

## Maven ou Gradle

| | Maven | Gradle |
| --- | --- | --- |
| Arquivo | `pom.xml` (XML) | `build.gradle(.kts)` (script) |
| Estilo | Declarativo e rígido | Programável e flexível |
| Curva de aprendizado | Mais simples | Um pouco mais complexa |
| Desempenho | Bom | Melhor em projetos grandes (build incremental e cache) |
| Uso típico | Projetos empresariais Java | Android, projetos grandes |

Os dois usam os mesmos repositórios (Maven Central) e a mesma estrutura de pastas. Todas as IDEs os integram: ao abrir um projeto com `pom.xml` ou `build.gradle`, a IDE o importa, baixa as dependências e configura o classpath.

## O *wrapper*

Muitos projetos incluem um **wrapper** (`mvnw` ou `gradlew`): um pequeno script que baixa a versão exata do Maven ou do Gradle de que o projeto precisa. Assim não é preciso tê-los instalados e todos usam a mesma versão: basta `./mvnw package` ou `./gradlew build`.

> **Atenção:** Fixe sempre a **versão** de cada dependência. Senão, uma atualização de uma biblioteca pode quebrar o seu projeto sem que você tenha mudado nada.

> **Moka:** Se para compilar o seu projeto é preciso uma explicação de dez passos, falta automatizar. Com Maven ou Gradle, a explicação é um único comando.
