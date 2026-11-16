import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'serial-1',
    type: 'code',
    title: 'Permission to save',
    prompt:
      'The program tries to save a `Product` in a file and fails with `NotSerializableException`. Fix the class so that it can be serialized. The rest already works.\n\nFor the input `keyboard 30`:\n\n```text\nRetrieved: keyboard (30.00 €)\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner keyboard = new Scanner(System.in);
        Product p = new Product(keyboard.next(), keyboard.nextDouble());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("product.dat"))) {
            out.writeObject(p);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("product.dat"))) {
            System.out.println("Retrieved: " + in.readObject());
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
        return String.format("%s (%.2f €)", name, price);
    }
}
`,
    hint: '`class Product implements Serializable`.',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner keyboard = new Scanner(System.in);
        Product p = new Product(keyboard.next(), keyboard.nextDouble());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("product.dat"))) {
            out.writeObject(p);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("product.dat"))) {
            System.out.println("Retrieved: " + in.readObject());
        }
    }
}

class Product implements Serializable {
    private String name;
    private double price;

    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    @Override
    public String toString() {
        return String.format("%s (%.2f €)", name, price);
    }
}
`,
    require: [{ pattern: 'class\\s+Product\\s+implements\\s+Serializable', message: '`Product` must implement `Serializable`.' }],
    tests: [
      { name: 'Example', stdin: 'keyboard 30\n', expected: 'Retrieved: keyboard (30.00 €)\n' },
      { name: 'Another', stdin: 'cable 4.5\n', expected: 'Retrieved: cable (4.50 €)\n' },
    ],
  },
  {
    id: 'serial-2',
    type: 'code',
    title: 'Saving the whole address book',
    prompt:
      'Complete the methods `save` and `load`: the first writes the whole list of contacts to the file with **a single** `writeObject`; the second reads it with `readObject` and returns it. `Contact` is a serializable record.\n\nFor the input `Ada 600111222 Alan 600333444`:\n\n```text\n2 contacts retrieved\nAda: 600111222\nAlan: 600333444\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner keyboard = new Scanner(System.in);
        List<Contact> book = new ArrayList<>();
        while (keyboard.hasNext()) {
            book.add(new Contact(keyboard.next(), keyboard.next()));
        }

        save(book, "book.dat");
        List<Contact> retrieved = load("book.dat");

        System.out.println(retrieved.size() + " contacts retrieved");
        for (Contact c : retrieved) {
            System.out.println(c.name() + ": " + c.phone());
        }
    }

    static void save(List<Contact> book, String file) throws IOException {
        // Complete
    }

    @SuppressWarnings("unchecked")
    static List<Contact> load(String file) throws IOException, ClassNotFoundException {
        // Complete
        return new ArrayList<>();
    }
}

record Contact(String name, String phone) implements Serializable { }
`,
    hint: 'In `save`: `try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(file))) { out.writeObject(book); }`. In `load`: `return (List<Contact>) in.readObject();`.',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner keyboard = new Scanner(System.in);
        List<Contact> book = new ArrayList<>();
        while (keyboard.hasNext()) {
            book.add(new Contact(keyboard.next(), keyboard.next()));
        }

        save(book, "book.dat");
        List<Contact> retrieved = load("book.dat");

        System.out.println(retrieved.size() + " contacts retrieved");
        for (Contact c : retrieved) {
            System.out.println(c.name() + ": " + c.phone());
        }
    }

    static void save(List<Contact> book, String file) throws IOException {
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream(file))) {
            out.writeObject(book);
        }
    }

    @SuppressWarnings("unchecked")
    static List<Contact> load(String file) throws IOException, ClassNotFoundException {
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream(file))) {
            return (List<Contact>) in.readObject();
        }
    }
}

record Contact(String name, String phone) implements Serializable { }
`,
    require: [
      { pattern: '\\.\\s*writeObject\\s*\\(', message: 'Save the list with `writeObject`.' },
      { pattern: '\\.\\s*readObject\\s*\\(', message: 'Retrieve it with `readObject`.' },
    ],
    tests: [
      { name: 'Example', stdin: 'Ada 600111222 Alan 600333444\n', expected: '2 contacts retrieved\nAda: 600111222\nAlan: 600333444\n' },
      { name: 'Empty', stdin: '\n', expected: '0 contacts retrieved\n' },
    ],
  },
  {
    id: 'serial-3',
    type: 'code',
    title: 'What isn\'t saved',
    prompt:
      'The class `Session` stores the user, the start time and a temporary **token** that must never be saved to disk. Mark it so that it isn\'t serialized. The program saves a session, retrieves it and shows its data.\n\nFor the input `ada 9 abc123`:\n\n```text\nada since 9, token: null\n```',
    starter: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner keyboard = new Scanner(System.in);
        Session s = new Session(keyboard.next(), keyboard.nextInt(), keyboard.next());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("session.dat"))) {
            out.writeObject(s);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("session.dat"))) {
            System.out.println(in.readObject());
        }
    }
}

