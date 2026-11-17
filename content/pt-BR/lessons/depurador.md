Os testes dizem a você **que** algo falha; encontrar **onde** e **por quê** é a **depuração**. Encher o código de `System.out.println` funciona para programas pequenos, mas a ferramenta profissional é o **depurador** (*debugger*) da IDE, que permite parar o programa, olhar dentro dele e avançar instrução por instrução.

> **Neste playground** não há depurador interativo. Os exemplos desta lição são executados normalmente; para praticar com o depurador, copie-os na sua IDE e siga os passos indicados.

## O processo de depuração

1. **Reproduzir** a falha: encontrar uma entrada que sempre a provoque. Sem isso, não há como saber se ela foi corrigida.
2. **Localizar** o defeito: reduzir a área do código onde ele pode estar.
3. **Entender** a causa: não basta ver onde, é preciso saber por quê.
4. **Corrigir** o defeito.
5. **Verificar** se a falha desapareceu e se nada mais foi quebrado (testes de regressão). O ideal é transformar a entrada que falhava em um novo caso de teste.

## Pontos de interrupção

Um **ponto de interrupção** (*breakpoint*) é uma marca em uma linha onde o programa **para** ao ser executado em modo de depuração. Ele é colocado clicando na margem esquerda do editor, ao lado do número da linha (aparece um ponto vermelho). Depois o programa é iniciado com «Depurar» (o ícone do inseto) em vez de «Executar».

Quando ele para, a IDE mostra:

- **Variáveis**: o valor atual de todas as variáveis locais e dos atributos do objeto.
- **Pilha de chamadas** (*frames*): que método chamou qual até chegar ali. É a mesma informação do rastro de uma exceção, mas ao vivo.
- **Expressões observadas** (*watches*): expressões recalculadas a cada passo, como `total / contador` ou `lista.size()`.

### Pontos de interrupção especiais

- **Condicionais**: só param se uma condição for cumprida, por exemplo `i == 500`. Imprescindíveis em laços longos.
- **De exceção**: param o programa no momento em que uma exceção de um tipo é lançada, antes que ela se propague.
- **De registro** (*logpoints*): não param, só escrevem uma mensagem no console. Como um `println` que não suja o código.

## Avançar passo a passo

Com o programa parado, controla-se a execução:

| Ação | Atalho (IntelliJ) | O que faz |
| --- | --- | --- |
| **Step over** (passar por cima) | F8 | Executa a linha atual inteira e para na seguinte. Se há uma chamada a um método, executa-o sem entrar |
| **Step into** (entrar) | F7 | Se a linha chama um método, entra nele e para na sua primeira linha |
| **Step out** (sair) | Shift+F8 | Termina o método atual e para ao voltar a quem o chamou |
| **Run to cursor** | Alt+F9 | Continua até a linha onde está o cursor |
| **Resume** (continuar) | F9 | Continua executando até o próximo ponto de interrupção |
| **Evaluate expression** | Alt+F8 | Calcula qualquer expressão com os valores atuais |

Também é possível **mudar o valor de uma variável** no meio do programa, para testar o que aconteceria com outro valor sem recomeçar.

## Um exemplo para praticar

Este programa deveria calcular a média das notas aprovadas, mas dá um resultado errado:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = { 4, 7, 9, 3, 5 };
        System.out.println("Média dos aprovados: " + mediaAprovados(notas));
    }

    static double mediaAprovados(int[] notas) {
        int soma = 0;
        int aprovados = 0;
        for (int i = 0; i < notas.length; i++) {
            if (notas[i] >= 5) {
                soma += notas[i];
            }
            aprovados++;
        }
        return (double) soma / aprovados;
    }
}
```

A média de 7, 9 e 5 é 7, mas sai 4,2. Para encontrar a falha na sua IDE:

1. Coloque um ponto de interrupção na linha `if (notas[i] >= 5)`.
2. Inicie em modo de depuração e observe `soma` e `aprovados`.
3. Avance com *step over* volta a volta: você verá que `aprovados` também sobe quando a nota é 4.

O `aprovados++` está fora do `if`. Um `println` dentro do laço teria levado à mesma conclusão, mas o depurador não obriga a mexer no código.

## Depurar sem depurador

Quando não há depurador disponível (em um servidor, neste playground), recorre-se a:

- **Rastros** com `System.err.println`, que não se misturam com a saída normal.
- **Logs** com níveis, usando uma biblioteca de *logging* (`java.util.logging`, SLF4J): ficam no código e são ativados quando necessário.
- **Asserções**: `assert condição : "mensagem";` verifica algo que deveria ser sempre verdadeiro e lança `AssertionError` se não for. Só são verificadas se a JVM for iniciada com `-ea` (*enable assertions*).
- **Reduzir o problema**: tirar código até ficar com o mínimo que continua falhando.

## Erros típicos descobertos ao depurar

- Variáveis atualizadas no lugar errado (dentro ou fora de um bloco).
- Laços que dão uma volta a mais ou a menos (*off-by-one*).
- Condições com `<` em vez de `<=`, ou com `&&` em vez de `||`.
- Comparar textos com `==` em vez de `equals`.
- Divisão inteira onde se esperava decimal.
- Um objeto modificado por meio de outra referência (UT4 de Programação).

> **Atenção:** Não «conserte» uma falha mudando coisas ao acaso até funcionar. Se você não sabe por que ela parou de falhar, provavelmente escondeu o defeito, não o corrigiu.

> **Moka:** O depurador deixa você ver o que o programa realmente faz, não o que você acha que ele faz. Quase sempre o erro está na diferença entre as duas coisas.
