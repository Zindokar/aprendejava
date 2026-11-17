O verdadeiro poder do Git aparece quando é preciso fazer várias coisas ao mesmo tempo: desenvolver uma função nova sem estragar a versão estável, corrigir um erro urgente no meio de outro trabalho, ou fazer cinco pessoas trabalharem no mesmo projeto. Para isso existem os **branches**, e para compartilhá-los, os **repositórios remotos** como o **GitHub**.

## Branches

Um **branch** (ramo) é uma linha de desenvolvimento independente. Tecnicamente, é só um ponteiro para um commit que avança quando você faz commits novos nele. O branch principal costuma se chamar **`main`**.

```text
git branch                    # lista os branches (* marca o atual)
git switch -c nova-busca      # cria um branch e muda para ele
git switch main               # volta para main
git branch -d nova-busca      # apaga um branch já mesclado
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
label "nova-busca" as LN
C1 -- C2
C2 -- C3
C3 -- C6
C3 -- C4
C4 -- C5
C6 .. LM
C5 .. LN
```

Enquanto você trabalha em `nova-busca`, `main` continua intacto: se surgir um erro urgente, você muda para `main`, corrige e volta.

## Mesclar

Quando o trabalho de um branch está pronto, ele é **mesclado** (*merge*) em outro:

```text
git switch main
git merge nova-busca
```

Há dois casos:

- **Avanço rápido** (*fast-forward*): se `main` não mudou desde que o branch foi criado, o Git só move o ponteiro de `main` até o último commit do branch. Nenhum commit novo é criado.
- **Mesclagem de três vias**: se os dois branches avançaram separadamente, o Git combina as mudanças a partir do seu **ancestral comum** (o último commit compartilhado) e cria um **commit de merge** com dois pais.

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
label "main (M: commit de merge)" as LM
label "nova-busca" as LN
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

## Conflitos

Se os dois branches mudaram **as mesmas linhas** de um arquivo, o Git não consegue decidir qual vale e ocorre um **conflito**. Ele marca o arquivo assim:

```text
<<<<<<< HEAD
double imposto = 0.21;
=======
double imposto = IMPOSTO_PADRAO;
>>>>>>> nova-busca
```

Para resolvê-lo: editar o arquivo deixando a versão correta (ou uma combinação), apagar as marcas, e depois `git add` e `git commit`. As IDEs têm uma ferramenta visual de três painéis que torna isso muito mais cômodo.

Os conflitos são normais no trabalho em equipe. Eles diminuem com branches de vida curta e mesclando com frequência.

## Repositórios remotos

Um **remoto** é uma cópia do repositório em outro lugar, normalmente um servidor como **GitHub**, **GitLab** ou **Bitbucket**.

| Comando | O que faz |
| --- | --- |
| `git clone <url>` | Copia um repositório remoto completo para o seu computador |
| `git remote -v` | Mostra os remotos configurados (o principal se chama `origin`) |
| `git push` | Envia os seus commits ao remoto |
| `git pull` | Baixa os commits novos do remoto e os mescla com os seus |
| `git fetch` | Baixa os commits novos sem mesclá-los |

Se alguém enviou mudanças antes de você, o `git push` é rejeitado: primeiro é preciso fazer `git pull`, resolver os possíveis conflitos e tentar de novo.

## Trabalhar em equipe com o GitHub

O fluxo mais difundido (*GitHub flow*) é:

1. Criar um **branch** para cada tarefa, a partir de `main` atualizado.
2. Fazer commits nele e enviá-lo com `git push -u origin nome-do-branch`.
3. Abrir uma **pull request** (PR): um pedido para mesclar o branch em `main`.
4. Os colegas **revisam** o código e comentam; a integração contínua executa os testes e a análise.
5. Quando é aprovado e está tudo verde, ele é **mesclado** em `main`.
6. O branch é apagado.

`main` está sempre em um estado estável e implantável, e nenhuma mudança entra sem que outra pessoa a tenha revisado.

O GitHub oferece também:

- **Issues**: registro de tarefas e incidentes, que podem ser referenciados nos commits e nas PRs («Closes #42»).
- **Projects**: quadros Kanban com as issues.
- **Actions**: a integração contínua da UT3.
- **Forks**: cópias de um repositório alheio na sua conta, para propor mudanças a projetos de código aberto por meio de PRs.

## Outros comandos úteis

| Comando | Para quê |
| --- | --- |
| `git log --oneline --graph --all` | Ver a história de todos os branches como um grafo |
| `git stash` / `git stash pop` | Guardar temporariamente mudanças sem fazer commit, e recuperá-las |
| `git rebase main` | Reaplicar os commits do seu branch em cima de `main`, para uma história linear (não use em branches compartilhados) |
| `git tag v1.0.0` | Marcar uma versão publicada |
| `git blame arquivo` | Ver quem mudou cada linha pela última vez |

> **Atenção:** Nunca reescreva a história que você já compartilhou (`git push --force`, `rebase` de branches públicos): os seus colegas teriam uma história diferente da do remoto e poderiam perder trabalho.

> **Moka:** Um branch é grátis e é criado em um instante. Use-os sem medo: cada experimento, cada tarefa e cada correção no seu próprio branch.
