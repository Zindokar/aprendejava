Os atributos de uma classe não precisam ser só números e textos: podem ser **objetos de outras classes**. Um pedido tem um cliente, um carro tem um motor, uma equipe tem jogadores. Construir classes a partir de outras se chama **composição**, e é a forma como os programas reais modelam o mundo.

## Um objeto dentro de outro

Quando entre duas classes se pode dizer «**tem um**», uma é atributo da outra:

```java-run
public class Main {
    public static void main(String[] args) {
        Endereco e = new Endereco("Rua Direita 5", "Salvador");
        Cliente c = new Cliente("Ada", e);

        System.out.println(c);
        System.out.println(c.getEndereco().getCidade());
    }
}

class Endereco {
    private String rua;
    private String cidade;

    public Endereco(String rua, String cidade) {
        this.rua = rua;
        this.cidade = cidade;
    }

    public String getCidade() {
        return cidade;
    }

    @Override
    public String toString() {
        return rua + ", " + cidade;
    }
}

class Cliente {
    private String nome;
    private Endereco endereco;        // um Cliente TEM UM Endereco

    public Cliente(String nome, Endereco endereco) {
        this.nome = nome;
        this.endereco = endereco;
    }

    public Endereco getEndereco() {
        return endereco;
    }

    @Override
    public String toString() {
        return nome + " (" + endereco + ")";
    }
}
```

Repare em dois detalhes:

- `c.getEndereco().getCidade()` **encadeia** chamadas: a primeira devolve um `Endereco` e sobre ele se chama a segunda.
- O `toString` de `Cliente` aproveita o de `Endereco`. Cada classe cuida do que é seu.

## Delegar

Uma classe composta não faz todo o trabalho: ela **delega** às suas partes. O carro não sabe como se liga um motor; ele pede ao motor.

```java-run
public class Main {
    public static void main(String[] args) {
        Carro carro = new Carro("Fiat", 110);

        carro.ligar();
        System.out.println(carro.estaFuncionando());
        System.out.println(carro);
    }
}

class Motor {
    private int cavalos;
    private boolean ligado;

    public Motor(int cavalos) {
        this.cavalos = cavalos;
    }

    public void acionar() {
        ligado = true;
    }

    public boolean isLigado() {
        return ligado;
    }

    public int getCavalos() {
        return cavalos;
    }
}

class Carro {
    private String marca;
    private Motor motor;

    public Carro(String marca, int cavalos) {
        this.marca = marca;
        this.motor = new Motor(cavalos);    // o carro cria seu próprio motor
    }

    public void ligar() {
        motor.acionar();                     // delega ao motor
    }

    public boolean estaFuncionando() {
        return motor.isLigado();
    }

    @Override
    public String toString() {
        return marca + " de " + motor.getCavalos() + " cv";
    }
}
```

## Composição e agregação

Há duas formas de «ter» outro objeto, e a diferença está em **quem o cria** e **de quem depende sua vida**:

| | Composição | Agregação |
| --- | --- | --- |
| Relação | A parte não existe sem o todo | A parte existe por conta própria |
| Quem cria a parte | O próprio objeto, por dentro | Vem de fora, por parâmetro |
| Exemplo | Um `Carro` e seu `Motor` | Um `Cliente` e seu `Endereco`, uma `Equipe` e seus `Jogador` |

No primeiro exemplo da lição o endereço é criado fora e passado ao cliente: é agregação. No segundo, o carro faz `new Motor(...)` dentro do seu construtor: é composição. Nos diagramas de classes UML, que você vai ver em Ambientes de Desenvolvimento, eles são desenhados com um losango branco (agregação) ou preto (composição).

## Um objeto com muitos objetos

O mais comum é que uma classe contenha **vários** objetos de outra. Com o que você sabe, eles são guardados em um array, junto com um contador de quantos há:

