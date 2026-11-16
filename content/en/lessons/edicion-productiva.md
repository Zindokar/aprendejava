A programmer spends most of the day reading and modifying code, not writing it from scratch. IDEs have dozens of features to do it faster and with fewer errors: autocompletion, generating repetitive code, navigating the project, templates… Mastering them makes a big difference in productivity.

## Autocompletion

While you type, the IDE suggests what can come next: variables, methods, classes, keywords. With **Ctrl+Space** you force the list of suggestions.

- Type `keyboard.ne` and it will suggest `next()`, `nextInt()`, `nextLine()`…
- Type the name of a class you haven't imported (`ArrayList`) and, when you choose it, the IDE adds the `import`.
- Type just the capitals of a long class name (`NPE`) and it finds `NullPointerException`.

Autocompletion is also a way of **exploring** an API: type a dot after an object and you'll see everything you can do with it, with its documentation.

## Generating code

The IDE writes the repetitive code of classes for you (*Alt+Insert* in IntelliJ, *Alt+Shift+S* in Eclipse):

- **Constructors** with the attributes you choose.
- **Getters and setters**.
- **`toString`**, **`equals`** and **`hashCode`**.
- Empty implementations of the methods of an interface or an abstract class.

They generate exactly the code you learnt to write by hand in unit 6. That's why it's worth knowing how to write it before generating it: you have to understand what appears and decide, for example, which attributes take part in `equals`.

## Code templates

**Templates** (*live templates* in IntelliJ, *templates* in Eclipse) expand an abbreviation into a block of code:

| Abbreviation (IntelliJ) | Becomes |
| --- | --- |
| `psvm` or `main` | `public static void main(String[] args) { }` |
| `sout` | `System.out.println();` |
| `fori` | `for (int i = 0; i < ; i++) { }` |
| `iter` | A for-each over the nearest collection |
| `ifn` | `if (x == null) { }` |

You can create your own templates for the code you repeat most.

## Navigating the code

In a large project, finding things is as important as writing them:

| Action | What for |
| --- | --- |
| **Go to declaration** (Ctrl+click) | Jump to where a method, class or variable is defined |
| **Find usages** | See all the places where something is used |
| **Find class / file** | Open any class by typing part of its name |
| **Type hierarchy** | See superclasses, subclasses and implementations |
| **File structure** | List of methods and attributes of the open class |
| **Navigate back** | Return to where you were after jumping |

## Essential shortcuts

Each IDE has its own (and they can be changed). Some of the most useful in IntelliJ IDEA:

| Shortcut | Action |
| --- | --- |
| Ctrl+Space | Autocomplete |
| Alt+Enter | Quick action: fix the error or warning on the line |
| Ctrl+Alt+L | Reformat the code |
| Ctrl+/ | Comment or uncomment lines |
| Ctrl+D | Duplicate the line |
| Shift+F6 | Rename (refactoring) |
| Ctrl+Alt+M | Extract method |
| Shift+F10 | Run |
| Shift twice | Search everywhere |

Learn three or four each week. After a month, you won't know how to program without them.

## Code formatting

The IDE can **reformat** the code automatically according to some style rules: indentation, spaces, braces, line length. In a team, everyone should use the same formatting configuration (it can be shared with an `.editorconfig` file in the project), so that changes in Git show only what really changed and not differences in spaces.

The most widespread Java conventions are Oracle's and the *Google Java Style Guide*: classes in `UpperCamelCase`, methods and variables in `lowerCamelCase`, constants in `UPPER_CASE_WITH_UNDERSCORES`, 4-space indentation (2 in Google's style) and the opening brace at the end of the line.

> **Watch out:** Generated or autocompleted code is yours: you have to understand it. An `equals` generated with attributes that shouldn't take part is as serious an error as one written by hand.

> **Moka:** If you do something more than three times a day, look for the shortcut. The IDE almost always has one.
