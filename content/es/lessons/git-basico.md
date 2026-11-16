¿Quién no ha tenido una carpeta con `practica.java`, `practica_v2.java`, `practica_final.java` y `practica_final_DE_VERDAD.java`? Un **sistema de control de versiones** resuelve ese problema de forma profesional: guarda la historia completa del proyecto, permite volver a cualquier versión y hace posible que varias personas trabajen a la vez en el mismo código. El más usado del mundo, con diferencia, es **Git**.

## Qué es el control de versiones

Un sistema de control de versiones registra los **cambios** que se hacen en los ficheros a lo largo del tiempo, de modo que se puede:

- Ver **qué** cambió, **cuándo**, **quién** lo cambió y **por qué**.
- **Volver** a una versión anterior de un fichero o de todo el proyecto.
- Trabajar en paralelo en **ramas** y combinar después el trabajo.
- Tener una **copia de seguridad** completa en otros ordenadores.

Hay dos modelos:

| | Centralizado | Distribuido |
| --- | --- | --- |
| Historia | En un servidor central | Cada copia tiene la historia completa |
| Sin conexión | No se puede trabajar con la historia | Se puede hacer casi todo |
| Ejemplos | Subversion (SVN), CVS | **Git**, Mercurial |

## Las tres áreas de Git

Un proyecto con Git tiene tres zonas, y entenderlas es la clave de todo:

```plantuml
left to right direction
rectangle "Directorio de trabajo\n(tus ficheros)" as W
rectangle "Área de preparación\n(staging / índice)" as S
database "Repositorio\n(historia: .git)" as R
W --> S : git add
S --> R : git commit
```

- **Directorio de trabajo**: los ficheros tal como los ves y editas.
- **Área de preparación** (*staging area*): los cambios que has elegido para el próximo commit.
- **Repositorio**: la carpeta oculta `.git`, con todos los commits.

Un **commit** es una instantánea del proyecto en un momento, con un mensaje que explica el cambio, el autor, la fecha y un identificador único (un *hash* como `3f9a2c1`).

## Estados de un fichero

| Estado | Significado |
| --- | --- |
| **Sin seguimiento** (*untracked*) | Git no lo controla todavía |
| **Sin modificar** | Igual que en el último commit |
| **Modificado** | Ha cambiado, pero no está preparado |
| **Preparado** (*staged*) | Se incluirá en el próximo commit |

## Las órdenes básicas

```text
git init                      # convierte la carpeta en un repositorio
git status                    # qué ha cambiado y qué está preparado
git add Main.java             # prepara un fichero (git add . prepara todo)
git commit -m "Añade el cálculo de la media"
git log --oneline             # historia resumida
git diff                      # cambios aún no preparados
git restore Main.java         # descarta los cambios de un fichero
```

Configuración inicial, una sola vez por ordenador:

```text
git config --global user.name "Ada Lovelace"
git config --global user.email "ada@ejemplo.es"
```

Un ciclo de trabajo normal:

```text
$ git status
On branch main
Changes not staged for commit:
        modified:   src/main/java/Notas.java
Untracked files:
        src/main/java/Boletin.java

$ git add src/main/java/Notas.java src/main/java/Boletin.java
$ git commit -m "Genera el boletín de notas en PDF"
[main 7c41e0a] Genera el boletín de notas en PDF
 2 files changed, 58 insertions(+), 3 deletions(-)
```

## Buenos commits

- **Pequeños y con un solo propósito**: un commit, un cambio lógico. Así se entiende la historia y se puede deshacer un cambio concreto.
- **Que compilen y pasen las pruebas**.
- **Con un buen mensaje**: en imperativo o descriptivo, explicando el **porqué** si no es obvio. «Corrige la media cuando no hay notas» es útil; «cambios» o «arreglo» no dicen nada.

## Ignorar ficheros: .gitignore

No todo debe versionarse. Lo que se genera (compilados, JAR), lo que depende de cada ordenador (configuración del IDE) y, sobre todo, los **secretos** (contraseñas, claves) se excluyen en el fichero `.gitignore`:

```text
# Compilados y generados
*.class
target/
build/

# IDE
.idea/
*.iml

# Secretos: nunca al repositorio
.env
```

| Patrón | Ignora |
| --- | --- |
| `*.class` | Cualquier fichero que termine en `.class` |
| `target/` | La carpeta `target` y todo su contenido |
| `.env` | Los ficheros llamados exactamente así |
| `# texto` | Nada: es un comentario |
| `!importante.log` | Excepción: **no** ignora este aunque otro patrón lo incluya |

## Deshacer cosas

| Situación | Orden |
| --- | --- |
| Descartar cambios no preparados de un fichero | `git restore fichero` |
| Quitar un fichero del área de preparación | `git restore --staged fichero` |
| Cambiar el mensaje del último commit (si no lo has subido) | `git commit --amend` |
| Deshacer un commit ya compartido, creando otro que lo revierte | `git revert <hash>` |
| Ver cómo era un fichero en un commit | `git show <hash>:ruta` |

## Git en el IDE

Todos los IDE integran Git: colorean los ficheros según su estado, marcan en el margen las líneas cambiadas, muestran las diferencias lado a lado y permiten hacer commits, ver la historia y resolver conflictos con ventanas gráficas. Merece la pena conocer las órdenes, porque explican lo que hacen esos botones.

> **Ojo:** Si subes una contraseña a un repositorio, borrarla en el siguiente commit **no** sirve: sigue en la historia. Hay que cambiar la contraseña. Por eso los secretos van en `.gitignore` desde el primer día.

> **Moka:** Haz commits como quien guarda la partida: a menudo, antes de algo arriesgado y con un nombre que te permita encontrar ese punto más tarde.
