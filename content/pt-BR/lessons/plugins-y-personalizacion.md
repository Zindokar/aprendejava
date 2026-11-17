Nenhuma IDE vem de fábrica com tudo o que um projeto pode precisar. Por isso todas podem ser **ampliadas** com *plugins* (ou extensões) e **personalizadas** para se adaptarem à sua forma de trabalhar e às normas da sua equipe.

## O que é um plugin

Um **plugin** é um módulo instalado na IDE para acrescentar funções: suporte a uma linguagem nova, integração com uma ferramenta, um analisador de código, um tema visual… A arquitetura de plugins é o que permite que uma mesma IDE sirva para Java, para desenvolvimento web ou para bancos de dados.

Eles são instalados a partir do **marketplace** de cada IDE:

| IDE | Onde |
| --- | --- |
| IntelliJ IDEA | *Settings → Plugins → Marketplace* |
| Eclipse | *Help → Eclipse Marketplace* |
| Visual Studio Code | Painel de *Extensões* |

## Plugins úteis para Java

| Tipo | Exemplos | Para quê |
| --- | --- | --- |
| Qualidade do código | **SonarLint** (SonarQube for IDE), **Checkstyle**, **SpotBugs**, **PMD** | Detectar erros, maus cheiros e desvios das normas de estilo enquanto você digita (UT4) |
| Testes | Integração do **JUnit**, cobertura de código | Executar testes e ver quais linhas eles cobrem (UT3) |
| Controle de versões | Git (integrado), GitHub, GitLab | Commits, branches, *pull requests* sem sair da IDE |
| Build | Maven, Gradle (integrados) | Dependências e compilação |
| Bancos de dados | *Database tools*, DBeaver | Conectar-se ao banco de dados e executar consultas |
| Diagramas | PlantUML | Desenhar diagramas UML a partir de texto (UT5 e UT6) |
| Outras linguagens | Kotlin, Python, Markdown, XML | Editar outros tipos de arquivo |
| Assistentes | Assistentes de IA | Sugestões de código |

## Personalizar o ambiente

Na configuração da IDE é possível ajustar praticamente tudo:

- **Aparência**: tema claro ou escuro, tipo e tamanho da fonte do editor. Para programar usam-se **fontes monoespaçadas** (todas as letras ocupam o mesmo espaço), como JetBrains Mono, Fira Code ou Consolas, que alinham o código e distinguem bem `0` de `O` e `l` de `1`.
- **Atalhos de teclado** (*keymap*): podem ser mudados ou é possível adotar os de outra IDE, útil se você vem do Eclipse ou do VS Code.
- **Estilo de código**: indentação, espaços, posição das chaves, ordem dos `import`. É aplicado ao reformatar.
- **Templates**: criar abreviações para o código que você mais usa.
- **Inspeções**: quais avisos a IDE mostra e com que gravidade.
- **Codificação dos arquivos**: sempre **UTF-8**, para que os acentos e o ç não se corrompam.

## Configuração do projeto e da equipe

Há dois níveis de configuração:

- **Da IDE (pessoal)**: tema, fonte, atalhos. Cada um escolhe os seus.
- **Do projeto (compartilhada)**: estilo de código, codificação, versão do Java, inspeções. Deve ser igual para toda a equipe.

Para que a configuração compartilhada não dependa de qual IDE cada um usa, ela é guardada em arquivos padrão dentro do repositório:

```text
# .editorconfig: entendido pelo IntelliJ, pelo Eclipse (com plugin), pelo VS Code…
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

A versão do Java, as dependências e os plugins de análise são fixados no `pom.xml` ou no `build.gradle`, como você verá na próxima lição. Assim, o projeto é compilado da mesma forma em qualquer IDE e no servidor de integração contínua.

## Exportar e importar a configuração

As IDEs permitem **exportar** a configuração para um arquivo e **importá-la** em outro computador, ou sincronizá-la com uma conta. Isso é útil ao trocar de computador ou para distribuir a mesma configuração em uma sala de aula.

## Desempenho

Cada plugin consome memória e tempo de inicialização. Se a IDE estiver lenta:

- Desative os plugins que você não usa.
- Aumente a memória máxima da IDE (no IntelliJ, *Help → Change Memory Settings*).
- Exclua da indexação as pastas que não são código (`target`, `node_modules`).

> **Atenção:** Instale plugins só de fontes confiáveis. Um plugin tem acesso a todo o seu código e ao seu computador: um malicioso poderia roubar credenciais ou modificar o código.

> **Moka:** Personalize a sua IDE para ficar à vontade, mas compartilhe com a equipe tudo o que afeta o código. O seu tema de cores é problema seu; a indentação, não.
