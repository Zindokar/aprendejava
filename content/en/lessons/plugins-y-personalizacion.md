No IDE comes out of the box with everything a project might need. That's why they can all be **extended** with *plugins* (or extensions) and **customised** to fit the way you work and your team's rules.

## What a plugin is

A **plugin** is a module installed in the IDE to add features to it: support for a new language, integration with a tool, a code analyser, a visual theme… The plugin architecture is what lets the same IDE serve for Java, for web development or for databases.

They are installed from each IDE's **marketplace**:

| IDE | Where |
| --- | --- |
| IntelliJ IDEA | *Settings → Plugins → Marketplace* |
| Eclipse | *Help → Eclipse Marketplace* |
| Visual Studio Code | The *Extensions* panel |

## Useful plugins for Java

| Type | Examples | What for |
| --- | --- | --- |
| Code quality | **SonarLint** (SonarQube for IDE), **Checkstyle**, **SpotBugs**, **PMD** | Detecting errors, code smells and breaches of style rules while you type (unit 4) |
| Testing | **JUnit** integration, code coverage | Running tests and seeing which lines they cover (unit 3) |
| Version control | Git (built in), GitHub, GitLab | Commits, branches, *pull requests* without leaving the IDE |
| Build | Maven, Gradle (built in) | Dependencies and compilation |
| Databases | *Database tools*, DBeaver | Connecting to the database and running queries |
| Diagrams | PlantUML | Drawing UML diagrams from text (units 5 and 6) |
| Other languages | Kotlin, Python, Markdown, XML | Editing other kinds of file |
| Assistants | AI assistants | Code suggestions |

## Customising the environment

From the IDE's settings you can adjust practically everything:

- **Appearance**: light or dark theme, the editor's font and size. For programming, **monospaced fonts** are used (all letters take up the same width), such as JetBrains Mono, Fira Code or Consolas, which align the code and clearly distinguish `0` from `O` and `l` from `1`.
- **Keyboard shortcuts** (*keymap*): they can be changed or you can adopt another IDE's, useful if you come from Eclipse or VS Code.
- **Code style**: indentation, spaces, position of braces, order of `import`s. It is applied when reformatting.
- **Templates**: creating abbreviations for the code you use most.
- **Inspections**: which warnings the IDE shows and with what severity.
- **File encoding**: always **UTF-8**, so that accented letters aren't corrupted.

## Project and team configuration

There are two levels of configuration:

- **The IDE's (personal)**: theme, font, shortcuts. Everyone chooses their own.
- **The project's (shared)**: code style, encoding, Java version, inspections. It must be the same for the whole team.

So that the shared configuration doesn't depend on which IDE each person uses, it is stored in standard files inside the repository:

```text
# .editorconfig: understood by IntelliJ, Eclipse (with a plugin), VS Code…
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true

[*.java]
indent_style = space
indent_size = 4
max_line_length = 120
```

The Java version, the dependencies and the analysis plugins are fixed in the `pom.xml` or in the `build.gradle`, as you'll see in the next lesson. That way, the project compiles the same in any IDE and on the continuous integration server.

## Exporting and importing the configuration

IDEs let you **export** the configuration to a file and **import** it on another computer, or synchronise it with an account. It's useful when changing computers or to distribute the same configuration in a classroom.

## Performance

Each plugin uses memory and start-up time. If the IDE is slow:

- Disable the plugins you don't use.
- Increase the IDE's maximum memory (in IntelliJ, *Help → Change Memory Settings*).
- Exclude from indexing the folders that aren't code (`target`, `node_modules`).

> **Watch out:** Only install plugins from trusted sources. A plugin has access to all your code and your computer: a malicious one could steal credentials or modify the code.

> **Moka:** Customise your IDE to be comfortable, but share with the team everything that affects the code. Your colour theme is your business; the indentation isn't.
