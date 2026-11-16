La verdadera potencia de Git aparece cuando hay que hacer varias cosas a la vez: desarrollar una función nueva sin estropear la versión estable, corregir un error urgente a mitad de otro trabajo, o que cinco personas trabajen en el mismo proyecto. Para eso existen las **ramas**, y para compartirlas, los **repositorios remotos** como **GitHub**.

## Ramas

Una **rama** (*branch*) es una línea de desarrollo independiente. Técnicamente, es solo un puntero a un commit que avanza cuando haces commits nuevos en ella. La rama principal se suele llamar **`main`**.

```text
git branch                    # lista las ramas (* marca la actual)
git switch -c nueva-busqueda  # crea una rama y se cambia a ella
git switch main               # vuelve a main
git branch -d nueva-busqueda  # borra una rama ya fusionada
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
label "nueva-busqueda" as LN
C1 -- C2
C2 -- C3
C3 -- C6
C3 -- C4
C4 -- C5
C6 .. LM
C5 .. LN
```

Mientras trabajas en `nueva-busqueda`, `main` sigue intacta: si surge un error urgente, cambias a `main`, lo corriges y vuelves.

## Fusionar

Cuando el trabajo de una rama está listo, se **fusiona** (*merge*) en otra:

```text
git switch main
git merge nueva-busqueda
```

Hay dos casos:

- **Avance rápido** (*fast-forward*): si `main` no ha cambiado desde que se creó la rama, Git solo mueve el puntero de `main` hasta el último commit de la rama. No se crea ningún commit nuevo.
- **Fusión de tres vías**: si las dos ramas han avanzado por separado, Git combina los cambios a partir de su **ancestro común** (el último commit compartido) y crea un **commit de fusión** con dos padres.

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
label "main (M: commit de fusión)" as LM
label "nueva-busqueda" as LN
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

## Conflictos

Si las dos ramas cambiaron **las mismas líneas** de un fichero, Git no puede decidir cuál vale y se produce un **conflicto**. Marca el fichero así:

```text
<<<<<<< HEAD
double iva = 0.21;
=======
double iva = IVA_GENERAL;
>>>>>>> nueva-busqueda
```

Para resolverlo: editar el fichero dejando la versión correcta (o una combinación), borrar las marcas, y después `git add` y `git commit`. Los IDE tienen una herramienta visual de tres paneles que lo hace mucho más cómodo.

Los conflictos son normales en el trabajo en equipo. Se reducen con ramas de vida corta y fusionando a menudo.

## Repositorios remotos

Un **remoto** es una copia del repositorio en otro sitio, normalmente un servidor como **GitHub**, **GitLab** o **Bitbucket**.

| Orden | Qué hace |
| --- | --- |
| `git clone <url>` | Copia un repositorio remoto completo a tu ordenador |
| `git remote -v` | Muestra los remotos configurados (el principal se llama `origin`) |
| `git push` | Sube tus commits al remoto |
| `git pull` | Descarga los commits nuevos del remoto y los fusiona con los tuyos |
| `git fetch` | Descarga los commits nuevos sin fusionarlos |

Si alguien ha subido cambios antes que tú, `git push` se rechaza: primero hay que hacer `git pull`, resolver los posibles conflictos y volver a intentarlo.

## Trabajar en equipo con GitHub

El flujo más extendido (*GitHub flow*) es:

1. Crear una **rama** para cada tarea, a partir de `main` actualizada.
2. Hacer commits en ella y subirla con `git push -u origin nombre-rama`.
3. Abrir una **pull request** (PR): una petición para fusionar la rama en `main`.
4. Los compañeros **revisan** el código y comentan; la integración continua ejecuta las pruebas y el análisis.
5. Cuando se aprueba y todo está en verde, se **fusiona** en `main`.
6. Se borra la rama.

`main` está siempre en un estado estable y desplegable, y ningún cambio entra sin que otra persona lo haya revisado.

GitHub ofrece además:

- **Issues**: registro de tareas e incidencias, enlazables desde los commits y las PR («Closes #42»).
- **Projects**: tableros Kanban con las issues.
- **Actions**: la integración continua de la UT3.
- **Forks**: copias de un repositorio ajeno en tu cuenta, para proponer cambios a proyectos de código abierto mediante PR.

## Otras órdenes útiles

| Orden | Para qué |
| --- | --- |
| `git log --oneline --graph --all` | Ver la historia de todas las ramas como un grafo |
| `git stash` / `git stash pop` | Guardar temporalmente cambios sin hacer commit, y recuperarlos |
| `git rebase main` | Reaplicar los commits de tu rama encima de `main`, para una historia lineal (no lo uses en ramas compartidas) |
| `git tag v1.0.0` | Marcar una versión publicada |
| `git blame fichero` | Ver quién cambió cada línea por última vez |

> **Ojo:** Nunca reescribas la historia que ya has compartido (`git push --force`, `rebase` de ramas públicas): tus compañeros tendrían una historia distinta de la del remoto y podrían perder trabajo.

> **Moka:** Una rama es gratis y se crea en un instante. Úsalas sin miedo: cada experimento, cada tarea y cada corrección en su propia rama.
