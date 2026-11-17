Para que um programa escrito em uma linguagem de alto nível seja executado, alguém precisa traduzi-lo para a linguagem da máquina. Há duas grandes estratégias, **compilar** e **interpretar**, e uma terceira, a do Java, que combina as duas com uma **máquina virtual**.

## Compiladores

Um **compilador** traduz o programa **completo** antes de executá-lo. Se encontra erros, não gera nada; se não há erros, produz um arquivo em outra linguagem (normalmente código objeto ou executável) que depois é executado sem precisar do compilador.

Um compilador trabalha por **fases**:

| Fase | O que faz | Detecta |
| --- | --- | --- |
| **Análise léxica** | Divide o texto em *tokens*: palavras-chave, identificadores, números, operadores | Símbolos inválidos (`int 3x;`) |
| **Análise sintática** | Verifica se os tokens seguem a gramática e constrói uma árvore | `;` ou parênteses que faltam |
| **Análise semântica** | Verifica se o programa faz sentido: tipos, variáveis declaradas… | `int x = "olá";`, variável não declarada |
| **Geração de código intermediário** | Traduz a árvore para uma representação interna | — |
| **Otimização** | Melhora esse código: elimina cálculos desnecessários, simplifica | — |
| **Geração de código final** | Produz o código objeto | — |

As três primeiras formam a **análise** (ou *front end*); as três últimas, a **síntese** (*back end*). As mensagens de erro do `javac` vêm das fases de análise.

## Interpretadores

Um **interpretador** lê o programa e o **executa diretamente**, instrução por instrução, sem gerar um arquivo traduzido. Cada vez que o programa é executado, é preciso interpretá-lo de novo.

| | Compilador | Interpretador |
| --- | --- | --- |
| Quando traduz | Tudo, antes de executar | Na hora, enquanto executa |
| Resultado | Um arquivo executável | Nenhum: só a execução |
| Velocidade de execução | Alta | Menor |
| Erros | Todos os de compilação são detectados antes de começar | Aparecem ao chegar à linha que falha |
| Para executar é preciso | Só o executável | O interpretador instalado |
| Portabilidade | É preciso compilar para cada plataforma | O mesmo código, onde houver interpretador |

## A máquina virtual Java

O Java combina as duas ideias:

1. **O `javac` compila** o código-fonte para **bytecode** (`.class`), com todas as verificações de um compilador.
2. A **JVM** (*Java Virtual Machine*) **executa** esse bytecode em qualquer plataforma.

A JVM é um programa que simula um computador com o seu próprio conjunto de instruções. Para ser rápida, ela não se limita a interpretar: usa um compilador **JIT** (*just-in-time*) que, enquanto o programa é executado, detecta as partes que mais se repetem (os «pontos quentes») e as traduz para código de máquina nativo. Por isso um programa Java começa um pouco lento e fica mais rápido à medida que é executado.

```java-run
public class Main {
    public static void main(String[] args) {
        for (int rodada = 1; rodada <= 5; rodada++) {
            long inicio = System.nanoTime();
            long soma = 0;
            for (int i = 0; i < 5_000_000; i++) {
                soma += i % 7;
            }
            long micros = (System.nanoTime() - inicio) / 1000;
            System.out.println("Rodada " + rodada + ": " + micros + " µs (soma " + soma + ")");
        }
    }
}
```

Execute-o várias vezes: as primeiras rodadas costumam demorar mais que as últimas, quando o JIT já compilou o laço para código nativo. (Os tempos variam de uma execução para outra.)

## Componentes da plataforma Java

| Sigla | O que é | Contém |
| --- | --- | --- |
| **JVM** | A máquina virtual que executa bytecode | Carregador de classes, verificador, interpretador, JIT, coletor de lixo |
| **JRE** | Ambiente de execução: o necessário para **executar** programas Java | JVM + bibliotecas padrão |
| **JDK** | Kit de desenvolvimento: o necessário para **criar** programas Java | JRE + `javac`, `jar`, `javadoc`, `jdb`… |

Hoje em dia baixa-se diretamente o **JDK** (por exemplo, do OpenJDK, do Eclipse Temurin ou da Oracle), que inclui tudo.

A JVM também faz outras tarefas importantes:

- **Carrega** as classes conforme elas são necessárias.
- **Verifica** o bytecode antes de executá-lo, para que um `.class` manipulado não possa danificar o sistema.
- Gerencia a memória com o **coletor de lixo** (*garbage collector*): libera automaticamente os objetos para os quais nenhuma referência aponta mais. Por isso, em Java, você nunca libera memória à mão.

## Da IDE à execução

Quando você clica em «Executar» no ambiente de desenvolvimento, acontece isto:

```text
Main.java ──[javac]──► Main.class ──[java Main]──► JVM: carrega, verifica, interpreta/JIT ──► resultado
```

No terminal, isso é feito com dois comandos:

```text
javac Main.java
java Main
```

Desde o Java 11 também é possível executar diretamente `java Main.java`: compila na memória e executa, sem deixar o `.class`. É exatamente o que este playground faz com o seu código.

> **Atenção:** Não confunda a **JVM** (executa) com o **JDK** (desenvolve). Para programar você precisa do JDK; para que alguém execute o seu programa, basta um ambiente de execução.

> **Moka:** A JVM é um computador inventado que existe em todos os computadores reais. Você compila uma vez para ela, e ela cuida do resto.
