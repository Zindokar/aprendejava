Um programa que funciona pode estar, ao mesmo tempo, mal escrito: métodos de cem linhas, nomes que não dizem nada, o mesmo código copiado em cinco lugares. Funciona hoje, mas cada mudança custa mais que a anterior e cada correção quebra outra coisa. A **refatoração** é a disciplina de melhorar o código sem mudar o que ele faz.

## O que é refatorar

**Refatorar** é modificar a **estrutura interna** do código para torná-lo mais fácil de entender e de mudar, **sem alterar o seu comportamento observável**. No final, o programa faz exatamente o mesmo que antes, com as mesmas entradas e saídas.

Refatorar não é:

- **Corrigir erros**: isso muda o comportamento.
- **Acrescentar funcionalidades**: isso também o muda.
- **Reescrever do zero**: a refatoração avança em passos pequenos e seguros.

Kent Beck resume isso na metáfora dos **dois chapéus**: ou você está acrescentando funcionalidade, ou está refatorando, mas nunca as duas coisas ao mesmo tempo.

## Por que refatorar

- O código é lido muitas mais vezes do que é escrito. Se ele é mais fácil de entender, trabalha-se mais rápido.
- Facilita encontrar erros: o código claro esconde menos defeitos.
- Reduz a **dívida técnica**: os atalhos tomados para ir rápido e que, como uma dívida, geram juros (cada mudança custa mais) até serem pagos.
- Prepara o código para a próxima mudança: muitas vezes, refatorar primeiro torna trivial acrescentar o novo.

## Quando refatorar

- **Regra de três**: na primeira vez você faz algo; na segunda, duplica com certo incômodo; na terceira, refatora.
- **Antes de acrescentar uma funcionalidade**, se o código atual a dificulta.
- **Ao corrigir um erro**, se o código é difícil de entender.
- **Nas revisões de código** dos colegas.
- Como passo do ciclo **TDD**: vermelho, verde, refatorar.

## A rede de segurança: os testes

Como você sabe que não mudou o comportamento? Com **testes automáticos** (UT3). O processo é:

1. Garanta que existem testes e que eles **passam**.
2. Faça uma mudança **pequena**.
3. Execute os testes.
4. Se passarem, continue; se falharem, desfaça a última mudança.

Sem testes, refatorar é arriscado. Por isso as IDEs oferecem refatorações **automáticas** (renomear, extrair método, mover…), que são seguras porque a IDE entende o código.

## Maus cheiros

Martin Fowler chamou de **maus cheiros** (*code smells*) os sintomas de que o código precisa de refatoração. Não são erros (o código funciona), e sim sinais de um problema de projeto:

| Mau cheiro | Sintoma |
| --- | --- |
| **Código duplicado** | O mesmo trecho, ou quase, em vários lugares. Uma mudança obriga a modificar todos |
| **Método longo** | Um método que faz muitas coisas e não cabe na tela |
| **Classe grande** | Uma classe com atributos e métodos demais: faz coisas demais |
| **Lista de parâmetros longa** | Métodos com cinco, seis ou mais parâmetros |
| **Nomes pouco claros** | `x`, `aux`, `dados2`, `fazerCoisa()` |
| **Números mágicos** | Literais sem explicação: `if (estado == 3)`, `preco * 1.21` |
| **Comentários que explicam código confuso** | Se é preciso explicar o que ele faz, melhor reescrevê-lo para que se entenda |
| **Comandos `switch` repetidos** | O mesmo `switch` sobre um tipo em vários lugares (falta polimorfismo) |
| **Inveja de funcionalidades** | Um método que usa mais os dados de outra classe que os da sua |
| **Grupos de dados** | As mesmas três variáveis viajando sempre juntas (deveriam ser uma classe) |
| **Código morto** | Código que nunca é executado: métodos sem uso, ramos impossíveis |
| **Generalidade especulativa** | Código preparado «por via das dúvidas» para algo que nunca chegou |

## Um exemplo

Este método funciona, mas cheira mal: é longo, tem um número mágico, repete o cálculo do total e mistura calcular com imprimir.

```java-run
public class Main {
    public static void main(String[] args) {
        String[] produtos = { "teclado", "mouse", "monitor" };
        double[] precos = { 30, 15, 180 };
        int[] unidades = { 2, 3, 1 };
        imprimirNota(produtos, precos, unidades, true);
    }

    static void imprimirNota(String[] p, double[] pr, int[] u, boolean vip) {
        double t = 0;
        for (int i = 0; i < p.length; i++) {
            System.out.printf("%-10s %3d x %7.2f = %8.2f%n", p[i], u[i], pr[i], pr[i] * u[i]);
            t = t + pr[i] * u[i];
        }
        if (vip) {
            t = t - t * 0.1;
        }
        System.out.printf("Total: %.2f%n", t);
        System.out.printf("Com imposto: %.2f%n", t * 1.21);
    }
}
```

E refatorado, com **exatamente a mesma saída**:

```java-run
public class Main {
    static final double DESCONTO_VIP = 0.10;
    static final double IMPOSTO = 0.21;

    public static void main(String[] args) {
        String[] produtos = { "teclado", "mouse", "monitor" };
        double[] precos = { 30, 15, 180 };
        int[] unidades = { 2, 3, 1 };
        imprimirNota(produtos, precos, unidades, true);
    }

    static void imprimirNota(String[] produtos, double[] precos, int[] unidades, boolean ehVip) {
        for (int i = 0; i < produtos.length; i++) {
            imprimirLinha(produtos[i], unidades[i], precos[i]);
        }
        double total = aplicarDesconto(subtotal(precos, unidades), ehVip);
        System.out.printf("Total: %.2f%n", total);
        System.out.printf("Com imposto: %.2f%n", total * (1 + IMPOSTO));
    }

    static void imprimirLinha(String produto, int unidades, double preco) {
        System.out.printf("%-10s %3d x %7.2f = %8.2f%n", produto, unidades, preco, preco * unidades);
    }

    static double subtotal(double[] precos, int[] unidades) {
        double soma = 0;
        for (int i = 0; i < precos.length; i++) {
            soma += precos[i] * unidades[i];
        }
        return soma;
    }

    static double aplicarDesconto(double valor, boolean ehVip) {
        return ehVip ? valor * (1 - DESCONTO_VIP) : valor;
    }
}
```

Ficou mais longo, mas cada método faz uma coisa e se lê como uma descrição do que acontece. Além disso, agora `subtotal` e `aplicarDesconto` podem ser testados separadamente.

> **Atenção:** Refatorar não é «deixar bonito» sem motivo nem mudar código que funciona e que ninguém vai mexer. Refatora-se o código em que se trabalha, para facilitar o trabalho de agora e o seguinte.

> **Moka:** Qualquer um consegue escrever código que um computador entende. Os bons programadores escrevem código que as pessoas entendem.
