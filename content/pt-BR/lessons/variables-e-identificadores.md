Um programa que só imprime frases fixas serve para pouco. Para fazer algo útil ele precisa **lembrar dados**: uma idade, um preço, um nome. É para isso que existem as variáveis.

## O que é uma variável?

Uma **variável** é um espaço da memória com um **nome**, um **tipo** e um **valor**. Imagine uma caixa com uma etiqueta: a etiqueta é o nome, o formato da caixa é o tipo (que espécie de coisa cabe nela) e o que está dentro é o valor.

```java-run
public class Main {
    public static void main(String[] args) {
        int idade = 18;
        String nome = "Lúcia";

        System.out.println(nome);
        System.out.println(idade);
    }
}
```

Repare que `nome` e `idade` vão **sem aspas** dentro de `println`: não queremos imprimir a palavra «idade», e sim o valor guardado na variável.

## Declarar, atribuir e inicializar

Criar uma variável se chama **declará-la**: indica-se o tipo e o nome. Dar um valor a ela é **atribuir**, e isso se faz com o operador `=`.

```java
int pontos;        // declaração
pontos = 100;      // atribuição
int vidas = 3;     // declaração + atribuição inicial (inicialização)
```

> **Atenção:** Em Java o `=` não significa «é igual a», e sim «guarde em». `vidas = 3` se lê: *guarde um 3 em vidas*.

Java é uma linguagem de **tipagem estática**: toda variável tem um tipo fixo desde que é declarada, e o compilador não deixa guardar nela algo de outro tipo nem usá-la antes de dar um valor. Comprove executando isto e lendo o erro:

```java-run
public class Main {
    public static void main(String[] args) {
        int total;
        System.out.println(total);
    }
}
```

## As variáveis variam

O valor de uma variável pode mudar quantas vezes for preciso. Cada atribuição **substitui** o valor anterior:

```java-run
public class Main {
    public static void main(String[] args) {
        int vidas = 3;
        System.out.println(vidas);

        vidas = 2;
        System.out.println(vidas);

        vidas = vidas - 1;
        System.out.println(vidas);
    }
}
```

A linha `vidas = vidas - 1` pode parecer estranha se você pensar em matemática. Leia da direita para a esquerda: primeiro se calcula `vidas - 1` e depois o resultado é guardado em `vidas`.

## Mostrar texto e variáveis juntos

O operador `+` entre um texto e qualquer outro valor os **concatena** (junta os dois):

```java-run
public class Main {
    public static void main(String[] args) {
        String nome = "Lúcia";
        int idade = 18;
        System.out.println(nome + " tem " + idade + " anos");
    }
}
```

Cuidado com os espaços: é você quem tem que colocá-los dentro das aspas.

## Identificadores: as regras dos nomes

O nome de uma variável (e de uma classe, de um método...) é um **identificador**. O Java impõe algumas regras:

- Só pode conter **letras, dígitos, `_` e `$`**.
- **Não pode começar por um dígito**: `dia2` vale, `2dia` não.
- **Não pode conter espaços** nem hifens: `preco-total` não vale.
- **Não pode ser uma palavra reservada** da linguagem: `class`, `int`, `public`, `static`, `void`, `if`, `for`...
- Diferencia maiúsculas de minúsculas: `total` e `Total` são variáveis diferentes.

## Convenções: para que se entenda

Além das regras (obrigatórias), há **convenções** que toda a comunidade Java segue:

| Elemento | Convenção | Exemplos |
| --- | --- | --- |
| Variáveis e métodos | `lowerCamelCase` | `idade`, `precoTotal`, `numeroDeAlunos` |
| Classes | `UpperCamelCase` | `Main`, `String`, `ContaBancaria` |
| Constantes | `MAIUSCULAS_COM_SUBLINHADOS` | `IMPOSTO`, `MAX_TENTATIVAS` |

E a norma mais importante: use **nomes que expliquem o que guardam**. `precoComImposto` é melhor que `p2`, e `x` só é um bom nome em matemática.

## var: deixe o compilador deduzir o tipo

Desde o Java 10 você pode escrever `var` no lugar do tipo quando inicializa a variável na mesma linha. O compilador deduz o tipo a partir do valor:

```java
var cidade = "Sevilha";   // o compilador deduz String
var habitantes = 680000;  // o compilador deduz int
```

A variável continua tendo um tipo fixo; você só não o escreve. Enquanto aprende, é melhor escrever o tipo explicitamente: isso obriga a pensar no que você está guardando.

## Comentários

Os **comentários** são anotações para as pessoas; o compilador os ignora por completo.

```java
// Comentário de uma linha

/* Comentário
   de várias linhas */

/**
 * Comentário de documentação (Javadoc).
 * Você vai vê-lo no módulo de Ambientes de Desenvolvimento.
 */
```

> **Moka:** Um bom comentário explica **por que** você faz algo, não **o que** faz. `vidas = vidas - 1; // tira uma vida` não acrescenta nada que o código já não diga.
