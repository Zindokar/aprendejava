As classes não vivem isoladas: um aluno se matricula em um curso, um pedido tem itens, um carro tem um motor. Os **relacionamentos** são a parte mais importante de um diagrama de classes, porque mostram como os objetos colaboram. Nesta lição você verá os relacionamentos de **associação** e as suas formas mais fortes, a **agregação** e a **composição**.

## Associação

Uma **associação** indica que os objetos de uma classe estão **conectados** aos de outra e podem se comunicar. Ela é desenhada como uma linha entre as duas classes:

```plantuml
class Professor
class Disciplina
Professor "1" - "0..*" Disciplina : ministra >
```

Uma associação pode ter:

- Um **nome** (um verbo: *ministra*), às vezes com uma seta que indica o sentido de leitura.
- **Multiplicidades** em cada extremo: quantos objetos dessa classe se relacionam com **um** da outra. Aqui: um professor ministra de zero a muitas disciplinas, e cada disciplina é ministrada por um professor.
- **Papéis**: o papel de cada classe no relacionamento (`orientador`, `alunos`).

Lê-se assim: «um `Professor` ministra `0..*` disciplinas; uma `Disciplina` é ministrada por `1` professor».

### Navegabilidade

Uma seta em um extremo indica que o relacionamento pode ser **percorrido nesse sentido**: a partir de um objeto é possível chegar ao outro.

```plantuml
class Pedido
class Cliente
Pedido "0..*" -> "1" Cliente
note bottom of Pedido
  O pedido conhece o seu cliente;
  o cliente não conhece os seus pedidos.
end note
```

Em Java, a navegabilidade é um **atributo**: `Pedido` tem um atributo `Cliente cliente`. Se a associação é bidirecional, cada classe tem um atributo da outra.

### Da associação ao código

A multiplicidade do extremo navegável decide o tipo do atributo:

| Multiplicidade | Atributo em Java |
| --- | --- |
| `1` | `private Cliente cliente;` (obrigatório: costuma ser pedido no construtor) |
| `0..1` | `private Cliente cliente;` (pode ser `null`) |
| `0..*` ou `1..*` | `private List<Disciplina> disciplinas = new ArrayList<>();` |

### Associação reflexiva

Uma classe pode se associar **consigo mesma**: um `Funcionario` tem um `chefe` que também é um `Funcionario`; um `Topico` de um fórum tem `respostas` que são tópicos.

## Agregação

A **agregação** é uma associação do tipo **todo-parte** fraca: o todo **contém** partes, mas as partes **podem existir por conta própria** e podem pertencer a vários todos. Ela é desenhada com um **losango branco** no lado do todo:

```plantuml
class Time
class Jogador
Time "1" o- "0..*" Jogador
```

Um jogador existe mesmo que o time desapareça, e pode mudar de time.

## Composição

A **composição** é um relacionamento todo-parte **forte**: as partes **não fazem sentido sem o todo**, pertencem a um único todo e **são criadas e destruídas com ele**. Ela é desenhada com um **losango preto**:

```plantuml
class NotaFiscal
class ItemNota
NotaFiscal "1" *- "1..*" ItemNota
```

Se a nota fiscal for apagada, os seus itens desaparecem com ela; um item não pode passar para outra nota.

## Comparação

| | Associação | Agregação ◇ | Composição ◆ |
| --- | --- | --- | --- |
| Relacionamento | «usa», «conhece» | «tem» (fraco) | «é formado por» (forte) |
| A parte vive sem o todo? | Sim | Sim | **Não** |
| Pode ser compartilhada? | Sim | Sim | **Não**: um único todo |
| Multiplicidade do todo | Qualquer uma | Qualquer uma | `1` (ou `0..1`) |
| Em Java | Atributo que é recebido | Atributo que é recebido de fora | A parte é **criada dentro** do todo |
| Exemplo | Professor — Disciplina | Time ◇ Jogador | NotaFiscal ◆ ItemNota |

No código, a diferença está em **quem cria a parte** (você viu isso na lição de composição da UT6 de Programação):

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        // Agregação: os jogadores existem fora do time e são passados a ele
        Jogador ada = new Jogador("Ada");
        Time time = new Time("Os Compiladores");
        time.contratar(ada);

        // Composição: os itens são criados pela própria nota fiscal
        NotaFiscal nf = new NotaFiscal("NF-001");
        nf.adicionarItem("Teclado", 2, 30);
        nf.adicionarItem("Mouse", 1, 15);

        System.out.println(time.getNome() + ": " + time.getJogadores());
        System.out.println(nf.getNumero() + ": R$ " + nf.total());
    }
}

class Jogador {
    private final String nome;
    Jogador(String nome) { this.nome = nome; }
    @Override public String toString() { return nome; }
}

class Time {                                         // Time ◇── Jogador
    private final String nome;
    private final List<Jogador> jogadores = new ArrayList<>();
    Time(String nome) { this.nome = nome; }
    void contratar(Jogador j) { jogadores.add(j); } // a parte vem de fora
    String getNome() { return nome; }
    List<Jogador> getJogadores() { return jogadores; }
}

class NotaFiscal {                                   // NotaFiscal ◆── ItemNota
    private final String numero;
    private final List<ItemNota> itens = new ArrayList<>();
    NotaFiscal(String numero) { this.numero = numero; }
    void adicionarItem(String produto, int unidades, double preco) {
        itens.add(new ItemNota(produto, unidades, preco));   // a parte é criada dentro
    }
    double total() {
        return itens.stream().mapToDouble(ItemNota::valor).sum();
    }
    String getNumero() { return numero; }
}

class ItemNota {
    private final String produto;
    private final int unidades;
    private final double preco;
    ItemNota(String produto, int unidades, double preco) {
        this.produto = produto;
        this.unidades = unidades;
        this.preco = preco;
    }
    double valor() { return unidades * preco; }
}
```

## Classe de associação

Às vezes o próprio relacionamento tem dados. A **nota** não é do aluno nem da disciplina: é do aluno **na** disciplina. Isso é modelado com uma **classe de associação**, unida à linha da associação com uma linha tracejada:

```plantuml
class Aluno
class Disciplina
class "Matrícula" as Matricula {
  - nota : double
  - tentativa : int
}
Aluno "0..*" - "0..*" Disciplina
(Aluno, Disciplina) .. Matricula
```

Em Java ela é implementada como uma classe normal, `Matricula`, com referências ao aluno e à disciplina, e com os seus próprios atributos.

> **Atenção:** Não abuse da composição. Se você está em dúvida se a parte pode viver sem o todo, provavelmente é uma agregação ou uma simples associação.

> **Moka:** Leia cada relacionamento em voz alta nos dois sentidos, com as suas multiplicidades. Se alguma frase soar estranha («uma disciplina é ministrada por zero professores»), o diagrama tem um erro.
