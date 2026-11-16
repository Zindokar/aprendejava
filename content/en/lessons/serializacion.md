With `DataOutputStream` you can save a student field by field: their name, their age, their mark… and read them later in the same order. It works, but it's tedious, and it gets complicated with objects that contain lists or other objects. Java offers something more direct: **serialisation**, which turns a whole object, with everything it contains, into a sequence of bytes, and rebuilds it later.

## Serializable

For the objects of a class to be serializable, the class must implement the **`Serializable`** interface. It is a *marker* interface: it has no methods, it only serves to give permission.

```java
class Student implements Serializable {
    private String name;
    private int age;
    private double mark;
    // ...
}
```

## Saving and retrieving an object

It is written with **`ObjectOutputStream.writeObject`** and read with **`ObjectInputStream.readObject`**:

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Student ada = new Student("Ada", 19, 9.5);

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("ada.dat"))) {
            out.writeObject(ada);
        }

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("ada.dat"))) {
            Student retrieved = (Student) in.readObject();
            System.out.println(retrieved);
            System.out.println(retrieved == ada);          // it's another object
        }
    }
}

class Student implements Serializable {
    private String name;
    private int age;
    private double mark;

    Student(String name, int age, double mark) {
        this.name = name;
        this.age = age;
        this.mark = mark;
    }

    @Override
    public String toString() {
        return name + ", " + age + " years old, mark " + mark;
    }
}
```

- `readObject` returns an `Object`: you have to **cast** it to the real type.
- It can throw **`ClassNotFoundException`** (checked) if, when reading, the class of the saved object isn't available.
- The retrieved object is **another object** with the same data, not the original.

## Objects that contain objects

Serialisation saves the **whole graph**: if the object has attributes that are other objects, lists or maps, they are saved too, as long as they are serializable. `String`, the wrappers, the `java.util` collections and records with serializable components already are.

```java-run
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        Group dam = new Group("1st DAM");
        dam.add(new Student("Ada", 9.5));
        dam.add(new Student("Alan", 7.25));

        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("group.dat"))) {
            out.writeObject(dam);                        // saves the group and its students
        }

        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("group.dat"))) {
            Group g = (Group) in.readObject();
            System.out.println(g.getName() + ": " + g.getStudents());
        }
    }
}

class Group implements Serializable {
    private String name;
    private List<Student> students = new ArrayList<>();

    Group(String name) {
        this.name = name;
    }

    void add(Student s) {
        students.add(s);
    }

    String getName() {
        return name;
    }

    List<Student> getStudents() {
        return students;
    }
}

record Student(String name, double mark) implements Serializable { }
```

If any of the objects in the graph is **not** serializable, `writeObject` throws `NotSerializableException`.

## transient: what isn't saved

Some attributes shouldn't be saved: a password, an open connection, a piece of data that can be recalculated. They are marked with **`transient`**, and when the object is retrieved they will have their default value (`null`, `0`, `false`):

```java-run
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class Main {
    public static void main(String[] args) throws IOException, ClassNotFoundException {
        User u = new User("ada", "secret123");

        ByteArrayOutputStream bytes = new ByteArrayOutputStream();     // in memory, not on disk
        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {
            out.writeObject(u);
        }

        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {
            User r = (User) in.readObject();
            System.out.println(r.getLogin() + " / " + r.getPassword());
        }
    }
}

class User implements Serializable {
    private String login;
    private transient String password;       // not serialised

    User(String login, String password) {
        this.login = login;
        this.password = password;
    }

    String getLogin() { return login; }
    String getPassword() { return password; }
}
```

**`static`** attributes aren't serialised either: they belong to the class, not to the object.

## Several objects in one file

You can write several objects one after another and read them in the same order. But the simplest and safest thing is to save **a collection** with all of them at once:

```java
out.writeObject(studentList);                                    // a single write
List<Student> list = (List<Student>) in.readObject();            // a single read
```

That cast to `List<Student>` causes a compiler warning (*unchecked cast*), because it can't check the type of the elements. It's normal in this case.

## serialVersionUID

If you save objects and then **change the class** (you add or remove an attribute), the old files may stop being readable with an `InvalidClassException`. Java identifies each version of the class with a number, which you can set yourself to control compatibility:

```java
class Student implements Serializable {
    private static final long serialVersionUID = 1L;
    // ...
}
```

As long as you don't change that number, Java will try to read the old objects: new attributes will take their default value and those that no longer exist will be ignored.

## Limits of serialisation

Java serialisation is convenient for saving the state of your program, but it has drawbacks:

- The format is **binary and specific to Java**: other languages don't read it.
- It is **fragile** when classes change.
- Data from an unknown source must **never** be deserialised: a tampered file can make your program run malicious code. It's one of Java's best-known vulnerabilities.

That's why, to exchange data between programs, text formats such as **JSON** or **XML** (unit 9) are preferred, and to store data reliably, a **database**, which you'll see in the next unit.

> **Watch out:** `Serializable` has to be put on **all** the classes of the objects being saved, not just the main one. If a serializable `Order` contains a `Customer` that isn't, writing fails.

> **Moka:** Serialising is freezing an object to thaw it later. Useful for saving games or preferences; to share data with the world, you are better off with a format everyone understands.
