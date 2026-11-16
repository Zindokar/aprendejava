Who hasn't had a folder with `practice.java`, `practice_v2.java`, `practice_final.java` and `practice_final_REALLY.java`? A **version control system** solves that problem professionally: it keeps the whole history of the project, lets you go back to any version and makes it possible for several people to work on the same code at the same time. The most used in the world, by far, is **Git**.

## What version control is

A version control system records the **changes** made to files over time, so that you can:

- See **what** changed, **when**, **who** changed it and **why**.
- **Go back** to a previous version of a file or of the whole project.
- Work in parallel on **branches** and combine the work afterwards.
- Have a complete **backup** on other computers.

There are two models:

| | Centralized | Distributed |
| --- | --- | --- |
| History | On a central server | Each copy has the complete history |
| Offline | You can't work with the history | You can do almost everything |
| Examples | Subversion (SVN), CVS | **Git**, Mercurial |

## Git's three areas

A project with Git has three zones, and understanding them is the key to everything:

```plantuml
left to right direction
rectangle "Working directory\n(your files)" as W
rectangle "Staging area\n(index)" as S
database "Repository\n(history: .git)" as R
W --> S : git add
S --> R : git commit
```

- **Working directory**: the files as you see and edit them.
- **Staging area**: the changes you've chosen for the next commit.
- **Repository**: the hidden `.git` folder, with all the commits.

A **commit** is a snapshot of the project at a moment, with a message explaining the change, the author, the date and a unique identifier (a *hash* such as `3f9a2c1`).

## States of a file

| State | Meaning |
| --- | --- |
| **Untracked** | Git doesn't control it yet |
| **Unmodified** | The same as in the last commit |
| **Modified** | It has changed, but it isn't staged |
| **Staged** | It will be included in the next commit |

## The basic commands

```text
git init                      # turns the folder into a repository
git status                    # what has changed and what is staged
git add Main.java             # stages a file (git add . stages everything)
git commit -m "Add the average calculation"
git log --oneline             # summarized history
git diff                      # changes not yet staged
git restore Main.java         # discards the changes to a file
```

Initial configuration, only once per computer:

```text
git config --global user.name "Ada Lovelace"
git config --global user.email "ada@example.com"
```

A normal work cycle:

```text
$ git status
On branch main
Changes not staged for commit:
        modified:   src/main/java/Marks.java
Untracked files:
        src/main/java/ReportCard.java

$ git add src/main/java/Marks.java src/main/java/ReportCard.java
$ git commit -m "Generate the report card as PDF"
[main 7c41e0a] Generate the report card as PDF
 2 files changed, 58 insertions(+), 3 deletions(-)
```

## Good commits

- **Small and with a single purpose**: one commit, one logical change. That way the history can be understood and a specific change can be undone.
- **That compile and pass the tests**.
- **With a good message**: in the imperative or descriptive, explaining the **why** if it isn't obvious. "Fix the average when there are no marks" is useful; "changes" or "fix" say nothing.

## Ignoring files: .gitignore

Not everything should be versioned. What is generated (compiled files, JARs), what depends on each computer (IDE configuration) and, above all, **secrets** (passwords, keys) are excluded in the `.gitignore` file:

```text
# Compiled and generated
*.class
target/
build/

# IDE
.idea/
*.iml

# Secrets: never to the repository
.env
```

| Pattern | Ignores |
| --- | --- |
| `*.class` | Any file ending in `.class` |
| `target/` | The `target` folder and all its contents |
| `.env` | Files called exactly that |
| `# text` | Nothing: it's a comment |
| `!important.log` | Exception: it does **not** ignore this one even if another pattern includes it |

## Undoing things

| Situation | Command |
| --- | --- |
| Discard a file's unstaged changes | `git restore file` |
| Remove a file from the staging area | `git restore --staged file` |
| Change the message of the last commit (if you haven't pushed it) | `git commit --amend` |
| Undo an already shared commit, creating another that reverts it | `git revert <hash>` |
| See what a file was like in a commit | `git show <hash>:path` |

## Git in the IDE

All IDEs integrate Git: they colour files according to their state, mark the changed lines in the margin, show the differences side by side and let you make commits, see the history and resolve conflicts with graphical windows. It's worth knowing the commands, because they explain what those buttons do.

> **Watch out:** If you push a password to a repository, deleting it in the next commit is **no** use: it's still in the history. You have to change the password. That's why secrets go in `.gitignore` from day one.

> **Moka:** Make commits the way you save a game: often, before something risky and with a name that lets you find that point later.
