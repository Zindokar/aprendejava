Encontrar a olho todos os maus cheiros, os erros suspeitos e as infrações de estilo de um projeto de milhares de linhas é impossível. Os **analisadores de código estático** fazem isso automaticamente: leem o código, **sem executá-lo**, e avisam dos problemas que encontram.

## Análise estática e dinâmica

- **Análise estática**: examina o código-fonte (ou o bytecode) sem executá-lo. Encontra problemas de estilo, possíveis erros e maus cheiros.
- **Análise dinâmica**: observa o programa enquanto ele é executado: os testes, a cobertura, os profilers de desempenho.

O compilador já faz uma análise estática básica (tipos, sintaxe). Os analisadores vão muito além.

## O que eles detectam

| Categoria | Exemplos |
| --- | --- |
| **Possíveis erros** (*bugs*) | Comparar `String` com `==`; um possível `NullPointerException`; um recurso que não é fechado; `equals` sem `hashCode`; uma condição sempre verdadeira |
| **Maus cheiros** | Métodos longos ou complexos demais; código duplicado; parâmetros demais; código morto; variáveis sem uso |
| **Estilo** | Nomes que não seguem as convenções; linhas longas demais; chaves mal colocadas; `import` sem uso |
| **Segurança** | Senhas escritas no código; consultas SQL montadas concatenando texto (risco de injeção); uso de algoritmos inseguros |
| **Métricas** | Complexidade ciclomática, linhas de código, porcentagem de duplicação, cobertura |

## Ferramentas para Java

| Ferramenta | Especialidade |
| --- | --- |
| **Checkstyle** | Estilo e convenções de código (por exemplo, as do Google ou as da Sun) |
| **PMD** | Maus cheiros e más práticas; inclui o CPD, que detecta código copiado e colado |
| **SpotBugs** | Erros prováveis, analisando o bytecode (sucessor do FindBugs) |
| **SonarQube / SonarLint** | Plataforma que combina tudo isso: erros, vulnerabilidades, maus cheiros, cobertura, dívida técnica |
| **Inspeções da IDE** | IntelliJ e Eclipse trazem centenas de regras integradas |

## Como são usados

**Na IDE**, enquanto você digita: o plugin (SonarLint, Checkstyle) sublinha os problemas como se fossem avisos do compilador e costuma oferecer a correção.

**No build**, com Maven ou Gradle: acrescenta-se o plugin do analisador e o build falha se certos limites forem ultrapassados.

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-checkstyle-plugin</artifactId>
    <version>3.5.0</version>
    <configuration>
        <configLocation>google_checks.xml</configLocation>
        <failOnViolation>true</failOnViolation>
    </configuration>
</plugin>
```

**Na integração contínua**: o servidor analisa cada mudança e publica um relatório. O SonarQube define **barreiras de qualidade** (*quality gates*): por exemplo, «o código novo não pode ter erros graves, deve ter pelo menos 80 % de cobertura e menos de 3 % de duplicação». Se elas não forem cumpridas, a *pull request* não pode ser mesclada.

## Gravidade dos avisos

Os analisadores classificam o que encontram por gravidade, tipicamente de **bloqueante** ou **crítico** (com certeza é um erro ou uma vulnerabilidade grave) a **menor** ou **informativo** (estilo). Nem todo aviso exige ação, mas todos merecem uma olhada.

Quando um aviso é um **falso positivo** (o analisador se engana), ele pode ser suprimido de forma explícita e justificada, por exemplo com `@SuppressWarnings("nome-da-regra")` e um comentário que explique por quê. O que não se deve fazer é desativar regras só para que ele pare de reclamar.

## Um analisador em miniatura

A ideia de um analisador é simples: percorrer o código procurando padrões problemáticos. Este exemplo procura dois dos erros mais típicos de iniciante:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] codigo = {
            "String nome = teclado.next();",
            "if (nome == \"Ada\") {",
            "    System.out.println(\"Olá\");",
            "}",
            "int resultado = total / quantidade;",
            "catch (Exception e) { }",
        };

        for (int i = 0; i < codigo.length; i++) {
            String linha = codigo[i];
            if (linha.matches(".*==\\s*\".*")) {
                System.out.println("Linha " + (i + 1) + ": compara uma String com ==; use equals()");
            }
            if (linha.matches(".*catch\\s*\\(.*\\)\\s*\\{\\s*\\}.*")) {
                System.out.println("Linha " + (i + 1) + ": catch vazio; a exceção é ignorada");
            }
        }
    }
}
```

Os analisadores reais não trabalham com texto, e sim com a **árvore sintática** do código (a mesma que o compilador constrói), e por isso entendem o programa com muito mais precisão.

> **Atenção:** Um analisador sem avisos não garante um código correto, assim como 100 % de cobertura não garante que não haja erros. São ferramentas que complementam os testes e as revisões de código, não as substituem.

> **Moka:** Deixe a máquina vigiar o mecânico (estilo, erros típicos) para que as revisões entre pessoas se concentrem no importante: o projeto e a lógica.
