Na IDE não se trabalha com arquivos soltos, e sim com **projetos**: uma pasta com uma estrutura conhecida que contém o código, os recursos, a configuração e as dependências. Entender essa estrutura permite saber onde fica cada coisa e o que a IDE faz quando você clica em «Executar».

## Estrutura de um projeto Java

Um projeto Java simples criado pela IDE tem esta cara:

```text
meu-projeto/
├── src/                        ← código-fonte
│   └── es/aleprofe/agenda/     ← pacote es.aleprofe.agenda
│       ├── Main.java
│       └── Contato.java
├── out/  (ou bin/)             ← classes compiladas (.class), geradas pela IDE
├── .idea/  (ou .project, .settings)   ← configuração da IDE
└── meu-projeto.iml
```

Os projetos que usam **Maven** ou **Gradle** (que você verá nesta unidade) seguem uma estrutura padrão, a mesma em todas as IDEs:

```text
meu-projeto/
├── pom.xml  (ou build.gradle)  ← descrição do projeto e das suas dependências
├── src/
│   ├── main/
│   │   ├── java/               ← código do aplicativo
│   │   └── resources/          ← arquivos de configuração, imagens, textos…
│   └── test/
│       ├── java/               ← código dos testes
│       └── resources/
└── target/  (ou build/)        ← tudo o que é gerado: .class, .jar, relatórios
```

Separar o código do aplicativo (`main`) do código dos testes (`test`) é fundamental: os testes são executados durante o desenvolvimento, mas não são incluídos no programa entregue.

## Pacotes e pastas

Como você viu na UT6 de Programação, cada pacote é uma pasta. A classe `es.aleprofe.agenda.Contato` fica em `src/main/java/es/aleprofe/agenda/Contato.java`, e a sua primeira linha é `package es.aleprofe.agenda;`. A IDE cria as pastas e a linha `package` por você, e as atualiza se você mover a classe.

## O que a IDE faz ao executar

Quando você clica em «Executar» em uma classe com `main`, a IDE:

1. **Compila** os arquivos `.java` que mudaram (compilação incremental) e deixa os `.class` na pasta de saída (`out/`, `bin/` ou `target/classes`).
2. Monta o **classpath**: a lista de pastas e JARs onde a JVM deve procurar as classes (os seus `.class` e as bibliotecas).
3. Inicia a JVM com um comando equivalente a este:

```text
java -cp target/classes:lib/biblioteca.jar es.aleprofe.agenda.Main argumento1 argumento2
```

4. Mostra a saída no console da IDE.

Toda essa informação é guardada em uma **configuração de execução** (*run configuration*): que classe executar, com que argumentos, que variáveis de ambiente, que JDK… Você pode ter várias, por exemplo uma para testar com um arquivo de dados e outra com outro.

## Argumentos da linha de comando

O parâmetro `String[] args` do `main` recebe os argumentos escritos depois do nome da classe. Na IDE eles são definidos na configuração de execução (*Program arguments*). São muito úteis para indicar, por exemplo, o arquivo que um programa deve processar:

```java
public class Main {
    public static void main(String[] args) {
        if (args.length == 0) {
            System.out.println("Uso: java Main <arquivo>");
            return;
        }
        System.out.println("Processando " + args[0]);
    }
}
```

Neste playground não é possível passar argumentos, por isso os exercícios leem da entrada padrão.

## Compilar pelo terminal

Para entender o classpath, nada melhor que compilar à mão um projeto com pacotes:

```text
javac -d out src/es/aleprofe/agenda/*.java
java -cp out es.aleprofe.agenda.Main
```

- `-d out` indica a pasta de destino; o `javac` cria dentro dela a estrutura de pacotes.
- `-cp out` (*classpath*) diz à JVM onde procurar as classes.
- A classe principal é indicada pelo seu **nome completo**, com o pacote.

## Erros e avisos

A IDE classifica o que detecta:

| Tipo | Significado |
| --- | --- |
| **Erro** (vermelho) | O código não compila |
| **Aviso** (amarelo) | Compila, mas algo é suspeito: uma variável que não é usada, um *import* sobrando, um possível `null` |
| **Sugestão** | Uma forma mais clara de escrever a mesma coisa |

Os avisos merecem atenção: muitas vezes apontam erros reais. Com o atalho de «ação rápida» (*Alt+Enter* no IntelliJ, *Ctrl+1* no Eclipse) a IDE propõe como resolvê-los.

## O que não se versiona

Da estrutura do projeto, algumas pastas são geradas e outras dependem do computador de cada um. Com Git, elas são excluídas no `.gitignore`:

```text
target/
out/
bin/
build/
*.class
.idea/workspace.xml
```

> **Atenção:** Não edite à mão os arquivos da pasta de saída (`target`, `out`): eles são gerados de novo a cada compilação e você perderia as mudanças. O que for mudar, mude em `src`.

> **Moka:** Uma estrutura de projeto padrão é como um idioma comum: qualquer programador que abrir o seu projeto saberá onde procurar o código, os testes e a configuração.
