All your programs have communicated with the user through the console: writing text, reading text. Desktop applications, on the other hand, use a **graphical user interface** (GUI): windows, buttons, text fields, menus. In this lesson you'll see how to build one with **Swing**, the graphics library included in the JDK, and the concept that changes everything: **event-driven programming**.

> **This playground has no screen**, so it can't open windows. The Swing examples in this lesson are meant to be copied into your development environment (IntelliJ IDEA, Eclipse, VS Code) and run there. The exercises practise the part that doesn't need a screen: events and the separation between logic and interface.

## Swing and JavaFX

Java has two main graphics libraries:

| | Swing | JavaFX |
| --- | --- | --- |
| Package | `javax.swing` | `javafx.*` |
| Included in the JDK | Yes | No: it is added as a dependency (OpenJFX) |
| Design | Java code | Java code or FXML + CSS files |
| Current use | Very widespread in existing applications | More modern, with animations and styles |

The concepts (components, containers, layouts, events) are the same in both. Swing is used here because it works without installing anything.

## The first window

```java
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.SwingUtilities;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame window = new JFrame("My first window");
            window.add(new JLabel("Hello, Swing!", JLabel.CENTER));
            window.setSize(300, 150);
            window.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            window.setLocationRelativeTo(null);       // centred on the screen
            window.setVisible(true);
        });
    }
}
```

- **`JFrame`** is the main window.
- `setDefaultCloseOperation(EXIT_ON_CLOSE)` makes the program end when it is closed. Without it, the window disappears but the program keeps running.
- `setVisible(true)` shows it. Until then, it doesn't exist for the user.
- **`SwingUtilities.invokeLater`** runs the code on Swing's **event thread**. Everything that touches the interface must be done on that thread; otherwise, hard-to-reproduce bugs may appear.

## Components

The elements of the interface are **components**, all of them subclasses of `JComponent`:

| Component | For |
| --- | --- |
| `JLabel` | Showing a text or an image |
| `JButton` | A button |
| `JTextField` | An editable line of text |
| `JTextArea` | Several lines of text |
| `JCheckBox` / `JRadioButton` | Checkboxes and options |
| `JComboBox` | Drop-down list |
| `JList`, `JTable` | Lists and tables of data |
| `JMenuBar`, `JMenu`, `JMenuItem` | Menus |
| `JOptionPane` | Message, confirmation or input dialogs |

Components are placed inside **containers**: the window itself or panels (`JPanel`), which in turn can contain other panels.

## Layouts: how they are placed

Instead of fixed positions in pixels, which would break when the size of the window or of the font changes, each container uses a **layout manager**:

| Layout | How it places |
| --- | --- |
| `FlowLayout` | In a row, one after another, wrapping to a new line if they don't fit (default in `JPanel`) |
| `BorderLayout` | In five zones: north, south, east, west and centre (default in `JFrame`) |
| `GridLayout` | In a grid of equal cells |
| `BoxLayout` | In a single row or column |
| `GridBagLayout` | Flexible grid, the most powerful and the most complex |

```java
JPanel keypad = new JPanel(new GridLayout(4, 3, 5, 5));    // 4 rows, 3 columns, 5 px gap
for (int i = 1; i <= 9; i++) {
    keypad.add(new JButton(String.valueOf(i)));
}

window.setLayout(new BorderLayout());
window.add(new JTextField(), BorderLayout.NORTH);
window.add(keypad, BorderLayout.CENTER);
```

## Events: the program waits

Until now your programs were in charge: they asked for a piece of data, calculated, showed and ended. A graphical program works the other way round: it sets up the interface and **waits** for the user to do something. Each action (pressing a button, typing, moving the mouse, closing the window) generates an **event**, and the program reacts by running the code that has been associated with it.

That code is registered with a **listener**: an object that implements an interface with the method Swing will call when the event happens. For buttons, the interface is **`ActionListener`**, with a single method, `actionPerformed`. Since it's a functional interface, it is written with a lambda from unit 7:

