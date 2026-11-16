In some problems what matters isn't accessing any element, but **the order in which they come out**. An editor's "undo" button recovers the **last** change; a printer handles the jobs in the order they **arrived**. These are the two classic structures: the **stack** and the **queue**.

## Stack: last in, first out

A **stack** works like a pile of plates: you put on top and take from the top. It is said to be **LIFO** (*last in, first out*).

| Operation | What it does |
| --- | --- |
| `push(e)` | Pushes: puts `e` on top |
| `pop()` | Pops: removes and returns the one on top |
| `peek()` | Looks at the one on top without removing it |

In Java, the recommended class is **`ArrayDeque`**, used through the `Deque` interface:

```java-run
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<String> undo = new ArrayDeque<>();

        undo.push("type 'Hello'");
        undo.push("make bold");
        undo.push("delete line");

        System.out.println("On top: " + undo.peek());

        while (!undo.isEmpty()) {
            System.out.println("Undoing: " + undo.pop());
        }
    }
}
```

The changes are undone in the reverse order they were made. There is also a `Stack` class, but it is old and not recommended.

## What a stack is for

Stacks appear whenever you have to **go back** or **match** things: the browser history, the call stack from unit 8, or checking whether the brackets of an expression are properly closed:

```java-run
import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        String[] expressions = { "(a + [b * c])", "(a + b]", "((a)", "{[()()]}" };
        for (String e : expressions) {
            System.out.println(e + " -> " + balanced(e));
        }
    }

    static boolean balanced(String text) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : text.toCharArray()) {
            if (c == '(' || c == '[' || c == '{') {
                stack.push(c);
            } else if (c == ')' || c == ']' || c == '}') {
                if (stack.isEmpty()) {
                    return false;
                }
                char open = stack.pop();
                if ((c == ')' && open != '(') || (c == ']' && open != '[') || (c == '}' && open != '{')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }
}
```

## Queue: first in, first out

A **queue** works like the queue at the supermarket: you join at the end and leave from the front. It is **FIFO** (*first in, first out*).

| Operation | What it does | If the queue is empty |
| --- | --- | --- |
| `offer(e)` | Adds to the end | — |
| `poll()` | Removes and returns the first one | Returns `null` |
| `peek()` | Looks at the first one without removing it | Returns `null` |

(There are also `add`, `remove` and `element`, which do the same but throw an exception instead of returning `null`.)

```java-run
import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<String> printer = new ArrayDeque<>();

        printer.offer("report.pdf");
        printer.offer("invoice.pdf");
        printer.offer("photo.png");

        System.out.println("Next: " + printer.peek());

        String job;
        while ((job = printer.poll()) != null) {
            System.out.println("Printing " + job);
        }
    }
}
```

## Deque: both at once

**`Deque`** (*double-ended queue*, pronounced "deck") lets you add and remove **at both ends**. That's why the same `ArrayDeque` class works as a stack and as a queue:

| End | Add | Remove | Look |
| --- | --- | --- | --- |
| Front | `offerFirst` / `push` | `pollFirst` / `pop` | `peekFirst` |
| Back | `offerLast` / `offer` | `pollLast` | `peekLast` |

## Priority queue

A **`PriorityQueue`** doesn't serve by order of arrival, but by **priority**: the smallest according to its natural order or the `Comparator` you give it always comes out first. It's the A&E waiting room:

```java-run
import java.util.Comparator;
import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) {
        PriorityQueue<Patient> emergency =
                new PriorityQueue<>(Comparator.comparingInt(Patient::severity).reversed());

        emergency.offer(new Patient("Ada", 2));
        emergency.offer(new Patient("Alan", 5));
        emergency.offer(new Patient("Grace", 3));
        emergency.offer(new Patient("Linus", 5));

        while (!emergency.isEmpty()) {
            System.out.println("Seeing " + emergency.poll());
        }
    }
}

record Patient(String name, int severity) { }
```

Careful: when you **print** or traverse a `PriorityQueue` the elements don't appear sorted. The order is only guaranteed when taking them out with `poll`. And between two with the same priority, which comes out first isn't defined.

## LinkedList

**`LinkedList`** is another implementation of `List` that also implements `Deque`. Instead of an array, it stores each element in a node linked to the previous and the next one:

```java-run
import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        LinkedList<Integer> list = new LinkedList<>();
        list.add(20);
        list.addFirst(10);
        list.addLast(30);
        list.add(1, 15);

        System.out.println(list);
        System.out.println(list.getFirst() + " ... " + list.getLast());
        list.removeFirst();
        System.out.println(list);
    }
}
```

| | `ArrayList` | `LinkedList` |
| --- | --- | --- |
| `get(i)` | Immediate | Slow: goes through the nodes up to `i` |
| Inserting or removing at the start | Slow: shifts everything | Immediate |
| Memory | Compact | More: each node stores two links |

In practice, `ArrayList` is better for almost everything, and `ArrayDeque` is better as a stack or a queue. `LinkedList` is rarely used, but it's worth knowing because it appears in a lot of code and in exams.

> **Watch out:** `ArrayDeque` doesn't accept `null` elements, precisely because `poll` and `peek` use `null` to say "it's empty".

> **Moka:** Before choosing a collection, ask yourself in what order you are going to take the data out. The last one in: stack. The first: queue. The most urgent: priority queue.
