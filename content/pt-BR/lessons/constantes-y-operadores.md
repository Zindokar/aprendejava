Você já sabe guardar dados. Agora é hora de **fazer coisas com eles**: calcular, comparar e combinar condições. As ferramentas para isso são os operadores.

## Constantes: variáveis que não variam

Há valores que não devem mudar durante a execução: a taxa de imposto, os minutos de uma hora, o número máximo de tentativas. Eles são declarados com a palavra **`final`** e, por convenção, em maiúsculas:

```java-run
public class Main {
    public static void main(String[] args) {
        final int MINUTOS_POR_HORA = 60;
        final double IMPOSTO = 0.21;

        System.out.println(MINUTOS_POR_HORA);
        System.out.println(IMPOSTO);

        // Tire as barras da linha seguinte e execute:
        // IMPOSTO = 0.10;
    }
}
```

Se você tentar modificar uma constante, o programa **não compila**. As constantes dão nome aos «números mágicos» (o que era aquele `60` mesmo?) e evitam que alguém os mude por engano.

## Operadores aritméticos

| Operador | Operação | Exemplo | Resultado |
| --- | --- | --- | --- |
| `+` | Soma | `7 + 2` | `9` |
| `-` | Subtração | `7 - 2` | `5` |
| `*` | Multiplicação | `7 * 2` | `14` |
| `/` | Divisão | `7 / 2` | `3` ⚠️ |
| `%` | Resto (módulo) | `7 % 2` | `1` |

Uma **expressão** é qualquer combinação de valores, variáveis e operadores que produz um resultado: `7 + 2`, `preco * quantidade`, `idade >= 18`.

## A divisão inteira

O resultado da tabela que mais surpreende é `7 / 2`. Quando **os dois operandos são inteiros**, o Java faz uma **divisão inteira** e descarta os decimais (não arredonda: trunca). Basta que um dos dois seja decimal para obter uma divisão real:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(7 / 2);
        System.out.println(7.0 / 2);
        System.out.println(7 % 2);
    }
}
```

O operador **`%`** devolve o **resto** da divisão inteira. Juntos, `/` e `%` resolvem uma quantidade enorme de problemas: saber se um número é par (`n % 2 == 0`), separar os algarismos de um número ou converter unidades:

```java-run
public class Main {
    public static void main(String[] args) {
        final int MINUTOS_POR_HORA = 60;
        int duracao = 135;

        int horas = duracao / MINUTOS_POR_HORA;
        int minutos = duracao % MINUTOS_POR_HORA;

        System.out.println(horas + " h " + minutos + " min");
    }
}
```

> **Atenção:** Dividir um inteiro por zero (`5 / 0`) não é um erro de compilação: o programa começa a rodar e para com uma **exceção** `ArithmeticException`. É o seu primeiro erro *em tempo de execução*.

## Atribuição composta, incremento e decremento

Modificar uma variável a partir do próprio valor é tão frequente que tem atalhos:

| Atalho | Equivale a |
| --- | --- |
| `x += 5` | `x = x + 5` |
| `x -= 5` | `x = x - 5` |
| `x *= 2` | `x = x * 2` |
| `x /= 2` | `x = x / 2` |
| `x %= 3` | `x = x % 3` |
| `x++` | `x = x + 1` |
| `x--` | `x = x - 1` |

```java-run
public class Main {
    public static void main(String[] args) {
        int pontos = 10;
        pontos += 5;
        pontos *= 2;
        pontos--;
        System.out.println(pontos);
    }
}
```

`++` e `--` podem vir antes (`++x`) ou depois (`x++`) da variável. Se a instrução só faz isso, tanto faz. Dentro de uma expressão maior **não** é a mesma coisa: `++x` incrementa e depois usa o valor; `x++` usa o valor e depois incrementa. Para evitar confusão, use-os em uma instrução separada.

## Operadores relacionais

Comparam dois valores e devolvem um **`boolean`**:

| Operador | Significado |
| --- | --- |
| `==` | Igual a |
| `!=` | Diferente de |
| `>` `<` | Maior que, menor que |
| `>=` `<=` | Maior ou igual, menor ou igual |

```java-run
public class Main {
    public static void main(String[] args) {
        int idade = 17;
        boolean ehMaiorDeIdade = idade >= 18;
        System.out.println(ehMaiorDeIdade);
        System.out.println(idade % 2 == 0);
    }
}
```

> **Atenção:** `=` atribui e `==` compara. Confundir os dois é um clássico. E lembre-se: `==` serve para tipos primitivos; para comparar o conteúdo de duas `String` usa-se outro mecanismo (`equals`), que você verá mais adiante.

## Operadores lógicos

Combinam valores `boolean` para formar condições mais complexas:

| Operador | Nome | É `true` quando... |
| --- | --- | --- |
| `a && b` | E (AND) | **os dois** são `true` |
| `a \|\| b` | OU (OR) | **pelo menos um** é `true` |
| `!a` | NÃO (NOT) | `a` é `false` |

```java-run
public class Main {
    public static void main(String[] args) {
        int idade = 20;
        boolean temIngresso = false;
        boolean ehVip = true;

        boolean podeEntrar = (idade >= 18 && temIngresso) || ehVip;
        System.out.println(podeEntrar);
        System.out.println(!podeEntrar);
    }
}
```

`&&` e `||` avaliam em **curto-circuito**: se com o primeiro operando o resultado já é conhecido, o segundo nem é olhado. Em `false && qualquerCoisa` o resultado é sempre `false`.

## Precedência: quem vem primeiro

Quando uma expressão mistura operadores, o Java segue uma ordem de **precedência**. Da maior para a menor:

1. Parênteses `( )`
2. Unários: `++` `--` `!` `-` (sinal)
3. Multiplicativos: `*` `/` `%`
4. Aditivos: `+` `-`
5. Relacionais: `<` `<=` `>` `>=`
6. Igualdade: `==` `!=`
7. E lógico: `&&`
8. OU lógico: `||`
9. Atribuição: `=` `+=` `-=` ...

Com a mesma precedência, avalia-se da esquerda para a direita.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(2 + 3 * 4);
        System.out.println((2 + 3) * 4);
        System.out.println(10 - 4 - 3);
    }
}
```

> **Moka:** Não é preciso decorar a tabela. Na dúvida, coloque **parênteses**: não custam nada e deixam clara a sua intenção.
