Com condicionais e laços seus programas já podem errar de formas interessantes: compilam, são executados... e dão um resultado que não é o esperado. Encontrar e corrigir essas falhas se chama **depurar** (*debugging*), e é uma habilidade que se treina assim como a de programar.

## Três tipos de erro

| Tipo | Quando aparece | Quem o detecta | Exemplo |
| --- | --- | --- | --- |
| **De compilação** | Ao compilar | O compilador | Falta um `;`, uma variável não declarada |
| **De execução** | Durante a execução | A JVM, com uma exceção | Dividir por zero |
| **Lógico** | Nunca «aparece» | **Você**, ao conferir os resultados | Somar onde era preciso subtrair |

Os dois primeiros avisam. O erro lógico é o perigoso: o programa termina sem reclamar e entrega um resultado errado. Para encontrá-lo é preciso saber o que o programa faz **de verdade**, o que nem sempre coincide com o que você achava ter escrito.

## O teste de mesa: executar o programa à mão

Fazer um **teste de mesa** (ou rastreamento) é seguir o programa passo a passo, anotando em uma tabela o valor de cada variável. Faça isso com este código antes de executá-lo:

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 3;
        int b = 10;

        while (a < b) {
            a += 2;
            b--;
        }

        System.out.println(a + " " + b);
    }
}
```

| Passo | `a` | `b` | `a < b` |
| --- | --- | --- | --- |
| Início | 3 | 10 | verdadeiro → entra |
| 1.ª volta | 5 | 9 | verdadeiro → repete |
| 2.ª volta | 7 | 8 | verdadeiro → repete |
| 3.ª volta | 9 | 7 | falso → sai |

A saída é `9 7`. A regra de ouro do teste de mesa: **não pense no que o programa «deveria» fazer; faça o que cada linha diz**, como a máquina faria.

## Rastreamento com println

Quando o programa é longo, deixe que ele mesmo conte o que faz: acrescente `println` temporários que mostrem as variáveis nos pontos-chave. Este programa deveria somar os números de 1 a 5 (15), mas imprime outra coisa:

```java-run
public class Main {
    public static void main(String[] args) {
        int soma = 0;

        for (int i = 1; i < 5; i++) {
            soma += i;
            System.out.println("[rastro] i=" + i + " soma=" + soma);
        }

        System.out.println("Total: " + soma);
    }
}
```

O rastreamento deixa à vista: o laço nunca chega a `i=5`. A falha está na condição (`i < 5` em vez de `i <= 5`). Corrija e, quando funcionar, **apague as linhas de rastreamento**: elas não fazem parte do programa.

## Um método para depurar

1. **Reproduza a falha.** Encontre uma entrada concreta com a qual ela sempre aconteça.
2. **Compare** o que você esperava com o que obtém. Em que exatamente eles diferem?
3. **Delimite.** Com um rastreamento, localize o primeiro momento em que uma variável tem um valor inesperado. O erro está logo antes.
4. **Formule uma hipótese** («o laço dá uma volta a menos») e verifique-a.
5. **Corrija uma única coisa** e teste de novo. Mudar três coisas ao mesmo tempo torna impossível saber qual era a certa.
6. **Teste outros casos**, sobretudo os limites: o zero, um único dado, o valor máximo, os números negativos.

## O depurador

Os ambientes de desenvolvimento (IntelliJ IDEA, Eclipse, VS Code...) incluem um **depurador** (*debugger*), uma ferramenta que faz o rastreamento por você:

- Um **ponto de parada** (*breakpoint*) interrompe o programa na linha que você marcar.
- Com o programa parado você pode **inspecionar** o valor de todas as variáveis.
- Você pode avançar **passo a passo**: uma linha de cada vez (*step over*) ou entrando nos métodos (*step into*).
- Também pode **retomar** a execução até o próximo ponto de parada.

É exatamente a mesma ideia da tabela do teste de mesa, mas automática. Você vai usá-lo a fundo no módulo de Ambientes de Desenvolvimento; aqui no site, seu depurador são os testes de mesa à mão e os `println`.

## Falhas típicas desta unidade

Quando algo não funcionar, revise primeiro esta lista:

- `=` onde você queria `==`, ou `&&` onde queria `||`.
- Um ponto e vírgula solto depois de `if (...)`, `while (...)` ou `for (...)`.
- Chaves faltando: o `if` ou o laço só controla a primeira instrução.
- **Erro por um**: `<` onde ia `<=`, ou começar em 1 em vez de 0.
- Contadores ou acumuladores sem inicializar, ou **inicializados dentro do laço**.
- A variável de controle que nunca muda: laço infinito.
- Divisão inteira onde eram necessários decimais.
- No `switch` clássico, um `break` esquecido.

> **Atenção:** Quando um programa falha, a tentação é mudar coisas ao acaso até funcionar. Mesmo que acabe funcionando, você não saberá por quê, e a falha voltará. Primeiro entenda; depois corrija.

> **Moka:** Um conselho de veterano: explique o código linha a linha para alguém, nem que seja para um patinho de borracha. No meio da explicação você costuma encontrar a falha sozinho. Os programadores chamam isso, muito a sério, de *depuração do patinho de borracha*.
