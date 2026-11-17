Uma variável de tipo objeto guarda uma referência, não o objeto. Dessa ideia tão simples saem três consequências que explicam boa parte dos erros de um programa Java: duas variáveis podem compartilhar um objeto, uma variável pode não se referir a **nenhum**, e um objeto pode ficar sem ninguém que o segure.

## Atribuir copia a referência, não o objeto

Com tipos primitivos, `b = a` copia o valor: depois eles são independentes. Com objetos, `b = a` copia **a referência**: as duas variáveis passam a apontar para o **mesmo objeto**.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("Olá");
        StringBuilder b = a;      // nenhum objeto novo é criado

        b.append(" mundo");

        System.out.println(a);
        System.out.println(b);
    }
}
```

Há só **um** `new`, então há só **um** objeto, com dois nomes. O que se faz por meio de `b` é visto por meio de `a`. Isso se chama ter **aliases** ou referências compartilhadas.

```text
   a ───┐
        ├──▶  StringBuilder "Olá mundo"
   b ───┘
```

Se você quer dois objetos independentes, precisa criar dois: `StringBuilder b = new StringBuilder(a);` constrói uma cópia.

## Comparar referências: ==

Com objetos, o operador `==` **não compara o conteúdo**: compara as referências. Ele responde à pergunta «são o mesmo objeto?», não a «são iguais?».

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("Java");
        StringBuilder b = new StringBuilder("Java");
        StringBuilder c = a;

        System.out.println(a == b);   // dois objetos diferentes com o mesmo texto
        System.out.println(a == c);   // o mesmo objeto
    }
}
```

Para comparar o **conteúdo** de dois objetos usa-se o método `equals`, como você vai ver com as `String` na próxima lição.

## null: a referência a nada

Uma variável de tipo objeto pode não apontar para nenhum objeto. Esse «nada» tem um valor especial: **`null`**.

```java
String nome = null;     // a variável existe, mas não se refere a nenhum objeto
```

`null` só vale para tipos referência: um `int` não pode ser `null`. Serve para representar a ausência de dado: «ainda não foi escolhido», «não foi encontrado».

## NullPointerException

O problema chega quando você tenta **usar** um objeto que não existe. Se você chamar um método sobre uma variável que vale `null`, o programa para com a exceção mais famosa de Java:

```java-run
public class Main {
    public static void main(String[] args) {
        String nome = null;
        System.out.println(nome.length());
    }
}
```

`NullPointerException` (abreviada **NPE**) significa sempre a mesma coisa: você colocou um ponto depois de algo que valia `null`. A mensagem de erro indica em que linha aconteceu e que método se tentava chamar.

A forma de se proteger é **verificar antes de usar**:

```java-run
public class Main {
    public static void main(String[] args) {
        String nome = null;

        if (nome != null) {
            System.out.println(nome.length());
        } else {
            System.out.println("Não há nome");
        }
    }
}
```

Graças ao curto-circuito, é possível verificar e usar na mesma condição, sempre com a verificação **primeiro**: `if (nome != null && nome.length() > 3)`.

## null não é um texto vazio

Não confunda estas três situações:

| Valor | O que significa | `length()` |
| --- | --- | --- |
| `null` | Não há objeto | NullPointerException |
| `""` | Há uma `String` com zero caracteres | `0` |
| `" "` | Há uma `String` com um espaço | `1` |

## O coletor de lixo

O que acontece com um objeto quando nenhuma variável o referencia mais? Ele se torna **inalcançável**: o programa não tem como voltar a usá-lo.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder texto = new StringBuilder("primeiro");
        texto = new StringBuilder("segundo");   // o objeto "primeiro" fica sem referências

        System.out.println(texto);
    }
}
```

Em outras linguagens, como C, o programador precisa liberar a memória à mão, e esquecer provoca vazamentos de memória. Em Java, quem cuida disso é o **coletor de lixo** (*garbage collector*): um mecanismo da JVM que, de tempos em tempos, localiza os objetos inalcançáveis e recupera a memória que eles ocupavam.

Três ideias sobre o coletor:

- Ele é **automático**: não é preciso chamá-lo e não existe um `delete`.
- Um objeto é candidato a ser coletado quando **não resta nenhuma referência** para ele (por exemplo, ao atribuir `null` ou outro objeto à variável, ou ao terminar o método onde a variável local vivia).
- **Não se sabe quando** ele vai agir: quem decide é a JVM.

## Resumo

| Operação | Com primitivos | Com objetos |
| --- | --- | --- |
| `b = a` | Copia o valor | Copia a referência: mesmo objeto |
| `a == b` | Compara os valores | Compara se são o mesmo objeto |
| Valor «vazio» | Não existe (sempre há um valor) | `null` |

> **Atenção:** Uma `NullPointerException` não se corrige «colocando um try». Corrige-se descobrindo **por que** aquela variável valia `null`: você esqueceu o `new`? Um método devolveu `null` porque não encontrou o que procurava?

> **Moka:** Tony Hoare, que inventou a referência nula em 1965, chamou-a anos depois de seu «erro de um bilhão de dólares», por todas as falhas que ela causou. Verifique seus `null` e você vai economizar sua parte da conta.
