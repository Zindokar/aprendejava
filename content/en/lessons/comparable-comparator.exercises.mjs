import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ordenar-1',
    type: 'code',
    title: 'The natural order of a product',
    prompt:
      'Make `Product` implement **`Comparable<Product>`** so that its natural order is by **price, from lowest to highest**. `main` already sorts the list with `Collections.sort`.\n\nFor the input `3 keyboard 30 cable 4.5 monitor 150`:\n\n```text\ncable 4.50\nkeyboard 30.00\nmonitor 150.00\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Product> products = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            products.add(new Product(keyboard.next(), keyboard.nextDouble()));
        }

        Collections.sort(products);
        for (Product p : products) {
            System.out.println(p);
        }
    }
}

class Product {
    private String name;
    private double price;

    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    @Override
    public String toString() {
        return String.format("%s %.2f", name, price);
    }
}
`,
    hint: '`class Product implements Comparable<Product>` and `public int compareTo(Product other) { return Double.compare(price, other.price); }`',
    solution: java`
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Product> products = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            products.add(new Product(keyboard.next(), keyboard.nextDouble()));
        }

        Collections.sort(products);
        for (Product p : products) {
            System.out.println(p);
        }
    }
}

class Product implements Comparable<Product> {
    private String name;
    private double price;

    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    @Override
    public int compareTo(Product other) {
        return Double.compare(price, other.price);
    }

    @Override
    public String toString() {
        return String.format("%s %.2f", name, price);
    }
}
`,
    require: [
      { pattern: 'implements\\s+Comparable\\s*<\\s*Product\\s*>', message: '`Product` must implement `Comparable<Product>`.' },
      { pattern: 'int\\s+compareTo\\s*\\(\\s*Product\\s+\\w+\\s*\\)', message: 'Implement `compareTo(Product other)`.' },
    ],
    tests: [
      { name: 'Example', stdin: '3 keyboard 30 cable 4.5 monitor 150\n', expected: 'cable 4.50\nkeyboard 30.00\nmonitor 150.00\n' },
      { name: 'Already sorted', stdin: '2 a 1 b 2\n', expected: 'a 1.00\nb 2.00\n' },
      { name: 'Close decimals', stdin: '3 x 0.3 y 0.1 z 0.2\n', expected: 'y 0.10\nz 0.20\nx 0.30\n' },
    ],
  },
  {
    id: 'ordenar-2',
    type: 'code',
    title: 'The ranking',
    prompt:
      'Sort the list of players with a **`Comparator`** (a lambda or `Comparator.comparing...`) by **points from highest to lowest**; if they tie, by **name** alphabetically. Show the position, the name and the points.\n\nFor the input `4 Ada 120 Alan 95 Grace 120 Linus 200`:\n\n```text\n1. Linus 200\n2. Ada 120\n3. Grace 120\n4. Alan 95\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Player> players = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            players.add(new Player(keyboard.next(), keyboard.nextInt()));
        }

        // Sort the list

        for (int i = 0; i < players.size(); i++) {
            Player p = players.get(i);
            System.out.println((i + 1) + ". " + p.getName() + " " + p.getPoints());
        }
    }
}

class Player {
    private String name;
    private int points;

    Player(String name, int points) {
        this.name = name;
        this.points = points;
    }

