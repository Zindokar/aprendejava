Antes de projetar classes é preciso saber o que o sistema tem de fazer, e isso é combinado com o cliente, que não sabe (nem tem por que saber) programar. O **diagrama de casos de uso** é a ferramenta para essa conversa: mostra, com pouquíssimos símbolos, **quem** usa o sistema e **para quê**.

## Elementos

| Elemento | Representação | O que é |
| --- | --- | --- |
| **Ator** | Um bonequinho com o seu nome | Alguém ou algo **externo** que interage com o sistema: um tipo de usuário (Aluno, Professor), outro sistema (Gateway de pagamento) ou o tempo (Relógio) |
| **Caso de uso** | Uma elipse com um verbo | Algo que o sistema faz e que gera um **resultado de valor** para um ator: *Consultar notas*, *Pagar matrícula* |
| **Sistema** (limite) | Um retângulo com o seu nome | Delimita o que está dentro do sistema (os casos de uso) e o que está fora (os atores) |
| **Associação** | Uma linha entre ator e caso de uso | O ator participa desse caso de uso |

```plantuml
left to right direction
actor Aluno
actor Professor
rectangle "Secretaria virtual" {
  usecase "Consultar notas" as UC1
  usecase "Matricular-se" as UC2
  usecase "Lançar notas" as UC3
  usecase "Gerar atas" as UC4
}
Aluno -- UC1
Aluno -- UC2
UC3 -- Professor
UC4 -- Professor
```

Um ator é um **papel**, não uma pessoa: uma mesma pessoa pode ser *Professor* e *Orientador*; um mesmo ator *Aluno* representa todos os alunos.

## Relacionamentos entre casos de uso

### Inclusão: «include»

Um caso de uso **inclui** sempre outro: o incluído é executado **obrigatoriamente** como parte do primeiro. Serve para não repetir comportamento comum a vários casos de uso. É desenhado com uma seta tracejada **em direção ao incluído**:

```plantuml
left to right direction
usecase "Matricular-se" as M
usecase "Consultar notas" as C
usecase "Autenticar" as I
M ..> I : <<include>>
C ..> I : <<include>>
```

### Extensão: «extend»

Um caso de uso **estende** outro quando acrescenta comportamento **opcional**, só em certas condições. A seta vai **do que estende para o estendido**:

```plantuml
left to right direction
usecase "Pagar com cartão" as P
usecase "Matricular-se" as M
P ..> M : <<extend>>
note bottom of P
  condição: o aluno escolhe
  o pagamento com cartão
end note
```

É possível indicar o **ponto de extensão** (em que momento do caso base ele é inserido) e a condição.

| | «include» | «extend» |
| --- | --- | --- |
| É executado sempre? | Sim | Só se uma condição for cumprida |
| Sentido da seta | Do base para o incluído | Do que estende para o base |
| Para quê | Reutilizar um comportamento comum | Acrescentar comportamento opcional ou excepcional |

### Generalização

Entre **atores**: um ator especializado herda os casos de uso do geral. Um *Coordenador* é um *Professor* que além disso pode *Modificar horários*. É desenhada com o triângulo vazado da herança.

Entre **casos de uso**: *Pagar* se especializa em *Pagar com cartão* e *Pagar por Pix*.

## A especificação do caso de uso

O diagrama é só um índice. Cada caso de uso importante é descrito por escrito com um modelo:

| Seção | Exemplo: *Matricular-se* |
| --- | --- |
| Ator principal | Aluno |
| Pré-condições | O aluno tem uma vaga atribuída |
| Fluxo principal | 1. O aluno se autentica (inclui *Autenticar*). 2. O sistema mostra as disciplinas disponíveis. 3. O aluno escolhe as disciplinas. 4. O sistema calcula o valor. 5. O aluno confirma. 6. O sistema registra a matrícula e envia um comprovante. |
| Fluxos alternativos | 3a. O aluno escolhe mais disciplinas do que o permitido: o sistema avisa e volta ao passo 3. 5a. O aluno escolhe pagar com cartão (estende *Pagar com cartão*). |
| Pós-condições | A matrícula fica registrada |

Essa descrição é a base para os **casos de teste** de aceitação (UT3) e para os diagramas de atividades e de sequência.

## Boas práticas

- Os casos de uso são nomeados com um **verbo no infinitivo** e do ponto de vista do ator: *Consultar notas*, não *Mostrar tela de notas*.
- Devem gerar **valor** por si mesmos. *Clicar no botão OK* não é um caso de uso.
- Não é um fluxograma: não indica **ordem** entre casos de uso.
- Poucos casos de uso por diagrama; se houver muitos, eles são divididos por subsistemas.

> **Atenção:** A seta do «extend» aponta para o caso de uso **base**, ao contrário da do «include». É a confusão mais comum nas provas.

> **Moka:** Se o cliente entende o seu diagrama de casos de uso de primeira, ele está bem feito. Se ele precisa que você explique, é porque tem detalhes técnicos demais.