```java
import java.awt.BorderLayout;
import java.awt.FlowLayout;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame window = new JFrame("Greeter");
            JTextField name = new JTextField(12);
            JButton button = new JButton("Greet");
            JLabel result = new JLabel(" ");

            button.addActionListener(e -> {                   // the listener
                String text = name.getText().trim();
                if (text.isEmpty()) {
                    JOptionPane.showMessageDialog(window, "Type a name");
                } else {
                    result.setText("Hello, " + text + "!");
                }
            });

            JPanel top = new JPanel(new FlowLayout());
            top.add(new JLabel("Name:"));
            top.add(name);
            top.add(button);

            window.add(top, BorderLayout.NORTH);
            window.add(result, BorderLayout.CENTER);
            window.setSize(380, 120);
            window.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            window.setVisible(true);
        });
    }
}
```

`main` ends straight away, but the program stays alive: Swing's event thread keeps waiting for user actions and calling the listeners.

## The most common listeners

| Interface | Method | Event |
| --- | --- | --- |
| `ActionListener` | `actionPerformed(ActionEvent e)` | Pressing a button, Enter in a field, choosing a menu item |
| `ItemListener` | `itemStateChanged(ItemEvent e)` | Ticking a checkbox, choosing in a drop-down |
| `KeyListener` | `keyPressed`, `keyReleased`, `keyTyped` | Keyboard |
| `MouseListener` | `mouseClicked`, `mousePressed`… | Mouse |
| `WindowListener` | `windowClosing`… | Opening, closing, minimising the window |

Interfaces with several methods have **adapter** classes (`KeyAdapter`, `MouseAdapter`, `WindowAdapter`) with all the methods empty, so you override only the one you're interested in.

## Quick dialogs

`JOptionPane` shows dialog windows with one line:

```java
JOptionPane.showMessageDialog(null, "File saved");
int r = JOptionPane.showConfirmDialog(null, "Quit without saving?");   // YES_OPTION, NO_OPTION...
String age = JOptionPane.showInputDialog("How old are you?");           // null if cancelled
```

## Separating logic from interface

The most common mistake when starting is to put **the whole** program inside the listeners: calculations, validations, file access. The result is code that is impossible to test without clicking, and that has to be completely rewritten if the interface changes.

The right practice is to separate into layers, an idea you'll see developed as the **Model-View-Controller** (MVC) pattern:

- **Model**: the classes with the data and the rules (a `Calculator`, a `BankAccount`). They know nothing about windows.
- **View**: the window and its components. It only shows and collects data.
- **Controller**: the listeners, which connect one to the other: they read what's in the view, call the model and show the result.

```java
class Converter {                                   // MODEL: can be tested without a screen
    double toFahrenheit(double c) { return c * 9 / 5 + 32; }
}

// VIEW and CONTROLLER
Converter model = new Converter();
button.addActionListener(e -> {
    try {
        double c = Double.parseDouble(field.getText());
        result.setText(String.format("%.1f °F", model.toFahrenheit(c)));
    } catch (NumberFormatException ex) {
        result.setText("Invalid number");
    }
});
```

This way, the model is tested with automated tests (you'll see it with JUnit in Development Environments) and the interface can be changed, even for a website or a mobile app, without touching it.

## Visual designers

Development environments include **visual editors** that generate the interface code by dragging components: WindowBuilder in Eclipse, IntelliJ's form designer, NetBeans GUI Builder, or Scene Builder for JavaFX. They are very useful for complex interfaces, but it's worth understanding the code they generate, because you'll have to connect it to your logic by hand.

> **Watch out:** Don't do long tasks (reading a huge file, waiting for the network) inside a listener: while it runs, the event thread is busy and the window freezes. That's what `SwingWorker` is for: it does the work on another thread.

> **Moka:** In a console program, you decide when each thing happens. In a graphical one, the user decides: your job is to be ready for every event.