```java-run
public class Main {
    public static void main(String[] args) {
        Equipe equipe = new Equipe("Os Compiladores", 5);

        equipe.contratar(new Jogador("Ada", 12));
        equipe.contratar(new Jogador("Alan", 7));
        equipe.contratar(new Jogador("Grace", 20));

        System.out.println(equipe.totalGols());
        System.out.println(equipe.artilheiro());
    }
}

class Jogador {
    private String nome;
    private int gols;

    public Jogador(String nome, int gols) {
        this.nome = nome;
        this.gols = gols;
    }

    public int getGols() {
        return gols;
    }

    @Override
    public String toString() {
        return nome + " (" + gols + ")";
    }
}

class Equipe {
    private String nome;
    private Jogador[] jogadores;     // uma Equipe TEM VÁRIOS Jogador
    private int quantos;             // posições ocupadas

    public Equipe(String nome, int capacidade) {
        this.nome = nome;
        this.jogadores = new Jogador[capacidade];
    }

    public boolean contratar(Jogador j) {
        if (quantos == jogadores.length) {
            return false;                    // elenco completo
        }
        jogadores[quantos] = j;
        quantos++;
        return true;
    }

    public int totalGols() {
        int total = 0;
        for (int i = 0; i < quantos; i++) {
            total += jogadores[i].getGols();
        }
        return total;
    }

    public Jogador artilheiro() {
        Jogador melhor = jogadores[0];
        for (int i = 1; i < quantos; i++) {
            if (jogadores[i].getGols() > melhor.getGols()) {
                melhor = jogadores[i];
            }
        }
        return melhor;
    }
}
```

Os laços vão até `quantos`, não até `jogadores.length`: as posições ainda não ocupadas valem `null`, e usá-las provocaria uma `NullPointerException`.

Na unidade de coleções você vai substituir o array e o contador por um `ArrayList`, que cresce sozinho. A ideia de fundo é a mesma.

## Cuidado com as referências compartilhadas

Um atributo de tipo objeto guarda uma **referência**. Se o mesmo objeto for entregue a dois donos, os dois compartilham um só:

```java-run
public class Main {
    public static void main(String[] args) {
        Endereco e = new Endereco("Salvador");
        Cliente ada = new Cliente("Ada", e);
        Cliente alan = new Cliente("Alan", e);     // o mesmo endereço

        ada.getEndereco().setCidade("Recife");

        System.out.println(alan.getEndereco().getCidade());
    }
}

class Endereco {
    private String cidade;

    public Endereco(String cidade) {
        this.cidade = cidade;
    }

    public String getCidade() {
        return cidade;
    }

    public void setCidade(String cidade) {
        this.cidade = cidade;
    }
}

class Cliente {
    private String nome;
    private Endereco endereco;

    public Cliente(String nome, Endereco endereco) {
        this.nome = nome;
        this.endereco = endereco;
    }

    public Endereco getEndereco() {
        return endereco;
    }
}
```

Alan se mudou para Recife sem ficar sabendo. Às vezes compartilhar é exatamente o que se quer (dois alunos da mesma turma devem ver a mesma `Turma`); outras vezes é um erro. Quando cada objeto precisa da sua própria cópia, cria-se uma nova no construtor:

```java
this.endereco = new Endereco(endereco.getCidade());   // cópia defensiva
```

As classes **imutáveis**, como `String` ou `LocalDate`, não têm esse problema: como não podem mudar, tanto faz compartilhá-las.

## Resumo

- Se A **tem um** B, B é um atributo de A.
- Uma classe composta **delega** às suas partes em vez de fazer tudo sozinha.
- **Composição**: a parte é criada pelo todo. **Agregação**: a parte vem de fora.
- Para «tem vários», por enquanto, um array e um contador.

> **Atenção:** Um atributo de tipo objeto vale `null` até que um lhe seja atribuído. Se o construtor de `Carro` esquecer de criar o motor, `carro.ligar()` falha com uma `NullPointerException`.

> **Moka:** As classes grandes são feitas juntando classes pequenas. Se uma classe tem dez atributos, veja se três deles não são na verdade um `Endereco` esperando para ser extraído.
