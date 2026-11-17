Escrever bons testes é metade do trabalho. A outra metade é **executá-los sempre**, sem depender de alguém se lembrar, e **documentá-los** para saber o que foi testado, com que resultado e o que falta.

## Automatizar a execução

Os testes unitários são executados em três momentos:

1. **Na IDE**, enquanto você programa: um clique ou um atalho executa os da classe em que você está trabalhando.
2. **No build do projeto**: `mvn test` ou `gradle test` executam todos, e se algum falhar, o build para. Ninguém consegue gerar um JAR com testes vermelhos.
3. **Na integração contínua**, cada vez que alguém envia mudanças ao repositório.

## Integração contínua

A **integração contínua** (CI, *Continuous Integration*) consiste em que um servidor, cada vez que alguém envia código ao repositório, **baixa o projeto, o compila e executa todos os testes** automaticamente. Se algo falhar, ele avisa a equipe em minutos, quando ainda é fácil saber que mudança quebrou o quê.

Ferramentas habituais: **GitHub Actions**, **GitLab CI**, **Jenkins**. No GitHub Actions basta um arquivo no repositório:

```yaml
# .github/workflows/testes.yml
name: Testes
on: [push, pull_request]

jobs:
  testar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 21
      - run: mvn --batch-mode test
```

A cada `push`, o GitHub executa os testes em uma máquina limpa e mostra uma marca verde ou vermelha ao lado do commit. Em uma *pull request*, a integração pode ser bloqueada até que os testes passem.

O passo seguinte é a **entrega contínua** (CD): se tudo passa, o sistema empacota e implanta o aplicativo automaticamente.

## Relatórios de testes

Ao executar os testes, o Maven (com o plugin *Surefire*) gera um **relatório** em `target/surefire-reports`, em formato XML, que as IDEs e os servidores de CI entendem:

```xml
<testsuite name="CalculadoraTest" tests="4" failures="1" errors="0" skipped="0" time="0.031">
  <testcase name="somaDoisPositivos" time="0.002"/>
  <testcase name="divisaoInteira" time="0.001"/>
  <testcase name="dividirPorZero" time="0.004"/>
  <testcase name="somaComNegativo" time="0.001">
    <failure message="expected: &lt;-1&gt; but was: &lt;5&gt;"/>
  </testcase>
</testsuite>
```

- **failure**: uma asserção não foi cumprida (o código não faz o esperado).
- **error**: ocorreu uma exceção inesperada durante o teste.
- **skipped**: o teste está desativado.

## Cobertura no relatório

Com o plugin **JaCoCo** obtém-se também um relatório de **cobertura** (a da lição de caixa-branca) em HTML: a porcentagem de linhas e ramos executados pelos testes, classe por classe, com o código colorido. Muitas equipes fixam um mínimo (por exemplo, 80 %) e a integração contínua falha se ele não for alcançado.

## Documentar os testes

Em projetos de certo tamanho, os testes são planejados e documentados formalmente. A norma de referência é a **ISO/IEC/IEEE 29119** (sucessora da IEEE 829). Os documentos principais são:

| Documento | Conteúdo |
| --- | --- |
| **Plano de testes** | O que será testado e o que não, com que estratégia, que recursos e cronograma, critérios para dar os testes por terminados |
| **Especificação de casos de teste** | Cada caso: identificador, objetivo, pré-condições, dados de entrada, passos, resultado esperado |
| **Registro de execução** | Que casos foram executados, quando, em que versão, com que resultado |
| **Relatório de incidentes** | Cada falha encontrada: como reproduzi-la, resultado esperado e obtido, gravidade |
| **Relatório final** | Resumo do que foi testado, resultados, incidentes abertos e avaliação da qualidade |

### Relatar um incidente

Um bom relatório de incidente (um *bug report*) permite reproduzir a falha sem perguntar nada a quem a encontrou:

| Campo | Exemplo |
| --- | --- |
| Título | A média sai errada quando um aluno não tem notas |
| Versão | 1.4.2 |
| Passos para reproduzir | 1. Criar um aluno. 2. Não lançar notas. 3. Abrir o boletim dele |
| Resultado esperado | A média aparece como «—» |
| Resultado obtido | Aparece «NaN» |
| Gravidade / prioridade | Média / alta |
| Anexos | Captura de tela, rastro |

Os incidentes são gerenciados em ferramentas como **GitHub Issues**, **GitLab** ou **Jira**, onde são atribuídos, discutidos e fechados ao serem corrigidos.

## Testes além dos unitários

Também se automatizam outros níveis:

- **De integração**, com bancos de dados reais em contêineres (Testcontainers).
- **De interface web**, que controlam um navegador real (Selenium, Playwright).
- **De desempenho e carga**, que simulam milhares de usuários (JMeter, Gatling).
- **Dublês de teste** (*mocks*, com Mockito): objetos falsos que substituem dependências lentas ou externas para testar uma classe isolada.

> **Atenção:** Um teste que às vezes falha e às vezes não (*flaky test*) é pior que não tê-lo: a equipe se acostuma a ignorar o vermelho. Se um teste depende da hora, da ordem ou da rede, conserte-o.

> **Moka:** O que não está automatizado acaba não sendo feito. Se os testes são executados sozinhos a cada mudança, não é preciso disciplina: basta olhar a cor.
