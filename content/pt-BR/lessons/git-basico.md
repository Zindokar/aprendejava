Quem nunca teve uma pasta com `trabalho.java`, `trabalho_v2.java`, `trabalho_final.java` e `trabalho_final_AGORA_VAI.java`? Um **sistema de controle de versões** resolve esse problema de forma profissional: guarda a história completa do projeto, permite voltar a qualquer versão e torna possível que várias pessoas trabalhem ao mesmo tempo no mesmo código. O mais usado do mundo, de longe, é o **Git**.

## O que é o controle de versões

Um sistema de controle de versões registra as **mudanças** feitas nos arquivos ao longo do tempo, de modo que é possível:

- Ver **o que** mudou, **quando**, **quem** mudou e **por quê**.
- **Voltar** a uma versão anterior de um arquivo ou do projeto inteiro.
- Trabalhar em paralelo em **branches** e depois combinar o trabalho.
- Ter uma **cópia de segurança** completa em outros computadores.

Há dois modelos:

| | Centralizado | Distribuído |
| --- | --- | --- |
| História | Em um servidor central | Cada cópia tem a história completa |
| Sem conexão | Não é possível trabalhar com a história | É possível fazer quase tudo |
| Exemplos | Subversion (SVN), CVS | **Git**, Mercurial |

## As três áreas do Git

Um projeto com Git tem três zonas, e entendê-las é a chave de tudo:

```plantuml
left to right direction
rectangle "Diretório de trabalho\n(os seus arquivos)" as W
rectangle "Área de preparação\n(staging / índice)" as S
database "Repositório\n(história: .git)" as R
W --> S : git add
S --> R : git commit
```

- **Diretório de trabalho**: os arquivos como você os vê e edita.
- **Área de preparação** (*staging area*): as mudanças que você escolheu para o próximo commit.
- **Repositório**: a pasta oculta `.git`, com todos os commits.

Um **commit** é uma fotografia do projeto em um momento, com uma mensagem que explica a mudança, o autor, a data e um identificador único (um *hash* como `3f9a2c1`).

## Estados de um arquivo

| Estado | Significado |
| --- | --- |
| **Não rastreado** (*untracked*) | O Git ainda não o controla |
| **Não modificado** | Igual ao último commit |
| **Modificado** | Mudou, mas não está preparado |
| **Preparado** (*staged*) | Será incluído no próximo commit |

## Os comandos básicos

```text
git init                      # transforma a pasta em um repositório
git status                    # o que mudou e o que está preparado
git add Main.java             # prepara um arquivo (git add . prepara tudo)
git commit -m "Acrescenta o cálculo da média"
git log --oneline             # história resumida
git diff                      # mudanças ainda não preparadas
git restore Main.java         # descarta as mudanças de um arquivo
```

Configuração inicial, uma única vez por computador:

```text
git config --global user.name "Ada Lovelace"
git config --global user.email "ada@exemplo.com.br"
```

Um ciclo de trabalho normal:

```text
$ git status
On branch main
Changes not staged for commit:
        modified:   src/main/java/Notas.java
Untracked files:
        src/main/java/Boletim.java

$ git add src/main/java/Notas.java src/main/java/Boletim.java
$ git commit -m "Gera o boletim de notas em PDF"
[main 7c41e0a] Gera o boletim de notas em PDF
 2 files changed, 58 insertions(+), 3 deletions(-)
```

## Bons commits

- **Pequenos e com um único propósito**: um commit, uma mudança lógica. Assim a história é compreensível e é possível desfazer uma mudança específica.
- **Que compilem e passem nos testes**.
- **Com uma boa mensagem**: no imperativo ou descritiva, explicando o **porquê** se não for óbvio. «Corrige a média quando não há notas» é útil; «mudanças» ou «ajuste» não dizem nada.

## Ignorar arquivos: .gitignore

Nem tudo deve ser versionado. O que é gerado (compilados, JAR), o que depende de cada computador (configuração da IDE) e, sobretudo, os **segredos** (senhas, chaves) são excluídos no arquivo `.gitignore`:

```text
# Compilados e gerados
*.class
target/
build/

# IDE
.idea/
*.iml

# Segredos: nunca no repositório
.env
```

| Padrão | Ignora |
| --- | --- |
| `*.class` | Qualquer arquivo que termine em `.class` |
| `target/` | A pasta `target` e todo o seu conteúdo |
| `.env` | Os arquivos chamados exatamente assim |
| `# texto` | Nada: é um comentário |
| `!importante.log` | Exceção: **não** ignora este, mesmo que outro padrão o inclua |

## Desfazer coisas

| Situação | Comando |
| --- | --- |
| Descartar mudanças não preparadas de um arquivo | `git restore arquivo` |
| Tirar um arquivo da área de preparação | `git restore --staged arquivo` |
| Mudar a mensagem do último commit (se você não o enviou) | `git commit --amend` |
| Desfazer um commit já compartilhado, criando outro que o reverte | `git revert <hash>` |
| Ver como era um arquivo em um commit | `git show <hash>:caminho` |

## Git na IDE

Todas as IDEs integram o Git: colorem os arquivos conforme o seu estado, marcam na margem as linhas alteradas, mostram as diferenças lado a lado e permitem fazer commits, ver a história e resolver conflitos com janelas gráficas. Vale a pena conhecer os comandos, porque eles explicam o que esses botões fazem.

> **Atenção:** Se você enviar uma senha para um repositório, apagá-la no commit seguinte **não** adianta: ela continua na história. É preciso trocar a senha. Por isso os segredos vão para o `.gitignore` desde o primeiro dia.

> **Moka:** Faça commits como quem salva o jogo: com frequência, antes de algo arriscado e com um nome que permita encontrar esse ponto mais tarde.
