import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'secuencia-1',
    type: 'code',
    title: 'Implementing a sequence diagram',
    prompt:
      'Implement the methods so that the program follows **exactly** this sequence diagram (each method prints the message it **sends**, in the format `Source -> Target: method`, just before making the call):\n\n```plantuml\n@startuml\nparticipant Shop\nparticipant Warehouse\nparticipant Gateway\nShop -> Warehouse : inStock(product)\nWarehouse --> Shop : boolean\nalt in stock\n    Shop -> Gateway : charge(amount)\n    Gateway --> Shop : boolean\n    opt charge accepted\n        Shop -> Warehouse : reserve(product)\n    end\nend\n@enduml\n```\n\n`Shop.buy` returns `"bought"`, `"out of stock"` or `"payment rejected"`. The warehouse has stock of the products read on the first line; the gateway accepts amounts of up to 100.\n\nFor the input:\n\n```text\nkeyboard mouse\nkeyboard 30\n```\n\nThe output is:\n\n```text\nShop -> Warehouse: inStock\nShop -> Gateway: charge\nShop -> Warehouse: reserve\nbought\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Warehouse warehouse = new Warehouse(List.of(keyboard.nextLine().trim().split(" ")));
        Shop shop = new Shop(warehouse, new Gateway());
        String product = keyboard.next();
        double amount = keyboard.nextDouble();
        System.out.println(shop.buy(product, amount));
    }
}

class Shop {
    private final Warehouse warehouse;
    private final Gateway gateway;

    Shop(Warehouse warehouse, Gateway gateway) {
        this.warehouse = warehouse;
        this.gateway = gateway;
    }

    String buy(String product, double amount) {
        // Complete following the diagram
        return "";
    }
}

class Warehouse {
    private final List<String> products;

    Warehouse(List<String> products) {
        this.products = products;
    }

    boolean inStock(String product) {
        return products.contains(product);
    }

    void reserve(String product) {
        // (here the product would be marked as reserved)
    }
}

class Gateway {
    boolean charge(double amount) {
        return amount <= 100;
    }
}
`,
    hint: 'First `System.out.println("Shop -> Warehouse: inStock");` and the call. If there is no stock, `return "out of stock";`. Then, the same with `charge` and, if the charge is accepted, with `reserve`.',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        Warehouse warehouse = new Warehouse(List.of(keyboard.nextLine().trim().split(" ")));
        Shop shop = new Shop(warehouse, new Gateway());
        String product = keyboard.next();
        double amount = keyboard.nextDouble();
        System.out.println(shop.buy(product, amount));
    }
}

class Shop {
    private final Warehouse warehouse;
    private final Gateway gateway;

    Shop(Warehouse warehouse, Gateway gateway) {
        this.warehouse = warehouse;
        this.gateway = gateway;
    }

    String buy(String product, double amount) {
        System.out.println("Shop -> Warehouse: inStock");
        if (!warehouse.inStock(product)) {
            return "out of stock";
        }
        System.out.println("Shop -> Gateway: charge");
        if (!gateway.charge(amount)) {
            return "payment rejected";
        }
        System.out.println("Shop -> Warehouse: reserve");
        warehouse.reserve(product);
        return "bought";
    }
}

class Warehouse {
    private final List<String> products;

    Warehouse(List<String> products) {
        this.products = products;
    }

    boolean inStock(String product) {
        return products.contains(product);
    }

    void reserve(String product) {
    }
}

class Gateway {
    boolean charge(double amount) {
        return amount <= 100;
    }
}
`,
    require: [
      { pattern: 'warehouse\\s*\\.\\s*inStock\\s*\\(', message: 'The shop must send the `inStock` message to the warehouse.' },
      { pattern: 'gateway\\s*\\.\\s*charge\\s*\\(', message: 'The shop must send the `charge` message to the gateway.' },
      { pattern: 'warehouse\\s*\\.\\s*reserve\\s*\\(', message: 'The shop must send the `reserve` message to the warehouse.' },
    ],
    tests: [
      { name: 'Complete purchase', stdin: 'keyboard mouse\nkeyboard 30\n', expected: 'Shop -> Warehouse: inStock\nShop -> Gateway: charge\nShop -> Warehouse: reserve\nbought\n' },
      { name: 'Out of stock', stdin: 'keyboard\nmonitor 30\n', expected: 'Shop -> Warehouse: inStock\nout of stock\n' },
      { name: 'Payment rejected', stdin: 'monitor\nmonitor 250\n', expected: 'Shop -> Warehouse: inStock\nShop -> Gateway: charge\npayment rejected\n' },
    ],
  },
  {
    id: 'secuencia-2',
    type: 'quiz',
    title: 'The time axis',
    prompt: 'In a sequence diagram, how is the passing of time represented?',
    options: ['From left to right', 'From top to bottom', 'With numbers on the arrows', 'It isn\'t represented'],
    answer: 1,
    explanation: 'The messages are read from top to bottom in the order in which they happen. Numbers belong to the communication diagram.',
  },
  {
    id: 'secuencia-3',
    type: 'quiz',
    title: 'Synchronous',
    prompt: 'What does a **synchronous** message indicate?',
    options: [
      'That the sender keeps working without waiting for a reply',
      'That the sender waits for the receiver to finish and reply, as in a normal method call',
      'That the message is sent to all the objects',
      'That the object is destroyed',
    ],
    answer: 1,
    explanation: 'It is drawn with a filled arrowhead; the asynchronous one, with an open head.',
  },
  {
    id: 'secuencia-4',
    type: 'quiz',
    title: 'Fragments',
    prompt: 'Which combined fragment represents a loop?',
    options: ['`alt`', '`opt`', '`loop`', '`par`'],
    answer: 2,
    explanation: '`alt` is an alternative (if/else), `opt` an optional one (if) and `par`, parallel execution.',
  },
  {
    id: 'secuencia-5',
    type: 'quiz',
    title: 'Lifeline',
    prompt: 'What is the lifeline in a sequence diagram?',
    options: [
      'The arrow joining two objects',
      'The vertical dashed line that represents a participant\'s existence during the interaction',
      'The program\'s running time',
      'The line that separates two fragments',
    ],
    answer: 1,
    explanation: 'Messages leave one lifeline and reach another.',
  },
  {
    id: 'secuencia-6',
    type: 'quiz',
    title: 'A message in code',
    prompt: 'In the diagram, `:Order` sends the message `calculateTotal()` to `:Line`. What does it mean in the code?',
    options: [
      'That `Line` inherits from `Order`',
      'That some method of `Order` calls the `calculateTotal()` method of a `Line` object',
      'That `Order` has an attribute called `calculateTotal`',
      'That `Line` calls `Order`',
    ],
    answer: 1,
    explanation: 'Each synchronous message is a call to a method of the target object.',
  },
];
