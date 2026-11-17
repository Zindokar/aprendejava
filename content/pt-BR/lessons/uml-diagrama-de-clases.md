Antes de construir uma casa desenham-se as plantas; antes de programar um sistema grande, desenha-se o seu projeto. Em software, a linguagem padrão para essas plantas é a **UML**, e o diagrama mais usado é o **diagrama de classes**, que mostra as classes de um sistema e como elas se relacionam.

## O que é a UML

A **UML** (*Unified Modeling Language*) é uma linguagem **gráfica** e padronizada (pelo OMG) para especificar, visualizar, construir e documentar sistemas de software. Não é uma metodologia nem uma linguagem de programação: é uma **notação** comum que qualquer equipe entende.

A UML define catorze tipos de diagramas, em dois grandes grupos:

| Diagramas estruturais (o que existe) | Diagramas de comportamento (o que acontece) |
| --- | --- |
| **De classes** | **De casos de uso** |
| De objetos | **De atividades** |
| De componentes | **De estados** |
| De implantação | **De sequência** (de interação) |
| De pacotes | **De comunicação** (de interação) |
| De estrutura composta | De tempo, de visão geral de interação |

Nesta unidade você vai trabalhar o diagrama de classes e, na próxima, os de comportamento.

## Para que serve o diagrama de classes

- **Projetar** antes de programar: pensar que classes são necessárias, que responsabilidades cada uma tem e como colaboram.
- **Comunicar** o projeto à equipe e ao cliente sem entrar no código.
- **Documentar** um sistema existente para entendê-lo.
- **Gerar código** automaticamente a partir do diagrama, ou o diagrama a partir do código.

## A classe na UML

Uma classe é desenhada como um retângulo dividido em **três compartimentos**: nome, atributos e operações (métodos).

```plantuml
class Conta {
  - titular : String
  - saldo : double
  + Conta(titular : String)
  + depositar(q : double) : void
  + sacar(q : double) : boolean
  + getSaldo() : double
}
note right of Conta
  Em cima, o **nome**
  No meio, os **atributos**
  Embaixo, as **operações**
end note
```

Só o nome é obrigatório: conforme o nível de detalhe, podem-se omitir os atributos, as operações ou ambos. Em um diagrama de análise costuma-se começar só com os nomes e os relacionamentos; em um de projeto, detalha-se tudo.

Repare em uma diferença em relação ao Java: na UML o **tipo vem depois do nome**, separado por dois-pontos (`saldo: double`), o mesmo para os parâmetros e o valor de retorno.

## Ferramentas

Os diagramas podem ser desenhados à mão em um quadro (muito útil para pensar em equipe), mas para documentar usam-se ferramentas:

| Tipo | Exemplos |
| --- | --- |
| Editores gráficos | StarUML, Visual Paradigm, Modelio, draw.io (diagrams.net) |
| Diagramas como texto | **PlantUML**, **Mermaid** |
| Integrados na IDE | Plugins de PlantUML; o IntelliJ Ultimate gera diagramas do código |

As ferramentas de **diagramas como texto** são muito práticas: o diagrama é escrito em um arquivo de texto, versionado no Git junto com o código e transformado em imagem automaticamente. Assim se escreve a classe anterior em PlantUML:

```text
@startuml
class Conta {
  - titular : String
  - saldo : double
  + Conta(titular : String)
  + depositar(q : double) : void
  + sacar(q : double) : boolean
  + getSaldo() : double
}
@enduml
```

O GitHub mostra diretamente os diagramas Mermaid incluídos nos arquivos Markdown.

## Classes abstratas, interfaces e enumerações

| Elemento | Notação UML | PlantUML |
| --- | --- | --- |
| Classe abstrata | Nome em *itálico* (ou com `{abstract}`) | `abstract class Figura` |
| Método abstrato | Em *itálico* | `{abstract} area() : double` |
| Interface | Estereótipo `«interface»` sobre o nome | `interface Voador` |
| Enumeração | Estereótipo `«enumeration»` e os valores no segundo compartimento | `enum Estado {` e um valor por linha, até a `}` |
| Membro estático | Sublinhado | `{static} contador : int` |

## Do problema às classes

Uma técnica simples para encontrar as classes a partir de uma descrição do problema é a **análise de substantivos e verbos**:

> «Uma **escola** oferece vários **cursos**. Cada **aluno** se *matricula* em um curso e tem **notas** em cada **disciplina**. O **professor** *lança* as notas e o sistema *calcula* a média.»

- Os **substantivos** são candidatos a **classes** ou atributos: Escola, Curso, Aluno, Nota, Disciplina, Professor.
- Os **verbos** são candidatos a **operações** ou relacionamentos: matricular, lançar nota, calcular média.

Depois a lista é depurada: eliminam-se os sinônimos, os que são simples atributos (o nome do aluno não é uma classe) e os que não pertencem ao sistema.

> **Atenção:** Um diagrama de classes não precisa incluir tudo. Mostre o que você precisa comunicar: um diagrama com cem classes e todos os seus métodos ninguém lê.

> **Moka:** Um bom diagrama cabe em uma tela e responde a uma pergunta. Se você precisa responder a várias, faça vários diagramas.
