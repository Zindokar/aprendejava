Um programador passa a maior parte do dia lendo e modificando código, não escrevendo do zero. As IDEs têm dezenas de funções para fazer isso mais rápido e com menos erros: autocompletar, gerar o código repetitivo, navegar pelo projeto, templates… Dominá-las faz uma grande diferença de produtividade.

## Autocompletar

Enquanto você digita, a IDE propõe o que pode vir a seguir: variáveis, métodos, classes, palavras-chave. Com **Ctrl+Espaço** força-se a lista de sugestões.

- Digite `teclado.ne` e ela vai sugerir `next()`, `nextInt()`, `nextLine()`…
- Digite o nome de uma classe que você não importou (`ArrayList`) e, ao escolhê-la, a IDE acrescenta o `import`.
- Digite só as maiúsculas de uma classe longa (`NPE`) e ela encontra `NullPointerException`.

O autocompletar também é uma forma de **explorar** uma API: digite um ponto depois de um objeto e você verá tudo o que pode fazer com ele, com a sua documentação.

## Gerar código

A IDE escreve por você o código repetitivo das classes (*Alt+Insert* no IntelliJ, *Alt+Shift+S* no Eclipse):

- **Construtores** com os atributos que você escolher.
- **Getters e setters**.
- **`toString`**, **`equals`** e **`hashCode`**.
- Implementações vazias dos métodos de uma interface ou de uma classe abstrata.

Eles geram exatamente o código que você aprendeu a escrever à mão na UT6. Por isso convém saber escrevê-lo antes de gerá-lo: você precisa entender o que aparece e decidir, por exemplo, quais atributos entram no `equals`.

## Templates de código

Os **templates** (*live templates* no IntelliJ, *templates* no Eclipse) expandem uma abreviação em um bloco de código:

| Abreviação (IntelliJ) | Vira |
| --- | --- |
| `psvm` ou `main` | `public static void main(String[] args) { }` |
| `sout` | `System.out.println();` |
| `fori` | `for (int i = 0; i < ; i++) { }` |
| `iter` | Um for-each sobre a coleção mais próxima |
| `ifn` | `if (x == null) { }` |

É possível criar templates próprios para o código que você mais repete.

## Navegar pelo código

Em um projeto grande, encontrar as coisas é tão importante quanto escrevê-las:

| Ação | Para quê |
| --- | --- |
| **Ir para a declaração** (Ctrl+clique) | Saltar para onde um método, classe ou variável é definido |
| **Encontrar usos** | Ver todos os lugares onde algo é usado |
| **Buscar classe / arquivo** | Abrir qualquer classe digitando parte do nome |
| **Hierarquia de tipos** | Ver superclasses, subclasses e implementações |
| **Estrutura do arquivo** | Lista de métodos e atributos da classe aberta |
| **Voltar** | Regressar para onde você estava depois de saltar |

## Atalhos essenciais

Cada IDE tem os seus (e eles podem ser mudados). Alguns dos mais úteis no IntelliJ IDEA:

| Atalho | Ação |
| --- | --- |
| Ctrl+Espaço | Autocompletar |
| Alt+Enter | Ação rápida: corrigir o erro ou aviso da linha |
| Ctrl+Alt+L | Reformatar o código |
| Ctrl+/ | Comentar ou descomentar linhas |
| Ctrl+D | Duplicar a linha |
| Shift+F6 | Renomear (refatoração) |
| Ctrl+Alt+M | Extrair método |
| Shift+F10 | Executar |
| Shift duas vezes | Buscar em todo lugar |

Aprenda três ou quatro por semana. Depois de um mês, você não vai saber programar sem eles.

## Formatação do código

A IDE pode **reformatar** o código automaticamente segundo normas de estilo: indentação, espaços, chaves, comprimento da linha. Em uma equipe, todos devem usar a mesma configuração de formatação (ela pode ser compartilhada com um arquivo `.editorconfig` no projeto), para que as mudanças no Git mostrem só o que realmente mudou, e não diferenças de espaços.

As convenções de Java mais difundidas são as da Oracle e o *Google Java Style Guide*: classes em `UpperCamelCase`, métodos e variáveis em `lowerCamelCase`, constantes em `MAIUSCULAS_COM_SUBLINHADOS`, indentação de 4 espaços (2 no estilo do Google) e chave de abertura no final da linha.

> **Atenção:** O código gerado ou autocompletado é seu: você precisa entendê-lo. Um `equals` gerado com atributos que não deviam entrar é um erro tão grave quanto um escrito à mão.

> **Moka:** Se você faz alguma coisa mais de três vezes por dia, procure o atalho. A IDE quase sempre tem um.
