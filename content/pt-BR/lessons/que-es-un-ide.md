É possível programar em Java com um editor de texto e o terminal: escrever `Main.java` no Bloco de Notas, compilar com `javac` e executar com `java`. Funciona, mas assim que o projeto tem mais que um par de arquivos fica lento e sujeito a erros. Os profissionais usam um **ambiente de desenvolvimento integrado** (IDE), que reúne em um único aplicativo todas as ferramentas do ciclo de programação.

## O que é uma IDE

Uma **IDE** (*Integrated Development Environment*) é um aplicativo que integra as ferramentas necessárias para escrever, compilar, executar, depurar e gerenciar o código de um projeto. «Integrado» é a chave: as ferramentas se comunicam entre si. O editor sabe quais erros o compilador encontrou e os sublinha enquanto você digita; o depurador para na linha do editor; o controle de versões marca quais linhas você mudou.

## Componentes de uma IDE

| Componente | Para que serve |
| --- | --- |
| **Editor de código** | Escrever o código com realce de sintaxe, indentação automática, autocompletar e detecção de erros enquanto se digita |
| **Compilador / interpretador** | Traduzir o código; a IDE o chama por você e mostra os erros ligados à linha |
| **Depurador** (*debugger*) | Executar passo a passo, parar em pontos de interrupção e inspecionar variáveis (você verá isso na UT3) |
| **Explorador de projeto** | Ver e organizar os arquivos, pacotes e recursos |
| **Build** | Compilar o projeto inteiro, gerenciar dependências e empacotar (com Maven ou Gradle) |
| **Controle de versões** | Integração com Git: ver mudanças, fazer commits, gerenciar branches (UT4) |
| **Refatoração** | Renomear, extrair métodos, mover classes… mudando todas as referências de forma segura (UT4) |
| **Terminal** e **console** | Executar comandos e ver a saída do programa |
| **Designers visuais** | Construir interfaces gráficas arrastando componentes |

## Editor de texto ou IDE

| | Editor + terminal | IDE |
| --- | --- | --- |
| Instalação | Mínima | Mais pesada |
| Recursos | Poucos | Bastante memória |
| Detecção de erros | Ao compilar | Enquanto você digita |
| Autocompletar | Básico ou nenhum | Completo, conhece todas as classes |
| Depuração | Com ferramentas à parte | Integrada |
| Projetos grandes | Difícil | Foi pensada para isso |

Aprender a compilar pelo terminal tem valor: você entende o que a IDE faz por baixo. Mas, para trabalhar, a IDE multiplica a produtividade.

## As IDEs mais usadas para Java

| IDE | Características | Licença |
| --- | --- | --- |
| **IntelliJ IDEA** | A mais usada hoje na indústria Java. Autocompletar e refatoração muito poderosos | *Community* gratuita e livre; *Ultimate* paga (grátis para estudantes) |
| **Eclipse** | Veterana, muito extensível com *plugins*, base de muitos ambientes comerciais | Livre (EPL) |
| **Visual Studio Code** | Editor leve que vira IDE com o pacote de extensões de Java | Gratuito |
| **NetBeans** | Simples, boa para aprender e com designer de interfaces Swing | Livre (Apache) |

Todas fazem o essencial. O importante não é qual você escolhe, e sim aprender a usar a fundo a que você usa.

## Outros ambientes

Fora do Java existem IDEs específicas para cada plataforma: **Android Studio** (baseada no IntelliJ) para apps Android, **Visual Studio** para .NET e C#, **Xcode** para iOS e macOS, **PyCharm** para Python. Cada vez mais se usam também **ambientes na nuvem**, que funcionam pelo navegador: GitHub Codespaces, Gitpod… e este próprio playground é um ambiente mínimo: um editor e um executor conectados.

## A IA na IDE

As IDEs atuais integram **assistentes de programação baseados em inteligência artificial** que sugerem código, explicam erros ou geram testes. São ferramentas muito úteis, mas não substituem saber programar: você precisa entender e revisar tudo o que eles propõem, porque podem errar com total segurança. Enquanto aprende, use-os para entender, não para copiar.

> **Atenção:** A IDE não sublinhar nada em vermelho não significa que o programa está certo: só que ele **compila**. Os erros de lógica ela não detecta; para isso existem os testes.

> **Moka:** A IDE é a sua bancada de trabalho. Dedique tempo a conhecê-la: cada atalho que você aprende são horas que você recupera.
