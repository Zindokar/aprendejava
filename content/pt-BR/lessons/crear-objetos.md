Os objetos não aparecem sozinhos: é preciso **criá-los**. Você já fez isso muitas vezes sem se deter nisso, em cada `new Scanner(System.in)`. Nesta lição você vai ver o que acontece exatamente nessa linha.

## O operador new

Um objeto é criado com o operador **`new`** seguido do nome da classe e de parênteses:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder texto = new StringBuilder("Olá");

        texto.append(", Java");
        System.out.println(texto);
    }
}
```

Na linha `StringBuilder texto = new StringBuilder("Olá");` acontecem **três coisas diferentes**:

| Parte | O que faz |
| --- | --- |
| `StringBuilder texto` | **Declara** uma variável capaz de se referir a um `StringBuilder` |
| `new StringBuilder("Olá")` | **Cria** um objeto novo na memória e o inicializa |
| `=` | Guarda na variável a **referência** ao objeto recém-criado |

Criar um objeto também se chama **instanciar** a classe.

## Construtores

O que vem depois de `new` é uma chamada a um **construtor**: um método especial que tem o mesmo nome da classe e cuja missão é deixar o objeto recém-criado em um estado inicial válido. Os argumentos do construtor são os dados com que o objeto nasce.

Uma classe pode oferecer **vários construtores** (eles são sobrecarregados), para criar objetos de formas diferentes:

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder vazio = new StringBuilder();          // sem argumentos
        StringBuilder comTexto = new StringBuilder("abc");  // com um texto inicial

        System.out.println(vazio.length());
        System.out.println(comTexto.length());
    }
}
```

Outro exemplo: a classe `Random` gera números ao acaso. Seu construtor sem argumentos produz uma sequência diferente a cada vez; o que recebe um número (a *semente*) produz sempre a mesma sequência, o que é muito útil para fazer testes:

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random dado = new Random(7);

        System.out.println(dado.nextInt(6) + 1);
        System.out.println(dado.nextInt(6) + 1);
        System.out.println(dado.nextInt(6) + 1);
    }
}
```

Execute várias vezes: saem sempre os mesmos três números. Tire o `7` do construtor e eles voltarão a ser aleatórios de verdade.

## Cada objeto, seu próprio estado

Com uma mesma classe é possível criar quantos objetos forem necessários, e cada um é **independente**: tem sua própria cópia dos atributos.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder a = new StringBuilder("um");
        StringBuilder b = new StringBuilder("dois");

        a.append("!!!");

        System.out.println(a);
        System.out.println(b);
    }
}
```

Modificar `a` não afeta `b`: são dois objetos diferentes.

## Variáveis que guardam referências

Uma variável de tipo objeto **não contém o objeto**: contém uma **referência**, a informação necessária para encontrá-lo na memória. Imagine que o objeto é um balão e a variável é o barbante que o segura.

```text
   variável                objeto na memória
  ┌────────┐             ┌──────────────────┐
  │  texto ├────────────▶│  StringBuilder   │
  └────────┘             │  "Olá, Java"     │
                         └──────────────────┘
```

Isso explica por que se pode **declarar** uma variável sem criar nenhum objeto: tem-se o barbante, mas ainda não há balão.

```java
StringBuilder texto;                 // só a variável: ainda não há objeto
texto = new StringBuilder("Olá");    // agora sim
```

## Objetos sem new

Há três situações em que você consegue um objeto sem escrever `new`:

- Os **literais de texto**: `"Olá"` já é um objeto `String`. É um atalho da linguagem por serem usadíssimos.
- Os métodos que **devolvem** um objeto: `texto.toUpperCase()` devolve uma `String` nova.
- Os **métodos de fábrica**: algumas classes não oferecem construtores públicos, mas métodos estáticos que criam o objeto, como `LocalDate.of(2025, 1, 15)` ou `LocalDate.now()`, que você vai ver na lição de datas.

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate data = LocalDate.of(2025, 12, 25);
        System.out.println(data);
        System.out.println(data.getDayOfWeek());
    }
}
```

## Os tipos primitivos não são criados

Os tipos primitivos **não são objetos**: não são instanciados, não têm construtor e a variável guarda o valor diretamente.

```java
int idade = 18;                               // primitivo: não há new
StringBuilder sb = new StringBuilder("18");   // objeto: é criado
```

> **Atenção:** Declarar não é criar. `Scanner teclado;` só reserva a variável; se você a usar antes de atribuir um objeto a ela, o programa não compila («variable might not have been initialized»).

> **Moka:** Cada `new` fabrica um objeto novo e diferente, mesmo que você passe os mesmos dados. Dois `new StringBuilder("olá")` são dois balões diferentes com o mesmo desenho.