class Session implements Serializable {
    private String user;
    private int hour;
    private String token;

    Session(String user, int hour, String token) {
        this.user = user;
        this.hour = hour;
        this.token = token;
    }

    @Override
    public String toString() {
        return user + " since " + hour + ", token: " + token;
    }
}
`,
    hint: '`private transient String token;`',
    solution: java`
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Scanner keyboard = new Scanner(System.in);
        Session s = new Session(keyboard.next(), keyboard.nextInt(), keyboard.next());

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("session.dat"))) {
            out.writeObject(s);
        }
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("session.dat"))) {
            System.out.println(in.readObject());
        }
    }
}

class Session implements Serializable {
    private String user;
    private int hour;
    private transient String token;

    Session(String user, int hour, String token) {
        this.user = user;
        this.hour = hour;
        this.token = token;
    }

    @Override
    public String toString() {
        return user + " since " + hour + ", token: " + token;
    }
}
`,
    require: [{ pattern: 'transient\\s+String\\s+token', message: 'Mark `token` as `transient`.' }],
    tests: [
      { name: 'Example', stdin: 'ada 9 abc123\n', expected: 'ada since 9, token: null\n' },
      { name: 'Another', stdin: 'alan 17 zz\n', expected: 'alan since 17, token: null\n' },
    ],
  },
  {
    id: 'serial-4',
    type: 'quiz',
    title: 'What has to be implemented',
    prompt: 'Which methods does the `Serializable` interface force you to implement?',
    options: ['`writeObject` and `readObject`', '`serialize()`', 'None: it is a marker interface', '`toString`'],
    answer: 2,
    explanation: '`Serializable` has no methods: it only indicates that the objects of the class can be serialized.',
  },
  {
    id: 'serial-5',
    type: 'quiz',
    title: 'An object inside another',
    prompt: '`Order` implements `Serializable` and has a `Customer` attribute, which does **not** implement it. What happens when doing `writeObject(order)`?',
    options: [
      'The order is saved without the customer',
      '`NotSerializableException` is thrown',
      'Everything is saved: it\'s enough for the main object to be serializable',
      'It doesn\'t compile',
    ],
    answer: 1,
    explanation: 'The whole graph is serialized, and all its objects must be serializable (except `transient` attributes).',
  },
  {
    id: 'serial-6',
    type: 'quiz',
    title: 'A security risk',
    prompt: 'Why shouldn\'t files that come from unknown sources be deserialized with `readObject`?',
    options: [
      'Because they are slower',
      'Because a tampered file can cause malicious code to run',
      'Because they take up too much memory',
      'Because Java doesn\'t allow it',
    ],
    answer: 1,
    explanation: 'Insecure deserialization is a classic vulnerability. To exchange data, formats such as JSON or XML are preferred.',
  },
];
