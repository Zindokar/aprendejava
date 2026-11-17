O diagrama de classes mostra **o que** há em um sistema: as suas peças e como elas se conectam. Mas não diz **o que acontece**: o que cada usuário pode fazer, em que ordem os objetos são chamados quando se realiza uma compra, por quais estados passa um pedido. Para isso a UML tem os **diagramas de comportamento**, o tema desta última unidade.

## Estrutura e comportamento

| | Diagramas estruturais | Diagramas de comportamento |
| --- | --- | --- |
| Respondem a | Do que o sistema é feito? | O que o sistema faz e como? |
| Mostram | Elementos e relacionamentos, em um instante | Ações, mensagens e mudanças ao longo do tempo |
| Exemplos | Classes, objetos, componentes, implantação, pacotes | Casos de uso, atividades, estados, sequência, comunicação |

Os dois tipos se complementam: um bom modelo de um sistema combina um diagrama de classes com vários de comportamento.

## Os diagramas de comportamento

A UML define estes diagramas de comportamento:

| Diagrama | Pergunta que responde | É usado em |
| --- | --- | --- |
| **Casos de uso** | O que cada usuário pode fazer com o sistema? | Análise de requisitos, com o cliente |
| **Atividades** | Que passos um processo segue, com as suas decisões e tarefas em paralelo? | Processos de negócio, algoritmos |
| **Estados** (máquina de estados) | Por quais estados um objeto passa e que eventos o fazem mudar? | Objetos com ciclo de vida: pedidos, documentos, partidas |
| **Interação** | Como os objetos colaboram trocando mensagens? | Projeto detalhado |

Os **diagramas de interação** são, por sua vez, uma família:

- **De sequência**: as mensagens ordenadas no **tempo**, de cima para baixo. O mais usado.
- **De comunicação** (antes, de colaboração): as mesmas mensagens, mas destacando **quais objetos** se conectam com quais.
- **De tempo**: mudanças de estado com restrições de tempo precisas (sistemas de tempo real).
- **De visão geral de interação**: um diagrama de atividades cujos nós são interações.

## Quando cada um é usado

Seguindo as fases do desenvolvimento da UT1:

```text
 Análise ───────────────► Projeto ─────────────────────────► Codificação
 Casos de uso            Sequência / comunicação             Código dos métodos
 Atividades (processos)  Estados (ciclo de vida de objetos)
                         + diagrama de classes
```

- Na **análise**, os **casos de uso** levantam os requisitos funcionais com o cliente, e os diagramas de **atividades** descrevem os seus processos de negócio.
- No **projeto**, os diagramas de **sequência** ou **comunicação** detalham como cada caso de uso é realizado com as classes do diagrama de classes; os de **estados** descrevem os objetos com um ciclo de vida complexo.

## Um exemplo: o empréstimo de um livro

Um mesmo requisito, visto por cada diagrama:

- **Caso de uso**: o ator *Sócio* realiza o caso de uso *Pedir empréstimo*, que inclui *Autenticar*.
- **Atividades**: o sócio apresenta a carteirinha → está em dia? → se não, é recusado; se sim, procura-se o livro → disponível? → registra-se o empréstimo e define-se a data de devolução.
- **Sequência**: `Balcao` chama `Socio.estaEmDia()`, depois `Catalogo.buscar(isbn)`, depois cria um `Emprestimo` e chama `Livro.emprestar()`.
- **Estados**: um `Livro` passa de *Disponível* para *Emprestado* (evento: emprestar), de *Emprestado* para *Disponível* (devolver) ou para *Perdido* (prazo vencido + 30 dias).

Cada diagrama ilumina uma parte diferente do mesmo problema.

## No código

Os diagramas de comportamento se traduzem no **corpo** dos métodos, que o diagrama de classes não descrevia:

| Diagrama | Vira |
| --- | --- |
| Atividades | O algoritmo de um método: sequências, `if`, laços |
| Sequência / comunicação | As chamadas que cada método faz a outros objetos, e a sua ordem |
| Estados | Um atributo de estado (normalmente um `enum`) e métodos que mudam de estado verificando as transições válidas |
| Casos de uso | As funcionalidades que a interface oferece (menus, botões, serviços) |

> **Atenção:** Não é preciso desenhar todos os diagramas para tudo. Desenham-se os que ajudam a entender o complicado: a sequência de um processo com muitos participantes, os estados de um objeto com regras intrincadas.

> **Moka:** Se o diagrama de classes é a planta da casa, os de comportamento são a gravação de um dia nela: quem entra, por onde passa e o que faz.
