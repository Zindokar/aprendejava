Quando você passa uma variável para um método, o método trabalha com **a sua** variável ou com uma cópia? É uma das perguntas clássicas de qualquer prova de programação, e em Java a resposta é simples: **sempre com uma cópia**. Java passa todos os argumentos **por valor**.

## Os parâmetros são cópias

Ao chamar um método, o valor de cada argumento é **copiado** no parâmetro correspondente. A partir daí são duas variáveis independentes: mudar o parâmetro não afeta a variável original.

```java-run
public class Main {
    public static void main(String[] args) {
        int saldo = 100;
        dobrar(saldo);
        System.out.println("Em main: " + saldo);
    }

    static void dobrar(int quantia) {
        quantia = quantia * 2;
        System.out.println("Em dobrar: " + quantia);
    }
}
```

`saldo` continua valendo 100. O método recebeu uma cópia do valor, dobrou-a e, ao terminar, essa cópia desapareceu junto com o resto das suas variáveis locais. Daria no mesmo se o parâmetro também se chamasse `saldo`: continuariam sendo duas variáveis diferentes.

## A forma correta: devolver o resultado

Se você quer que um método «mude» um dado de quem o chama, faça com que ele **devolva** o valor novo e atribua-o você mesmo:

```java-run
public class Main {
    public static void main(String[] args) {
        int saldo = 100;
        saldo = dobrar(saldo);
        System.out.println("Em main: " + saldo);
    }

    static int dobrar(int quantia) {
        return quantia * 2;
    }
}
```

Assim fica à vista, na própria chamada, que `saldo` muda. Um método que não pode mexer nas suas variáveis é um método **em que você pode confiar**.

## A troca impossível

O exemplo clássico: um método que troque duas variáveis. Com primitivos, em Java **não é possível**:

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 1;
        int b = 2;
        trocar(a, b);
        System.out.println("a = " + a + ", b = " + b);
    }

    static void trocar(int x, int y) {
        int aux = x;
        x = y;
        y = aux;
    }
}
```

O método troca suas cópias `x` e `y`, que desaparecem ao terminar. `a` e `b` nem ficam sabendo.

## Tipos primitivos e tipos referência

Para entender o resto da lição é preciso distinguir duas famílias de tipos:

| | Tipos primitivos | Tipos referência |
| --- | --- | --- |
| Quais são | `int`, `double`, `char`, `boolean`... | `String`, `Scanner`, arrays e qualquer objeto |
| O que a variável guarda | O **valor** diretamente | Uma **referência**: o «endereço» onde o objeto está |

Uma variável de tipo referência não contém o objeto, mas uma **seta** que aponta para ele. Pense no controle remoto de uma TV: o controle não é a TV, mas serve para manejá-la.

## Passar uma referência

Java continua passando por valor, mas agora o que é copiado é **a referência**. O método recebe uma cópia do controle... que aponta para **a mesma TV**. Por isso ele pode modificar o **conteúdo** do objeto.

Você vai ver isso com um **array**, uma variável que guarda vários valores numerados (você vai estudá-los a fundo na unidade 5; aqui basta saber que `notas[0]` é seu primeiro valor):

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {4, 6, 8};
        aumentarPrimeira(notas);
        System.out.println(notas[0]);
    }

    static void aumentarPrimeira(int[] lista) {
        lista[0] = lista[0] + 1;
    }
}
```

Imprime `5`: `notas` e `lista` são duas referências diferentes, mas apontam para o **mesmo array**, e o método mudou o que há dentro dele.

O que o método **não** pode fazer é que a variável original aponte para outro objeto. Se ele reatribuir o parâmetro, só muda a sua cópia da referência:

```java-run
public class Main {
    public static void main(String[] args) {
        int[] notas = {4, 6, 8};
        substituir(notas);
        System.out.println(notas[0]);
    }

    static void substituir(int[] lista) {
        lista = new int[] {0, 0, 0};   // a cópia agora aponta para outro array
        lista[0] = 99;
    }
}
```

Continua imprimindo `4`.

## O caso da String

`String` é um tipo referência, mas com uma particularidade: as `String` são **imutáveis**, ou seja, seu conteúdo não pode ser mudado depois de criadas. Qualquer operação que parece modificar um texto na verdade cria **outro** texto novo. Por isso, para efeitos práticos, uma `String` passada a um método se comporta como um primitivo: a original nunca muda.

```java-run
public class Main {
    public static void main(String[] args) {
        String nome = "Ada";
        acrescentarSobrenome(nome);
        System.out.println(nome);
    }

    static void acrescentarSobrenome(String texto) {
        texto = texto + " Lovelace";
    }
}
```

## Resumo

| Se o método... | Quem chama percebe? |
| --- | --- |
| Atribui um valor novo a um parâmetro primitivo | Não |
| Atribui um objeto novo a um parâmetro referência | Não |
| Modifica o **conteúdo** do objeto para o qual o parâmetro aponta | **Sim** |

> **Atenção:** «Java passa os objetos por referência» é uma frase que você vai ouvir com frequência e que é **falsa**. Java passa sempre por valor; o que acontece é que, com os objetos, o valor copiado é uma referência.

> **Moka:** Regra de bolso: um método nunca pode mudar **para onde aponta** a sua variável, mas pode mudar **o que há dentro** daquilo para onde ela aponta.