    String getName() { return name; }
    int getPoints() { return points; }
}
`,
    hint: '`players.sort(Comparator.comparingInt(Player::getPoints).reversed().thenComparing(Player::getName));`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        List<Player> players = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            players.add(new Player(keyboard.next(), keyboard.nextInt()));
        }

        players.sort(Comparator.comparingInt(Player::getPoints).reversed()
                .thenComparing(Player::getName));

        for (int i = 0; i < players.size(); i++) {
            Player p = players.get(i);
            System.out.println((i + 1) + ". " + p.getName() + " " + p.getPoints());
        }
    }
}

class Player {
    private String name;
    private int points;

    Player(String name, int points) {
        this.name = name;
        this.points = points;
    }

    String getName() { return name; }
    int getPoints() { return points; }
}
`,
    tests: [
      { name: 'Example', stdin: '4 Ada 120 Alan 95 Grace 120 Linus 200\n', expected: '1. Linus 200\n2. Ada 120\n3. Grace 120\n4. Alan 95\n' },
      { name: 'All tied', stdin: '3 Zoe 10 Ana 10 Mia 10\n', expected: '1. Ana 10\n2. Mia 10\n3. Zoe 10\n' },
      { name: 'One', stdin: '1 Alone 0\n', expected: '1. Alone 0\n' },
    ],
  },
  {
    id: 'ordenar-3',
    type: 'code',
    title: 'Words by length',
    prompt:
      'Read a sentence and sort its words by **length, from shortest to longest**; with the same length, in **alphabetical** order. Show the list.\n\nFor the input `java is a popular programming language for students`:\n\n```text\n[a, is, for, java, popular, language, students, programming]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> words = new ArrayList<>(List.of(keyboard.nextLine().split(" ")));

        // Sort

        System.out.println(words);
    }
}
`,
    hint: '`words.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));`',
    solution: java`
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        List<String> words = new ArrayList<>(List.of(keyboard.nextLine().split(" ")));

        words.sort(Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));

        System.out.println(words);
    }
}
`,
    tests: [
      { name: 'Example', stdin: 'java is a popular programming language for students\n', expected: '[a, is, for, java, popular, language, students, programming]\n' },
      { name: 'Same length', stdin: 'sun sea sky\n', expected: '[sea, sky, sun]\n' },
    ],
  },
  {
    id: 'ordenar-4',
    type: 'code',
    title: 'A TreeSet of your own objects',
    prompt:
      '`main` stores dates in a `TreeSet`, which needs to know how to compare them. Make the **record** `Date` implement `Comparable<Date>`: first by year, then by month and then by day. Repeated dates must only appear once.\n\nFor the input `4 15/3/2025 1/12/2024 15/3/2025 2/3/2025`:\n\n```text\n1/12/2024\n2/3/2025\n15/3/2025\n```',
    starter: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        TreeSet<Date> dates = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            String[] p = keyboard.next().split("/");
            dates.add(new Date(Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2])));
        }
        for (Date d : dates) {
            System.out.println(d.day() + "/" + d.month() + "/" + d.year());
        }
    }
}

record Date(int day, int month, int year) {
}
`,
    hint: 'In `compareTo`: if the years are different, `return Integer.compare(year, other.year);`; otherwise, compare months; if those are equal too, days.',
    solution: java`
import java.util.Scanner;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        int n = keyboard.nextInt();
        TreeSet<Date> dates = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            String[] p = keyboard.next().split("/");
            dates.add(new Date(Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2])));
        }
        for (Date d : dates) {
            System.out.println(d.day() + "/" + d.month() + "/" + d.year());
        }
    }
}

record Date(int day, int month, int year) implements Comparable<Date> {
    @Override
    public int compareTo(Date other) {
        if (year != other.year) {
            return Integer.compare(year, other.year);
        }
        if (month != other.month) {
            return Integer.compare(month, other.month);
        }
        return Integer.compare(day, other.day);
    }
}
`,
    require: [{ pattern: 'implements\\s+Comparable\\s*<\\s*Date\\s*>', message: '`Date` must implement `Comparable<Date>`.' }],
    tests: [
      { name: 'Example', stdin: '4 15/3/2025 1/12/2024 15/3/2025 2/3/2025\n', expected: '1/12/2024\n2/3/2025\n15/3/2025\n' },
      { name: 'Same year and month', stdin: '3 30/1/2020 1/1/2020 15/1/2020\n', expected: '1/1/2020\n15/1/2020\n30/1/2020\n' },
    ],
  },
  {
    id: 'ordenar-5',
    type: 'quiz',
    title: 'The result of compareTo',
    prompt: 'If `a.compareTo(b)` returns a **negative** number, what does it mean?',
    options: ['That `a` goes before `b`', 'That `a` goes after `b`', 'That they are equal', 'That there has been an error'],
    answer: 0,
    explanation: 'Negative: `a` before; zero: equivalent; positive: `a` after.',
  },
  {
    id: 'ordenar-6',
    type: 'quiz',
    title: 'Comparable or Comparator',
    prompt: 'You need to sort a list of `String` objects by their length. What do you do?',
    options: [
      'Change the `String` class so that it implements another `compareTo`',
      'Use a `Comparator`, for example `Comparator.comparingInt(String::length)`',
      'It can\'t be done: `String`s are only sorted alphabetically',
      'Convert them to `int` before sorting',
    ],
    answer: 1,
    explanation: 'The natural order of `String` is alphabetical and the class isn\'t yours. For any other order you use a `Comparator`.',
  },
];
