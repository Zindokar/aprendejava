Um programa de exercício é escrito em uma tarde. Um aplicativo real, o de um banco ou o de gestão de uma escola, é construído por uma equipe durante meses e mantido durante anos. Para que isso dê certo não basta programar: é preciso entender o que se necessita, projetar, testar, implantar e manter. Essas etapas são as **fases do desenvolvimento de software**.

## Por que é preciso um processo

A história da computação está cheia de projetos que fracassaram não por falta de bons programadores, mas porque construíram algo que ninguém tinha pedido, que não funcionava com dados reais ou que ninguém sabia manter. A **engenharia de software** aplica métodos sistemáticos para que o desenvolvimento seja previsível: que o produto faça o que se necessita, no prazo e com o custo previstos, e com qualidade.

## As fases

```plantuml
skinparam ranksep 22
rectangle "Análise" as A
rectangle "Projeto" as D
rectangle "Codificação" as C
rectangle "Testes" as P
rectangle "Documentação" as DO
rectangle "Implantação" as E
rectangle "Manutenção" as M
A --> D
D --> C
C --> P
P --> DO
DO --> E
E --> M
```

### 1. Análise de requisitos

Descobre-se **o que** o sistema deve fazer, conversando com o cliente e com os futuros usuários. O resultado é a **especificação de requisitos** (em inglês, *SRS*).

- **Requisitos funcionais**: o que o sistema faz. «O professor pode lançar as notas de cada bimestre», «o sistema calcula a média».
- **Requisitos não funcionais**: como ele faz ou com que restrições. Desempenho («a página carrega em menos de 2 segundos»), segurança, usabilidade, plataforma, legislação (proteção de dados)…

É a fase mais importante e a mais difícil: um erro aqui se arrasta para todas as outras, e corrigi-lo no final custa muito mais.

### 2. Projeto

Decide-se **como** o sistema será construído: a arquitetura (camadas, módulos, cliente e servidor), as classes e os seus relacionamentos, o banco de dados, as interfaces de usuário. Usam-se diagramas, como os da **UML** que você verá nas unidades 5 e 6 deste módulo. O projeto deve ser independente dos detalhes do código, mas concreto o bastante para programar a partir dele.

### 3. Codificação

Escreve-se o código na linguagem escolhida, seguindo o projeto e **normas de estilo** comuns à equipe. É a fase que você mais conhece, mas em um projeto real ela costuma ocupar menos tempo que todas as outras juntas.

### 4. Testes

Verifica-se se o software faz o que dizem os requisitos e se não tem erros: testes **unitários** de cada classe, de **integração** entre módulos, do **sistema** completo e de **aceitação** com o cliente. Você verá isso a fundo na unidade 3.

### 5. Documentação

Documenta-se tudo o que é necessário para usar e manter o software: a documentação **técnica** (projeto, código com Javadoc, instruções de instalação) e a de **usuário** (manuais, ajuda). Não é uma fase feita só no final: documenta-se ao longo de todo o projeto.

### 6. Implantação

O software é instalado no ambiente real, com os dados reais, e os usuários começam a usá-lo. Inclui a migração dos dados antigos e o treinamento dos usuários.

### 7. Manutenção

O software continua mudando durante toda a sua vida, e esta fase costuma ser a **mais longa e cara**. Há quatro tipos:

| Tipo | Motivo | Exemplo |
| --- | --- | --- |
| **Corretiva** | Corrigir erros encontrados no uso | A média sai errada quando um aluno não tem notas |
| **Adaptativa** | Adaptar-se a mudanças do ambiente | Nova versão do sistema operacional ou da lei |
| **Perfectiva** | Melhorar ou acrescentar funções | Exportar as notas para PDF |
| **Preventiva** | Melhorar a qualidade interna para evitar problemas futuros | Refatorar um código difícil de entender |

## Validação e verificação

Duas perguntas que são feitas ao longo de todo o processo:

- **Verificação**: estamos construindo o produto **corretamente**? Ele cumpre o projeto e a especificação?
- **Validação**: estamos construindo o produto **correto**? É o que o cliente realmente precisa?

Um programa pode estar perfeitamente verificado (faz exatamente o especificado) e não passar na validação (o especificado não era o que se precisava).

## Da especificação ao código

Uma especificação bem escrita deixa claro o que um módulo deve fazer, incluindo os casos-limite, sem dizer como fazê-lo. Por exemplo:

> **Requisito RF-07.** O sistema calculará os dois dígitos verificadores de um CPF a partir dos seus 9 primeiros dígitos (um número entre 0 e 999 999 999). O primeiro dígito se calcula multiplicando os 9 dígitos pelos pesos 10, 9, …, 2 e somando; se o resto da soma por 11 for menor que 2, o dígito é 0, e senão é 11 menos o resto. O segundo se calcula igual, sobre os 10 dígitos e com os pesos 11, 10, …, 2. Se o número estiver fora do intervalo, será indicado que ele é inválido.

Com isso, qualquer programador pode implementá-lo, e qualquer testador pode verificá-lo, sem conversarem entre si. Você fará isso no exercício desta lição.

> **Atenção:** Quanto mais tarde um erro é detectado, mais caro é corrigi-lo. Um requisito mal entendido custa uma conversa na fase de análise e semanas de trabalho se for descoberto quando o programa já está em uso.

> **Moka:** Programar é só uma parte de fazer software. A outra parte é entender bem o que é preciso programar e garantir que funciona.
