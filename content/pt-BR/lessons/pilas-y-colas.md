Há problemas em que não importa acessar qualquer elemento, e sim **em que ordem eles saem**. O botão «desfazer» de um editor recupera a **última** alteração; uma impressora atende os trabalhos na ordem em que **chegaram**. São as duas estruturas clássicas: a **pilha** e a **fila**.

## Pilha: o último a entrar é o primeiro a sair

Uma **pilha** (*stack*) funciona como uma pilha de pratos: coloca-se em cima e tira-se de cima. Diz-se que ela é **LIFO** (*last in, first out*).

| Operação | O que faz |
| --- | --- |
| `push(e)` | Empilha: coloca `e` em cima |
| `pop()` | Desempilha: tira e devolve o de cima |
| `peek()` | Olha o de cima sem tirá-lo |

Em Java, a classe recomendada é **`ArrayDeque`**, usada por meio da interface `Deque`:

```java-run
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> desfazer = new ArrayDeque<>();

        desfazer.push("escrever 'Olá'");
        desfazer.push("aplicar negrito");
        desfazer.push("apagar linha");

        System.out.println("Em cima: " + desfazer.peek());

        while (!desfazer.isEmpty()) {
            System.out.println("Desfazendo: " + desfazer.pop());
        }
    }
}
```

As alterações são desfeitas na ordem inversa à que foram feitas. Também existe uma classe `Stack`, mas ela é antiga e não é recomendada.

## Para que serve uma pilha

As pilhas aparecem sempre que é preciso **voltar atrás** ou **emparelhar** coisas: o histórico do navegador, a pilha de chamadas da UT8 ou verificar se os parênteses de uma expressão estão bem fechados:

```java-run
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        String[] expressoes = { "(a + [b * c])", "(a + b]", "((a)", "{[()()]}" };
        for (String e : expressoes) {
            System.out.println(e + " -> " + equilibrada(e));
        }
    }

    static boolean equilibrada(String texto) {
        Deque<Character> pilha = new ArrayDeque<>();
        for (char c : texto.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') {
                pilha.push(c);
            } else if (c == ')' || c == ']' || c == '}') {
                if (pilha.isEmpty()) {
                    return false;
                }
                char aberto = pilha.pop();
                if ((c == ')' && aberto != '(') || (c == ']' && aberto != '[') || (c == '}' && aberto != '{')) {
                    return false;
                }
            }
        }
        return pilha.isEmpty();
    }
}
```

## Fila: o primeiro a entrar é o primeiro a sair

Uma **fila** (*queue*) funciona como a fila do supermercado: entra-se pelo final e sai-se pelo começo. É **FIFO** (*first in, first out*).

| Operação | O que faz | Se a fila estiver vazia |
| --- | --- | --- |
| `offer(e)` | Acrescenta no final | — |
| `poll()` | Tira e devolve o primeiro | Devolve `null` |
| `peek()` | Olha o primeiro sem tirá-lo | Devolve `null` |

(Também existem `add`, `remove` e `element`, que fazem o mesmo mas lançam uma exceção em vez de devolver `null`.)

```java-run
import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<String> impressora = new ArrayDeque<>();

        impressora.offer("relatorio.pdf");
        impressora.offer("nota-fiscal.pdf");
        impressora.offer("foto.png");

        System.out.println("Próximo: " + impressora.peek());

        String trabalho;
        while ((trabalho = impressora.poll()) != null) {
            System.out.println("Imprimindo " + trabalho);
        }
    }
}
```

## Deque: as duas coisas ao mesmo tempo

**`Deque`** (*double-ended queue*, pronuncia-se «dék») permite acrescentar e tirar **pelas duas pontas**. Por isso a mesma classe `ArrayDeque` serve de pilha e de fila:

| Ponta | Acrescentar | Tirar | Olhar |
| --- | --- | --- | --- |
| Começo | `offerFirst` / `push` | `pollFirst` / `pop` | `peekFirst` |
| Final | `offerLast` / `offer` | `pollLast` | `peekLast` |

## Fila com prioridade

Uma **`PriorityQueue`** não atende por ordem de chegada, e sim por **prioridade**: sempre sai primeiro o menor segundo a sua ordem natural ou o `Comparator` que você lhe passar. É a sala de espera do pronto-socorro:

```java-run
import java.util.Comparator;
import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) {
        PriorityQueue<Paciente> prontoSocorro =
                new PriorityQueue<>(Comparator.comparingInt(Paciente::gravidade).reversed());

        prontoSocorro.offer(new Paciente("Ada", 2));
        prontoSocorro.offer(new Paciente("Alan", 5));
        prontoSocorro.offer(new Paciente("Grace", 3));
        prontoSocorro.offer(new Paciente("Linus", 5));

        while (!prontoSocorro.isEmpty()) {
            System.out.println("Atendendo " + prontoSocorro.poll());
        }
    }
}

record Paciente(String nome, int gravidade) { }
```

Atenção: ao **imprimir** ou percorrer uma `PriorityQueue`, os elementos não aparecem ordenados. A ordem só é garantida ao tirá-los com `poll`. E entre dois de mesma prioridade, não está definido qual sai antes.

## LinkedList

**`LinkedList`** é outra implementação de `List` que, além disso, implementa `Deque`. Em vez de um array, ela guarda cada elemento em um nó ligado ao anterior e ao seguinte:

```java-run
import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        LinkedList<Integer> lista = new LinkedList<>();
        lista.add(20);
        lista.addFirst(10);
        lista.addLast(30);
        lista.add(1, 15);

        System.out.println(lista);
        System.out.println(lista.getFirst() + " ... " + lista.getLast());
        lista.removeFirst();
        System.out.println(lista);
    }
}
```

| | `ArrayList` | `LinkedList` |
| --- | --- | --- |
| `get(i)` | Imediato | Lento: percorre os nós até `i` |
| Inserir ou apagar no começo | Lento: desloca tudo | Imediato |
| Memória | Compacta | Mais: cada nó guarda duas ligações |

Na prática, `ArrayList` é melhor para quase tudo, e `ArrayDeque` é melhor como pilha ou fila. `LinkedList` é pouco usada, mas convém conhecê-la porque aparece em muito código e nas provas.

> **Atenção:** `ArrayDeque` não aceita elementos `null`, justamente porque `poll` e `peek` usam `null` para dizer «está vazia».

> **Moka:** Antes de escolher uma coleção, pergunte-se em que ordem você vai tirar os dados. O último que entrou: pilha. O primeiro: fila. O mais urgente: fila com prioridade.
