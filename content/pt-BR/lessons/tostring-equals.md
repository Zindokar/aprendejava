Suas classes já guardam dados e os protegem. Agora é hora de elas se comportarem bem quando são **impressas** e quando são **comparadas**. Para isso há três métodos que toda classe Java tem, mesmo que você não os escreva, e que convém redefinir: `toString`, `equals` e `hashCode`.

## O que acontece ao imprimir um objeto

```java-run
public class Main {
    public static void main(String[] args) {
        Ponto p = new Ponto(3, 7);
        System.out.println(p);
    }
}

class Ponto {
    private int x;
    private int y;

    public Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
```

Sai algo como `Ponto@1b6d3586`: o nome da classe e um número. É o que faz o método **`toString()`** que todas as classes recebem de fábrica, e ele não serve para muita coisa.

## Redefinir toString

`System.out.println(objeto)` e a concatenação com `+` chamam automaticamente `toString()`. Se você escrever o seu, ele será usado:

```java-run
public class Main {
    public static void main(String[] args) {
        Ponto p = new Ponto(3, 7);

        System.out.println(p);                  // chama p.toString()
        System.out.println("Estou em " + p);    // também
    }
}

class Ponto {
    private int x;
    private int y;

    public Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}
```

O cabeçalho precisa ser exatamente `public String toString()`. Repare que `toString` **devolve** o texto, não o imprime: assim quem o recebe decide o que fazer com ele.

**`@Override`** é uma anotação que diz ao compilador «este método substitui um herdado». Não é obrigatória, mas coloque-a sempre: se você errar o nome (`tostring`, `ToString`), o compilador avisa em vez de criar em silêncio um método novo que ninguém chama.

## O problema de comparar com ==

```java-run
public class Main {
    public static void main(String[] args) {
        Ponto a = new Ponto(3, 7);
        Ponto b = new Ponto(3, 7);
        Ponto c = a;

        System.out.println(a == b);        // false
        System.out.println(a == c);        // true
        System.out.println(a.equals(b));   // false, por enquanto
    }
}

class Ponto {
    private int x;
    private int y;

    public Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
```

`==` compara **referências**: se as duas variáveis apontam para o mesmo objeto. `a` e `b` são dois objetos diferentes com o mesmo conteúdo, então dá `false`. É o mesmo que acontecia com as `String`.

O método **`equals`** existe para comparar por **conteúdo**, mas o que vem de fábrica faz o mesmo que `==`. Cada classe precisa dizer o que significa «ser iguais».

## Redefinir equals

```java-run
public class Main {
    public static void main(String[] args) {
        Ponto a = new Ponto(3, 7);
        Ponto b = new Ponto(3, 7);
        Ponto c = new Ponto(1, 1);

        System.out.println(a.equals(b));         // true
        System.out.println(a.equals(c));         // false
        System.out.println(a.equals("olá"));     // false
        System.out.println(a.equals(null));      // false
    }
}

class Ponto {
    private int x;
    private int y;

    public Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object outro) {
        if (this == outro) {
            return true;                        // é o mesmo objeto
        }
        if (outro == null || getClass() != outro.getClass()) {
            return false;                       // não há nada, ou não é um Ponto
        }
        Ponto p = (Ponto) outro;                // agora pode ser tratado como Ponto
        return x == p.x && y == p.y;            // comparar o conteúdo
    }
}
```

O esquema tem sempre os mesmos passos:

1. **É o mesmo objeto?** Então é igual, sem olhar mais nada.
2. **É `null` ou de outra classe?** Então não pode ser igual.
3. **Converter** o parâmetro para o nosso tipo com um *cast*: `(Ponto) outro`.
4. **Comparar os atributos** que definem a igualdade.

O parâmetro é do tipo **`Object`**, não `Ponto`. `Object` é a classe da qual todas as outras derivam; você vai vê-la em detalhe na unidade de herança. Por enquanto, guarde que `equals` deve aceitar qualquer objeto.

Para os atributos que são objetos (uma `String`, uma data) usa-se por sua vez `equals`, não `==`:

```java
return nome.equals(p.nome) && idade == p.idade;
```

Se um atributo puder ser `null`, `Objects.equals(nome, p.nome)` compara sem risco de `NullPointerException`.

## Que atributos contam

Quem decide a igualdade é você, conforme o que a classe representa. Dois `Ponto` são iguais se suas coordenadas coincidem. Duas `Pessoa` são a mesma se têm o mesmo CPF, mesmo que uma ficha tenha o endereço antigo:

```java
@Override
public boolean equals(Object outro) {
    if (this == outro) return true;
    if (outro == null || getClass() != outro.getClass()) return false;
    Pessoa p = (Pessoa) outro;
    return cpf.equals(p.cpf);        // só o CPF identifica a pessoa
}
```

## hashCode

**`hashCode()`** devolve um número inteiro que resume o objeto. Coleções como `HashSet` e `HashMap` (você vai vê-las mais adiante) o usam para encontrar objetos rapidamente. Há um contrato que você deve respeitar:

**Se dois objetos são iguais segundo `equals`, eles devem ter o mesmo `hashCode`.**

Por isso a regra prática é: **se você redefinir `equals`, redefina também `hashCode`**, usando os mesmos atributos. A classe `Objects` faz isso em uma linha:

```java-run
import java.util.Objects;

public class Main {
    public static void main(String[] args) {
        Ponto a = new Ponto(3, 7);
        Ponto b = new Ponto(3, 7);

        System.out.println(a.equals(b));
        System.out.println(a.hashCode() == b.hashCode());
    }
}

class Ponto {
    private int x;
    private int y;

    public Ponto(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object outro) {
        if (this == outro) return true;
        if (outro == null || getClass() != outro.getClass()) return false;
        Ponto p = (Ponto) outro;
        return x == p.x && y == p.y;
    }

    @Override
    public int hashCode() {
        return Objects.hash(x, y);
    }
}
```

O contrário não é obrigatório: dois objetos diferentes podem coincidir no `hashCode`.

## Resumo

| Método | Para quê | Se você não o redefinir |
| --- | --- | --- |
| `String toString()` | Texto que representa o objeto | `Classe@1b6d3586` |
| `boolean equals(Object o)` | Comparar por conteúdo | Compara referências, como `==` |
| `int hashCode()` | Número-resumo para coleções | Um número diferente por objeto |

Os ambientes de desenvolvimento geram os três automaticamente, mas você precisa saber lê-los e decidir quais atributos entram.

> **Atenção:** Se você escrever `public boolean equals(Ponto outro)`, com `Ponto` em vez de `Object`, não está redefinindo `equals`: está criando outro método diferente, e as coleções continuarão usando o original. Com `@Override` na frente, o compilador impede isso.

> **Moka:** Um bom `toString` poupa horas de depuração: em vez de imprimir atributo por atributo, você imprime o objeto e o vê inteiro.
