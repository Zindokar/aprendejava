Git's real power appears when several things have to be done at once: developing a new feature without spoiling the stable version, fixing an urgent error in the middle of other work, or having five people work on the same project. That's what **branches** are for, and to share them, **remote repositories** such as **GitHub**.

## Branches

A **branch** is an independent line of development. Technically, it's just a pointer to a commit that moves forward when you make new commits on it. The main branch is usually called **`main`**.

```text
git branch                    # lists the branches (* marks the current one)
git switch -c new-search      # creates a branch and switches to it
git switch main               # goes back to main
git branch -d new-search      # deletes an already merged branch
```

```plantuml
left to right direction
skinparam rectangleRoundCorner 30
rectangle C1
rectangle C2
rectangle C3
rectangle C6
rectangle C4
rectangle C5
label "main" as LM
label "new-search" as LN
C1 -- C2
C2 -- C3
C3 -- C6
C3 -- C4
C4 -- C5
C6 .. LM
C5 .. LN
```

While you work on `new-search`, `main` stays intact: if an urgent error comes up, you switch to `main`, fix it and come back.

## Merging

When a branch's work is ready, it is **merged** into another:

```text
git switch main
git merge new-search
```

There are two cases:

- **Fast-forward**: if `main` hasn't changed since the branch was created, Git just moves `main`'s pointer up to the branch's last commit. No new commit is created.
- **Three-way merge**: if both branches have moved forward separately, Git combines the changes starting from their **common ancestor** (the last shared commit) and creates a **merge commit** with two parents.

```plantuml
left to right direction
skinparam rectangleRoundCorner 30
rectangle C1
rectangle C2
rectangle C3
rectangle C6
rectangle C4
rectangle C5
rectangle M
label "main (M: merge commit)" as LM
label "new-search" as LN
C1 -- C2
C2 -- C3
C3 -- C6
C6 -- M
C3 -- C4
C4 -- C5
C5 -- M
M .. LM
C5 .. LN
```

## Conflicts

If both branches changed **the same lines** of a file, Git can't decide which one is right and a **conflict** occurs. It marks the file like this:

```text
<<<<<<< HEAD
double vat = 0.21;
=======
double vat = STANDARD_VAT;
>>>>>>> new-search
```

To resolve it: edit the file leaving the correct version (or a combination), delete the markers, and then `git add` and `git commit`. IDEs have a three-panel visual tool that makes it much more comfortable.

Conflicts are normal in teamwork. They are reduced with short-lived branches and by merging often.

## Remote repositories

A **remote** is a copy of the repository somewhere else, usually a server such as **GitHub**, **GitLab** or **Bitbucket**.

| Command | What it does |
| --- | --- |
| `git clone <url>` | Copies a complete remote repository to your computer |
| `git remote -v` | Shows the configured remotes (the main one is called `origin`) |
| `git push` | Uploads your commits to the remote |
| `git pull` | Downloads the new commits from the remote and merges them with yours |
| `git fetch` | Downloads the new commits without merging them |

If someone has pushed changes before you, `git push` is rejected: you first have to do `git pull`, resolve any conflicts and try again.

## Working in a team with GitHub

The most widespread workflow (*GitHub flow*) is:

1. Create a **branch** for each task, from an up-to-date `main`.
2. Make commits on it and push it with `git push -u origin branch-name`.
3. Open a **pull request** (PR): a request to merge the branch into `main`.
4. Colleagues **review** the code and comment; continuous integration runs the tests and the analysis.
5. When it is approved and everything is green, it is **merged** into `main`.
6. The branch is deleted.

`main` is always in a stable, deployable state, and no change goes in without another person having reviewed it.

GitHub also offers:

- **Issues**: a record of tasks and incidents, which can be linked from commits and PRs ("Closes #42").
- **Projects**: Kanban boards with the issues.
- **Actions**: the continuous integration from unit 3.
- **Forks**: copies of someone else's repository in your account, to propose changes to open-source projects through PRs.

## Other useful commands

| Command | What for |
| --- | --- |
| `git log --oneline --graph --all` | Seeing the history of all the branches as a graph |
| `git stash` / `git stash pop` | Temporarily saving changes without committing, and getting them back |
| `git rebase main` | Reapplying your branch's commits on top of `main`, for a linear history (don't use it on shared branches) |
| `git tag v1.0.0` | Marking a published version |
| `git blame file` | Seeing who last changed each line |

> **Watch out:** Never rewrite history you have already shared (`git push --force`, `rebase` of public branches): your colleagues would have a different history from the remote's and could lose work.

> **Moka:** A branch is free and created in an instant. Use them without fear: each experiment, each task and each fix on its own branch.
