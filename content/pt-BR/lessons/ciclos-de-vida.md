As fases do desenvolvimento (análise, projeto, codificação, testes…) aparecem em todos os projetos. O que muda é **como elas se encadeiam**: em que ordem, quantas vezes se repetem e quando o cliente vê o produto. Essa organização é o **ciclo de vida** do software, e escolher um ou outro muda completamente a forma de trabalhar da equipe.

## Modelo em cascata

O modelo clássico: cada fase começa quando a anterior termina, e o seu resultado (um documento) é a entrada da seguinte.

```plantuml
left to right direction
rectangle "Análise" as A
rectangle "Projeto" as D
rectangle "Codificação" as C
rectangle "Testes" as P
rectangle "Manutenção" as M
A --> D
D --> C
C --> P
P --> M
```

- **Vantagens**: simples de planejar e de controlar; muita documentação; funciona quando os requisitos estão muito claros e não vão mudar.
- **Desvantagens**: o cliente não vê nada até o final; um erro de análise é descoberto nos testes, quando é caríssimo; não lida bem com mudanças.

Existe uma variante, a **cascata com realimentação**, que permite voltar à fase anterior para corrigir.

## Modelo em V

Uma evolução da cascata que emparelha cada fase de desenvolvimento com um nível de testes:

```plantuml
rectangle "Requisitos" as R
rectangle "Projeto do sistema" as DS
rectangle "Projeto dos módulos" as DM
rectangle "Codificação" as C
rectangle "Testes unitários" as PU
rectangle "Testes de integração" as PI
rectangle "Testes de sistema" as PS
rectangle "Testes de aceitação" as PA
R --> DS
DS --> DM
DM --> C
C --> PU
PU -up-> PI
PI -up-> PS
PS -up-> PA
R .right. PA : é verificado com
DS .right. PS
DM .right. PI
```

Os testes são **planejados** ao mesmo tempo que a fase com que se emparelham: ao escrever os requisitos já se pensa em como será verificado que eles são cumpridos. Você vai retomar isso na unidade de testes.

## Modelos iterativos e incrementais

Em vez de fazer todo o sistema de uma vez, ele é construído em **várias voltas**:

- **Iterativo**: repete-se o ciclo completo várias vezes, refinando o produto em cada **iteração**.
- **Incremental**: cada volta entrega mais uma **parte** funcional do sistema, que se soma às anteriores.

O cliente testa versões reais desde muito cedo e as mudanças são incorporadas na volta seguinte.

**Protótipos**: constrói-se rapidamente uma versão simplificada (às vezes só a interface) para que o cliente a veja e esclareça os requisitos. Depois ela é descartada ou se torna a base do produto.

**Modelo em espiral** (Boehm): iterativo, com atenção especial à **análise de riscos**. Cada volta da espiral tem quatro quadrantes: determinar objetivos, analisar riscos, desenvolver e testar, e planejar a volta seguinte. Adequado para projetos grandes e com muita incerteza.

## Metodologias ágeis

Em 2001, um grupo de desenvolvedores assinou o **Manifesto Ágil**, que valoriza:

- **Indivíduos e interações** mais que processos e ferramentas.
- **Software em funcionamento** mais que documentação abrangente.
- **Colaboração com o cliente** mais que negociação de contratos.
- **Responder a mudanças** mais que seguir um plano.

(O da direita tem valor, mas o da esquerda é mais valorizado.) As metodologias ágeis são iterativas e incrementais, com iterações curtas, entregas frequentes e o cliente muito envolvido.

### Scrum

A metodologia ágil mais difundida. O trabalho é organizado em **sprints**: iterações de duração fixa (normalmente de 1 a 4 semanas) que terminam com um **incremento** do produto que funciona.

| Elemento | O que é |
| --- | --- |
| **Product backlog** | Lista priorizada de tudo o que o produto deve ter, normalmente como **histórias de usuário**: «Como *professor*, quero *exportar as notas* para *enviá-las à plataforma*» |
| **Sprint planning** | Reunião no início do sprint para escolher quais itens do backlog serão feitos |
| **Sprint backlog** | As tarefas comprometidas para o sprint atual |
| **Daily scrum** | Reunião diária de 15 minutos: o que fiz ontem, o que vou fazer hoje, o que está me bloqueando |
| **Sprint review** | No final, mostra-se ao cliente o que foi construído |
| **Sprint retrospective** | A equipe analisa como trabalhou e o que melhorar |

As tarefas são estimadas em **pontos de história** (uma medida relativa do esforço), e a soma de pontos concluídos por sprint é a **velocidade** da equipe, que serve para planejar os seguintes.

### Kanban

Visualiza o trabalho em um **quadro** com colunas (por exemplo, *A fazer*, *Em andamento*, *Em revisão*, *Feito*) pelas quais avançam os cartões das tarefas. A sua regra-chave é **limitar o trabalho em andamento**: nada novo é começado se a coluna *Em andamento* estiver cheia. Não usa iterações fixas: o trabalho flui de forma contínua.

### Programação extrema (XP)

Centrada nas práticas técnicas: **programação em pares**, **desenvolvimento guiado por testes** (TDD: primeiro se escreve o teste e depois o código), **integração contínua**, entregas muito pequenas e frequentes, e refatoração constante.

## Que modelo escolher?

| Situação | Modelo adequado |
| --- | --- |
| Requisitos claros, estáveis e bem conhecidos; setor muito regulado | Cascata ou V |
| O cliente não sabe exatamente o que quer | Protótipos, ágil |
| Projeto grande e com riscos importantes | Espiral |
| Requisitos que mudam; quer-se ver resultados cedo | Ágil (Scrum, Kanban) |

Hoje a maioria das equipes usa metodologias ágeis, muitas vezes misturando práticas de Scrum, Kanban e XP.

> **Atenção:** Ágil não significa «sem planejamento» nem «sem documentação». Significa planejar em ciclos curtos e documentar o que agrega valor, não por obrigação.

> **Moka:** Na cascata, o cliente vê o seu programa no final e descobre que não era isso. No ágil, ele o vê a cada duas semanas e descobre a tempo.
