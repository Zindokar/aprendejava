Em `ArrayList<String>`, esse `<String>` é um **parâmetro de tipo**: a mesma classe `ArrayList` serve para guardar textos, números ou alunos, e em cada caso o compilador sabe o que há dentro. As classes e métodos que funcionam assim se chamam **genéricos**, e você também pode escrevê-los.

## Antes dos genéricos

Antes do Java 5 as listas guardavam `Object`, qualquer coisa. Ao tirar um elemento era preciso fazer um cast, e nada impedia colocar um tipo errado:

```java
ArrayList lista = new ArrayList();      // sem tipo (não faça isso)
lista.add("olá");
lista.add(42);                          // ninguém reclama
String s = (String) lista.get(1);       // ClassCastException ao executar
```

Com genéricos, o erro aparece **ao compilar**, e os casts desaparecem:

```java
ArrayList<String> lista = new ArrayList<>();
lista.add("olá");
lista.add(42);                          // não compila
String s = lista.get(0);                // sem cast
```

Essa é a vantagem dos genéricos: **segurança de tipos** verificada pelo compilador.

## Escrever uma classe genérica

Uma classe genérica declara um ou mais parâmetros de tipo entre `< >` depois do seu nome. Dentro dela, esse nome é usado como se fosse um tipo qualquer:

```java-run
public class Main {
    public static void main(String[] args) {
        Caixa<String> c1 = new Caixa<>("um presente");
        Caixa<Integer> c2 = new Caixa<>(42);

        String s = c1.abrir();            // sem cast
        int n = c2.abrir() + 1;

        System.out.println(s);
        System.out.println(n);
    }
}

class Caixa<T> {
    private T conteudo;

    public Caixa(T conteudo) {
        this.conteudo = conteudo;
    }

    public T abrir() {
        return conteudo;
    }
}
```

`T` é uma lacuna que é preenchida ao usar a classe: em `Caixa<String>`, `T` é `String`; em `Caixa<Integer>`, é `Integer`. Uma única classe serve para qualquer tipo, e cada uso é seguro.

Por convenção, os parâmetros de tipo são **uma letra maiúscula**:

| Letra | Uso habitual |
| --- | --- |
| `T` | Tipo (*type*) |
| `E` | Elemento de uma coleção |
| `K`, `V` | Chave e valor (*key*, *value*) de um mapa |
| `R` | Resultado (*return*) |

## Vários parâmetros de tipo

```java-run
public class Main {
    public static void main(String[] args) {
        Par<String, Integer> idade = new Par<>("Ada", 36);
        Par<String, Double> nota = new Par<>("Alan", 9.5);

        System.out.println(idade);
        System.out.println(nota.getPrimeiro() + " tirou " + nota.getSegundo());
    }
}

class Par<A, B> {
    private final A primeiro;
    private final B segundo;

    public Par(A primeiro, B segundo) {
        this.primeiro = primeiro;
        this.segundo = segundo;
    }

    public A getPrimeiro() {
        return primeiro;
    }

    public B getSegundo() {
        return segundo;
    }

    @Override
    public String toString() {
        return "(" + primeiro + ", " + segundo + ")";
    }
}
```

`Map<K, V>`, que você vai ver em breve, é exatamente isso: uma coleção de pares chave-valor.

## Métodos genéricos

Um método também pode ser genérico, mesmo que sua classe não seja. O parâmetro de tipo é declarado **antes do tipo de retorno**:

```java-run
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        String[] nomes = { "Ada", "Alan", "Grace" };
        Integer[] numeros = { 4, 8, 15 };

        System.out.println(ultimo(nomes));
        System.out.println(ultimo(numeros));

        List<String> lista = paraLista(nomes);
        System.out.println(lista);
    }

    static <T> T ultimo(T[] dados) {
        return dados[dados.length - 1];
    }

    static <T> List<T> paraLista(T[] dados) {
        List<T> resultado = new ArrayList<>();
        for (T d : dados) {
            resultado.add(d);
        }
        return resultado;
    }
}
```

Não é preciso dizer o que é `T` ao chamar: o compilador deduz a partir dos argumentos.

## Tipos limitados

Às vezes o método precisa que `T` saiba fazer algo. Por exemplo, para encontrar o maior é preciso poder **comparar**. Com `extends` limita-se que tipos são aceitos:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(maior(3, 9));
        System.out.println(maior("pera", "maçã"));
        System.out.println(maior(2.5, -1.0));
    }

    static <T extends Comparable<T>> T maior(T a, T b) {
        return a.compareTo(b) >= 0 ? a : b;
    }
}
```

`<T extends Comparable<T>>` significa: «`T` pode ser qualquer tipo que saiba se comparar com outro `T`». `Integer`, `String` e `Double` cumprem isso. Na lição de ordenação você vai ver como fazer suas próprias classes cumprirem também.

Nos genéricos, `extends` serve tanto para classes quanto para interfaces.

## O curinga ?

Uma `List<Integer>` **não é** uma `List<Number>`, mesmo que `Integer` herde de `Number`. Se um método deve aceitar listas de vários tipos relacionados, usa-se o curinga **`?`**:

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> inteiros = List.of(1, 2, 3);
        List<Double> decimais = List.of(1.5, 2.5);

        System.out.println(somar(inteiros));
        System.out.println(somar(decimais));
    }

    static double somar(List<? extends Number> numeros) {
        double total = 0;
        for (Number n : numeros) {
            total += n.doubleValue();
        }
        return total;
    }
}
```

`List<? extends Number>` aceita uma lista de `Number` ou de qualquer subclasse. `List.of(...)` cria uma lista pequena e **imutável**, muito prática para exemplos.

> **Atenção:** Não use coleções «cruas», sem `< >` (`ArrayList lista = new ArrayList();`). Elas compilam por compatibilidade com código antigo, mas você perde toda a verificação de tipos e o compilador vai avisar com um *warning*.

> **Moka:** Os genéricos permitem escrever o código uma vez e deixar o compilador vigiar cada uso. Uma `Caixa<T>` serve para tudo, e uma `Caixa<String>` nunca vai conter outra coisa.
