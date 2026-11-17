Os testes de caixa-preta olham o programa de fora. Os de **caixa-branca** (ou de caixa de vidro) o olham **por dentro**: são projetados a partir do **código**, com o objetivo de que os testes percorram as suas instruções, as suas decisões e os seus caminhos. Assim se descobre código que nenhum teste executa e, portanto, que ninguém verificou.

## Cobertura

A **cobertura** mede que parte do código os testes executam. Há vários critérios, do menos ao mais exigente:

| Critério | O que exige | Exemplo com `if (a > 0 && b > 0)` |
| --- | --- | --- |
| **De comandos** | Que cada instrução seja executada pelo menos uma vez | Basta um caso que entre no `if` |
| **De decisões** (de ramos) | Que cada decisão assuma o valor verdadeiro e o falso | Um caso que entre e outro que não |
| **De condições** | Que cada condição simples (`a > 0`, `b > 0`) seja verdadeira e falsa | `a` e `b` devem assumir os dois valores |
| **De caminhos** | Que todos os caminhos possíveis do programa sejam percorridos | Cresce muito rápido: com laços, pode ser infinito |

A cobertura de 100 % dos comandos é um mínimo razoável, mas não garante nada: uma linha executada não é uma linha **correta**. As ferramentas de cobertura (JaCoCo, a integrada no IntelliJ) pintam de verde as linhas executadas pelos testes e de vermelho as que não foram.

## O grafo de fluxo

Para analisar os caminhos, desenha-se o código como um **grafo de fluxo**:

- Cada **nó** representa um ou vários comandos executados em sequência, ou uma condição.
- Cada **aresta** representa uma possível passagem de um nó para outro.
- As **regiões** são as áreas fechadas delimitadas pelas arestas, contando também a exterior.

```java
static String classificar(int n) {
    String r;                       // 1
    if (n < 0) {                    // 1
        r = "negativo";             // 2
    } else if (n == 0) {            // 3
        r = "zero";                 // 4
    } else {
        r = "positivo";             // 5
    }
    return r;                       // 6
}
```

```text
        (1) n<0?
       /       \
     (2)       (3) n==0?
      |       /       \
      |     (4)       (5)
       \     |       /
        \    |      /
            (6)
```

## Complexidade ciclomática

A **complexidade ciclomática** de McCabe, V(G), mede quantos **caminhos independentes** um programa tem. Ela indica duas coisas: quão complexo é o código e **quantos casos de teste** são necessários, no mínimo, para percorrer todos os caminhos independentes. É calculada de três formas equivalentes:

| Fórmula | No exemplo |
| --- | --- |
| V(G) = arestas − nós + 2 | 7 − 6 + 2 = **3** |
| V(G) = nós predicado (de decisão) + 1 | 2 + 1 = **3** |
| V(G) = número de regiões | 2 fechadas + 1 exterior = **3** |

A segunda é a mais prática sobre o código: **conte as decisões e some um**. Cada `if`, `while`, `for`, `case` e cada `&&` ou `||` de uma condição composta acrescenta uma decisão.

| V(G) | Interpretação habitual |
| --- | --- |
| 1 – 10 | Código simples, baixo risco |
| 11 – 20 | Moderadamente complexo |
| 21 – 50 | Complexo, alto risco |
| > 50 | Não pode ser bem testado: é preciso dividi-lo |

Um método com complexidade alta é difícil de entender, de testar e de manter. Os analisadores de código (UT4) avisam quando um método a ultrapassa.

## Caminhos independentes e casos de teste

Um **caminho independente** introduz pelo menos uma aresta nova em relação aos anteriores. No exemplo, com V(G) = 3:

| Caminho | Nós | Caso de teste | Resultado esperado |
| --- | --- | --- | --- |
| C1 | 1 → 2 → 6 | n = -5 | `"negativo"` |
| C2 | 1 → 3 → 4 → 6 | n = 0 | `"zero"` |
| C3 | 1 → 3 → 5 → 6 | n = 7 | `"positivo"` |

Com esses três casos todos os comandos e todos os ramos são executados.

## Medir a cobertura

As ferramentas de cobertura contam quais linhas são executadas. A ideia pode ser imitada à mão: marcar cada ramo e ver quais deles uma bateria de testes visita.

```java-run
import java.util.TreeSet;

public class Main {
    static TreeSet<String> visitados = new TreeSet<>();

    public static void main(String[] args) {
        int[] testes = { 5, 12 };             // cobrem todos os ramos?
        for (int t : testes) {
            classificar(t);
        }
        System.out.println("Ramos visitados: " + visitados);
        System.out.println("Cobertura de ramos: " + visitados.size() + "/3");
    }

    static String classificar(int n) {
        if (n < 0) {
            visitados.add("A");
            return "negativo";
        } else if (n == 0) {
            visitados.add("B");
            return "zero";
        }
        visitados.add("C");
        return "positivo";
    }
}
```

Dois testes, e os dois pelo mesmo caminho: 33 % de cobertura de ramos. Acrescente `-1` e `0` ao array e você chegará a 100 %.

## Caixa-branca e caixa-preta

| | Caixa-preta | Caixa-branca |
| --- | --- | --- |
| Baseia-se em | A especificação | O código |
| Detecta | Funções que faltam ou não fazem o pedido | Código não testado, caminhos esquecidos, código morto |
| Não detecta | Código que ninguém testa | Funções que **faltam** (não é possível cobrir o que não existe) |
| Quando é projetada | Antes de programar | Depois de programar |

Elas se complementam: primeiro projetam-se casos de caixa-preta e depois eles são medidos com critérios de caixa-branca para acrescentar os que faltarem.

> **Atenção:** 100 % de cobertura não significa que não há erros. Significa que todas as linhas foram executadas pelo menos uma vez, não que o seu resultado foi verificado com os valores que as fazem falhar.

> **Moka:** Se para cobrir um método você precisa de vinte testes, o problema não são os testes: é o método. Divida-o.
