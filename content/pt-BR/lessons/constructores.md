Na lição anterior você criava um objeto vazio e preenchia seus atributos um a um. Isso tem dois problemas: é trabalhoso, e durante um tempo existe um objeto **pela metade** (um aluno sem nome, um retângulo de base 0). A solução é o objeto já nascer completo: para isso existem os **construtores**.

## O que é um construtor

Um **construtor** é um bloco de código especial que é executado **ao criar o objeto** com `new`. Sua missão é deixá-lo em um estado inicial válido. Ele é reconhecido porque:

- Tem **exatamente o mesmo nome da classe**.
- **Não tem tipo de retorno**, nem mesmo `void`.

```java-run
public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno("Ada", 19);
        Aluno b = new Aluno("Alan", 23);

        System.out.println(a.nome + ", " + a.idade);
        System.out.println(b.nome + ", " + b.idade);
    }
}

class Aluno {
    String nome;
    int idade;

    Aluno(String nomeInicial, int idadeInicial) {
        nome = nomeInicial;
        idade = idadeInicial;
    }
}
```

Os argumentos escritos em `new Aluno("Ada", 19)` são os que o construtor recebe. Agora é **impossível** criar um aluno sem nome: o compilador não permite.

## A palavra this

Dar aos parâmetros nomes diferentes dos atributos (`nomeInicial`) é incômodo. O natural é chamá-los igual, mas então o parâmetro **esconde** o atributo: dentro do construtor, `nome` seria o parâmetro, e `nome = nome;` não faria nada.

A palavra **`this`** resolve a ambiguidade. `this` é uma referência ao **próprio objeto**, o que está sendo criado ou sobre o qual o método foi chamado. `this.nome` é sempre o atributo:

```java-run
public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno("Ada", 19);
        a.apresentarSe();
    }
}

class Aluno {
    String nome;
    int idade;

    Aluno(String nome, int idade) {
        this.nome = nome;   // atributo = parâmetro
        this.idade = idade;
    }

    void apresentarSe() {
        System.out.println("Eu sou " + this.nome + " e tenho " + idade + " anos");
    }
}
```

Em `apresentarSe` não há nenhum parâmetro que esconda o atributo, então o `this.` é opcional: `this.nome` e `nome` são a mesma coisa. O padrão `this.atributo = parametro;` você vai ver em quase todos os construtores escritos em Java.

## O construtor padrão

Como `new Aluno()` funcionava na lição anterior, se a classe não tinha construtor? Quando uma classe **não declara nenhum**, Java acrescenta automaticamente um **construtor padrão**, sem parâmetros e sem código.

Mas assim que você escreve **um** construtor, o construtor padrão **desaparece**:

```java-run
public class Main {
    public static void main(String[] args) {
        Aluno a = new Aluno();
    }
}

class Aluno {
    String nome;

    Aluno(String nome) {
        this.nome = nome;
    }
}
```

Não compila: já não existe um construtor sem argumentos. Se você precisar dele, terá que escrevê-lo.

## Vários construtores

Os construtores podem ser **sobrecarregados**, assim como os métodos: vários com listas de parâmetros diferentes, para criar objetos de formas diferentes.

```java-run
public class Main {
    public static void main(String[] args) {
        Retangulo a = new Retangulo(4, 3);
        Retangulo b = new Retangulo(5);
        Retangulo c = new Retangulo();

        System.out.println(a.area());
        System.out.println(b.area());
        System.out.println(c.area());
    }
}

class Retangulo {
    double base;
    double altura;

    Retangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    Retangulo(double lado) {         // um quadrado
        this(lado, lado);
    }

    Retangulo() {                    // por padrão, 1 x 1
        this(1, 1);
    }

    double area() {
        return base * altura;
    }
}
```

`this(...)` (com parênteses) é uma coisa diferente de `this.`: ele **chama outro construtor** da mesma classe. Assim o código que realmente inicializa fica em um só lugar. Ele precisa ser a **primeira instrução** do construtor.

## Validar no construtor

O construtor é o lugar ideal para impedir que nasçam objetos impossíveis: ele corrige o dado ou rejeita a criação.

```java-run
public class Main {
    public static void main(String[] args) {
        Produto p = new Produto("Teclado", -30);
        System.out.println(p.nome + ": " + p.preco);
    }
}

class Produto {
    String nome;
    double preco;

    Produto(String nome, double preco) {
        this.nome = nome;
        if (preco < 0) {
            this.preco = 0;     // um preço não pode ser negativo
        } else {
            this.preco = preco;
        }
    }
}
```

(Mais adiante você vai ver que o correto diante de um dado inválido costuma ser lançar uma exceção.)

## Valores iniciais dos atributos

Um atributo também pode receber seu valor inicial na própria declaração. É útil para valores que não dependem dos argumentos:

```java
class Partida {
    int vidas = 3;        // todas as partidas começam com 3 vidas
    int pontos;           // 0 por padrão
    String jogador;

    Partida(String jogador) {
        this.jogador = jogador;
    }
}
```

Primeiro esses valores são aplicados e depois o construtor é executado.

## Resumo

| | Construtor | Método |
| --- | --- | --- |
| Nome | O da classe | O que você quiser, em minúscula |
| Tipo de retorno | Não tem | Obrigatório (`void` ou um tipo) |
| Quando é executado | Uma vez, com `new` | Cada vez que é chamado |
| Para quê | Deixar o objeto pronto | Fazer algo com o objeto |

> **Atenção:** Se você escrever `void Aluno(String nome)`, com `void`, não é um construtor: é um método normal que por acaso tem o nome da classe, e não é executado com `new`. O compilador não avisa.

> **Moka:** Um bom construtor garante que, desde o primeiro instante de vida, o objeto faz sentido. Se a sua classe permite criar um `Aluno` sem nome, mais cedo ou mais tarde alguém vai criá-lo.
