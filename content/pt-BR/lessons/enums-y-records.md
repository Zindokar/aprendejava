Além de `class`, Java oferece duas formas especializadas de definir tipos, que poupam muito código em duas situações muito comuns: quando um dado só pode assumir **alguns poucos valores fixos** (um `enum`) e quando uma classe só serve para **agrupar dados** que não mudam (um `record`).

## O problema dos valores soltos

Como se guarda o estado de um pedido? Com o que vimos até agora, com uma `String` ou um `int`:

```java
String estado = "enviado";
// ...
if (estado.equals("Enviado")) { ... }     // nunca é verdade: o E maiúsculo
```

Nada impede escrever `"envaido"`, `"ENVIADO"` ou `"batata"`. O compilador não pode ajudar, porque para ele qualquer texto é válido.

## Enumerações

Um **`enum`** define um tipo cujos únicos valores possíveis são os de uma lista fechada:

```java-run
public class Main {
    public static void main(String[] args) {
        Estado e = Estado.ENVIADO;

        System.out.println(e);
        System.out.println(e == Estado.ENVIADO);
        System.out.println(e == Estado.ENTREGUE);
    }
}

enum Estado {
    PENDENTE, ENVIADO, ENTREGUE, CANCELADO
}
```

Uma variável do tipo `Estado` só pode valer um desses quatro valores (ou `null`). Se você escrever `Estado.ENVAIDO`, o programa não compila: o erro é detectado antes de executar.

- Os valores são **constantes**: escrevem-se em maiúsculas.
- Comparam-se com **`==`**, sem medo: de cada valor existe um único objeto.
- Ao imprimi-los sai seu nome.

## Enumerações e switch

`enum` e `switch` se encaixam perfeitamente. Dentro dos `case` escreve-se o valor sem o nome do tipo:

```java-run
public class Main {
    public static void main(String[] args) {
        Semaforo luz = Semaforo.AMARELO;

        String ordem = switch (luz) {
            case VERDE -> "Siga";
            case AMARELO -> "Reduza";
            case VERMELHO -> "Pare";
        };
        System.out.println(ordem);
    }
}

enum Semaforo {
    VERDE, AMARELO, VERMELHO
}
```

Como o `switch` cobre todos os valores, não é preciso `default`. E se algum dia uma cor nova for acrescentada ao `enum`, o compilador vai avisar que este `switch` está incompleto.

## Métodos que todo enum traz

```java-run
public class Main {
    public static void main(String[] args) {
        // values(): um array com todos os valores, em ordem
        for (Dia d : Dia.values()) {
            System.out.println(d.ordinal() + " " + d.name());
        }

        // valueOf(): de texto para valor do enum
        Dia escolhido = Dia.valueOf("QUARTA");
        System.out.println(escolhido);
    }
}

enum Dia {
    SEGUNDA, TERCA, QUARTA, QUINTA, SEXTA
}
```

| Método | O que faz |
| --- | --- |
| `Dia.values()` | Array com todos os valores |
| `Dia.valueOf("SEGUNDA")` | O valor com esse nome exato (se não existir, lança `IllegalArgumentException`) |
| `d.name()` | Seu nome, como `String` |
| `d.ordinal()` | Sua posição na lista, começando em 0 |
| `d.compareTo(outro)` | Compara posições |

`valueOf` é a forma de converter em `enum` um texto lido pelo teclado; combine-o com `toUpperCase()` para aceitar minúsculas.

## Enumerações com dados

Um `enum` é uma classe: pode ter atributos, construtor e métodos. Cada valor passa seus dados entre parênteses:

```java-run
public class Main {
    public static void main(String[] args) {
        Tamanho t = Tamanho.G;
        System.out.println(t + ": " + t.getCentimetros() + " cm");

        for (Tamanho tamanho : Tamanho.values()) {
            if (tamanho.ehGrande()) {
                System.out.println(tamanho);
            }
        }
    }
}

enum Tamanho {
    P(46), M(50), G(54), GG(58);         // ; antes dos atributos

    private final int centimetros;

    Tamanho(int centimetros) {           // o construtor é sempre privado
        this.centimetros = centimetros;
    }

    public int getCentimetros() {
        return centimetros;
    }

    public boolean ehGrande() {
        return centimetros >= 54;
    }
}
```

Não é possível fazer `new Tamanho(...)`: os únicos objetos que existem são os da lista.

## Um enum como atributo

O comum é que o `enum` seja o tipo de um atributo de outra classe:

```java
class Pedido {
    private String artigo;
    private Estado estado = Estado.PENDENTE;

    public void enviar() {
        if (estado == Estado.PENDENTE) {
            estado = Estado.ENVIADO;
        }
    }
}
```

## Records

Muitas classes só existem para transportar dados: um ponto, um intervalo de datas, uma linha de um arquivo. Escrevê-las à mão obriga a repetir sempre a mesma coisa: atributos privados, construtor, getters, `toString`, `equals` e `hashCode`. Um **`record`** gera tudo a partir de uma única linha:

```java-run
public class Main {
    public static void main(String[] args) {
        Ponto a = new Ponto(3, 7);
        Ponto b = new Ponto(3, 7);

        System.out.println(a.x() + ", " + a.y());   // acessores
        System.out.println(a);                       // toString
        System.out.println(a.equals(b));             // equals por conteúdo
    }
}

record Ponto(int x, int y) { }
```

Com `record Ponto(int x, int y) { }`, o compilador cria:

- Dois atributos `private final`: `x` e `y`.
- Um construtor com os dois parâmetros.
- Um método de consulta por atributo, **com o mesmo nome**: `x()` e `y()` (não `getX()`).
- `toString`, `equals` e `hashCode` baseados em todos os atributos.

## Os records são imutáveis

Os atributos de um record são `final`: **não há setters** nem forma de mudá-los. Para «modificar» um record, cria-se outro novo:

```java-run
public class Main {
    public static void main(String[] args) {
        Ponto p = new Ponto(3, 7);
        Ponto movido = p.deslocar(2, -1);

        System.out.println(p);
        System.out.println(movido);
        System.out.println(movido.distanciaAteOrigem());
    }
}

record Ponto(int x, int y) {

    Ponto deslocar(int dx, int dy) {
        return new Ponto(x + dx, y + dy);     // um ponto novo
    }

    double distanciaAteOrigem() {
        return Math.sqrt(x * x + y * y);
    }
}
```

Um record pode ter métodos próprios, como você vê. Também pode validar seus dados com um **construtor compacto**, que se escreve sem parênteses nem atribuições:

```java
record Nota(String aluno, double valor) {
    Nota {
        if (valor < 0 || valor > 10) {
            throw new IllegalArgumentException("Nota fora do intervalo");
        }
    }
}
```

## Classe, enum ou record?

| Você precisa de… | Use |
| --- | --- |
| Um conjunto fechado de valores (dias, estados, naipes do baralho) | `enum` |
| Agrupar dados que não mudam (um ponto, uma coordenada, um resultado) | `record` |
| Um objeto com estado que muda e regras próprias (uma conta, um carrinho) | `class` |

> **Atenção:** Não guarde em lugar nenhum o `ordinal()` de um enum para reconstruí-lo depois: se alguém inserir um valor novo no meio da lista, todos os números mudam. Guarde o nome.

> **Moka:** Toda vez que você for escrever `String tipo` ou `int estado` com dois ou três valores possíveis, pense em um `enum`. Os erros de digitação passam a ser erros de compilação.
