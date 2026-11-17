Até agora seus programas viveram dentro de um único bloco: `main`. Isso funciona enquanto eles são curtos, mas um programa real tem milhares de linhas, e ninguém consegue entender milhares de linhas seguidas. A solução é tão velha quanto a engenharia: **dividir para conquistar**. Em Java, as peças em que um programa se divide se chamam **métodos**.

## O que é um método

Um **método** é um bloco de código com **nome** que realiza uma tarefa concreta. Ele é escrito uma vez e pode ser executado (diz-se **chamado** ou **invocado**) quantas vezes for preciso.

Você já usou muitos sem saber: `println`, `nextInt`, `parseInt`... e escreveu um em cada programa: `main`. Agora você vai criar os seus:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Começa o programa");
        saudar();
        saudar();
        System.out.println("Termina o programa");
    }

    static void saudar() {
        System.out.println("Olá!");
        System.out.println("Bem-vindo ao curso");
    }
}
```

## Definir e chamar

Há dois momentos diferentes:

- **Definir** o método: escrever seu código. Isso é feito **dentro da classe**, mas **fora** de `main` e de qualquer outro método (os métodos não se aninham).
- **Chamá-lo**: escrever seu nome seguido de parênteses, `saudar();`.

A definição tem duas partes: o **cabeçalho** e o **corpo**.

```java
static void saudar() {              // cabeçalho
    System.out.println("Olá!");     // corpo
}
```

| Parte do cabeçalho | Significado |
| --- | --- |
| `static` | Permite chamá-lo diretamente de `main`. Por enquanto, coloque-o sempre; você vai entendê-lo ao estudar as classes |
| `void` | O método não devolve nenhum resultado (você vai ver isso na próxima lição) |
| `saudar` | O nome: um identificador em *lowerCamelCase*, normalmente um **verbo** |
| `()` | Os parâmetros. Vazios, por enquanto |

A ordem em que os métodos são definidos dentro da classe **não importa**: você pode chamar um método definido mais abaixo.

## O fluxo de execução

Quando Java encontra uma chamada, ele **salta** para o corpo do método, executa-o inteiro e **volta** ao ponto exato de onde foi chamado. Acompanhe com este exemplo:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("1. Estou em main");
        mostrarMenu();
        System.out.println("4. Voltei para main");
    }

    static void mostrarMenu() {
        System.out.println("2. Estou em mostrarMenu");
        desenharLinha();
        System.out.println("3. Voltei para mostrarMenu");
    }

    static void desenharLinha() {
        System.out.println("--------------------");
    }
}
```

Um método pode chamar outros métodos. A execução sempre começa em `main`, e um método que ninguém chama nunca é executado.

## Por que dividir em métodos

- **Reutilizar.** Se uma tarefa se repete em três lugares, ela é escrita uma vez e chamada três vezes. E se for preciso corrigi-la, corrige-se em um só lugar.
- **Ler melhor.** Um `main` formado por chamadas com bons nomes se lê como um índice: `lerDados()`, `calcularNota()`, `mostrarResultado()`.
- **Pensar pequeno.** Cada método resolve um problema reduzido, que pode ser escrito e testado separadamente.

Compare. Este programa desenha um título emoldurado; primeiro, tudo em `main`:

```java
System.out.println("====================");
System.out.println("  LISTA DE ALUNOS");
System.out.println("====================");
// ... muitas linhas depois ...
System.out.println("====================");
```

E agora com um método:

```java-run
public class Main {
    public static void main(String[] args) {
        desenharLinha();
        System.out.println("  LISTA DE ALUNOS");
        desenharLinha();
        System.out.println("  Ada Lovelace");
        System.out.println("  Alan Turing");
        desenharLinha();
    }

    static void desenharLinha() {
        for (int i = 0; i < 20; i++) {
            System.out.print("=");
        }
        System.out.println();
    }
}
```

Se amanhã a linha tiver que ser de hífens, basta mudar um caractere em um só lugar.

> **Atenção:** Definir um método dentro de outro é um erro de compilação muito frequente no começo. Confira as chaves: `main` precisa **fechar** antes que comece o método seguinte, e todos ficam dentro das chaves da classe.

> **Moka:** Uma boa pista de que falta um método: você copiou e colou um pedaço de código. Copiar e colar é pegar emprestado do futuro; o método é pagar à vista.
