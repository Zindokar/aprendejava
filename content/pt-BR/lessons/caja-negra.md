Nos testes de **caixa-preta** o programa é tratado como uma caixa fechada: não se olha o código, só **o que entra e o que sai**. Os casos de teste são projetados a partir da **especificação**. Como não é possível testar com todas as entradas possíveis, são necessárias técnicas para escolher algumas poucas que representem todas. As duas fundamentais são as **classes de equivalência** e a **análise de valores-limite**.

## Classes de equivalência

Uma **classe de equivalência** é um conjunto de entradas para as quais se espera que o programa se comporte **da mesma forma**. Se ele funciona com um valor da classe, supõe-se que funciona com todos; se falha com um, vai falhar com todos. Basta, portanto, **um caso de teste por classe**.

É preciso identificar classes **válidas** (entradas corretas) e **inválidas** (entradas que o programa deve rejeitar).

### Exemplo

> Especificação: a função recebe a **idade** de uma pessoa (inteiro) e devolve `"menor"` se ela tiver menos de 18 anos, `"adulto"` de 18 a 64 e `"aposentado"` de 65 a 120. Qualquer outro valor é um erro.

| Entrada | Classes válidas | Classes inválidas |
| --- | --- | --- |
| Idade | V1: 0 ≤ idade ≤ 17; V2: 18 ≤ idade ≤ 64; V3: 65 ≤ idade ≤ 120 | I1: idade < 0; I2: idade > 120; I3: não é um número inteiro |

Casos de teste: um por classe, por exemplo 10 (V1), 40 (V2), 80 (V3), -5 (I1), 150 (I2), "abc" (I3).

### Regras para identificar classes

| Se a especificação diz… | Classes |
| --- | --- |
| Um **intervalo** de valores (de 1 a 99) | Uma válida (dentro) e duas inválidas (abaixo e acima) |
| Uma **quantidade** concreta de valores (de 1 a 3 sobrenomes) | Uma válida e duas inválidas (nenhum, mais de três) |
| Um **conjunto** de valores tratados de forma diferente (DS, Informática, Redes) | Uma válida para cada valor e uma inválida (qualquer outro) |
| Uma **condição** que deve ser cumprida (começa com letra) | Uma válida (cumpre) e uma inválida (não cumpre) |

Ao combiná-las em casos de teste: cada caso válido pode cobrir **várias classes válidas** ao mesmo tempo, mas cada caso inválido deve cobrir **uma única classe inválida**. Se um caso tivesse dois dados incorretos, ao rejeitá-lo você não saberia qual dos dois foi detectado.

## Análise de valores-limite

A experiência mostra que os erros se acumulam nas **bordas** das classes: `<` em vez de `<=`, um laço que dá uma volta a mais, um array que começa em 1… A análise de valores-limite completa as classes de equivalência escolhendo os valores **exatamente nas bordas e dos seus lados**.

Para um intervalo de `a` a `b`, testam-se: **a−1, a, a+1, b−1, b, b+1**.

No exemplo da idade, os limites de V2 (18 a 64) dão: 17, 18, 19, 63, 64, 65. E os do intervalo completo: -1, 0, 120, 121.

```java-run
public class Main {
    public static void main(String[] args) {
        int[] casos = { -1, 0, 17, 18, 64, 65, 120, 121 };
        for (int idade : casos) {
            System.out.println(idade + " → " + classificar(idade));
        }
    }

    // Os valores-limite detectam o defeito?
    static String classificar(int idade) {
        if (idade < 0 || idade > 120) return "erro";
        if (idade < 18) return "menor";
        if (idade < 64) return "adulto";
        return "aposentado";
    }
}
```

O caso `64` dá «aposentado» quando a especificação diz «adulto». Um valor qualquer da classe, como 40, nunca o teria detectado.

## Outras técnicas de caixa-preta

- **Suposição de erros**: usar a experiência para testar os casos que costumam falhar: o zero, a string vazia, `null`, listas com um único elemento, valores repetidos, caracteres especiais.
- **Tabelas de decisão**: quando o resultado depende de **combinações de condições**, faz-se uma tabela com todas as combinações e a ação esperada em cada uma, e cada coluna é um caso de teste.
- **Transição de estados**: quando o sistema tem estados (um pedido pendente, enviado, entregue), testam-se as transições válidas e as inválidas.

## Vantagens e limites

A caixa-preta testa o que o usuário vê e pode ser preparada **antes** de escrever o código, só com a especificação. Mas não garante ter passado por todo o código: pode sobrar código que nenhum teste executa. Para isso existe a caixa-branca, que você verá na próxima lição. As duas técnicas se complementam.

> **Atenção:** Lembre-se de incluir sempre as classes **inválidas**. Um programa que funciona com os dados corretos mas quebra com um incorreto está igualmente errado.

> **Moka:** Se você só pode escolher alguns poucos casos, escolha as bordas. É lá que se escondem quase todos os erros.
