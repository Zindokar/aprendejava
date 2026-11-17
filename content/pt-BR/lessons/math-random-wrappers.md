A biblioteca de Java traz prontas muitíssimas tarefas comuns. Nesta lição você vai conhecer três ferramentas que vai usar todos os dias: a classe `Math` para os cálculos, `Random` para o acaso e as classes empacotadoras (*wrappers*), que transformam os tipos primitivos em objetos.

## A classe Math

`Math` reúne as operações matemáticas. Todos os seus métodos são **estáticos**: nenhum objeto é criado, eles são chamados diretamente sobre a classe.

| Método | O que calcula | Exemplo | Resultado |
| --- | --- | --- | --- |
| `Math.abs(x)` | Valor absoluto | `Math.abs(-7)` | `7` |
| `Math.max(a, b)` / `Math.min(a, b)` | Maior / menor | `Math.max(3, 9)` | `9` |
| `Math.pow(base, exp)` | Potência | `Math.pow(2, 10)` | `1024.0` |
| `Math.sqrt(x)` | Raiz quadrada | `Math.sqrt(144)` | `12.0` |
| `Math.round(x)` | Arredondamento para o inteiro mais próximo | `Math.round(2.5)` | `3` |
| `Math.floor(x)` | Arredondamento para baixo | `Math.floor(2.9)` | `2.0` |
| `Math.ceil(x)` | Arredondamento para cima | `Math.ceil(2.1)` | `3.0` |
| `Math.PI` | A constante π | | `3.14159...` |

```java-run
public class Main {
    public static void main(String[] args) {
        double raio = 5;
        double area = Math.PI * Math.pow(raio, 2);

        System.out.println(area);
        System.out.println(Math.round(area));
        System.out.printf("%.2f%n", area);

        System.out.println(Math.sqrt(144));
        System.out.println(Math.abs(3 - 10));
    }
}
```

Repare nos tipos: `pow` e `sqrt` devolvem sempre `double`, e `round` devolve um `long`. Se você quer um `int`, é preciso um casting: `int n = (int) Math.round(7.6);`.

## Arredondar não é truncar

Há quatro formas de passar de decimal para inteiro, e elas não dão o mesmo resultado:

```java-run
public class Main {
    public static void main(String[] args) {
        double x = 7.6;

        System.out.println((int) x);        // trunca
        System.out.println(Math.round(x));  // para o mais próximo
        System.out.println(Math.floor(x));  // para baixo
        System.out.println(Math.ceil(x));   // para cima
    }
}
```

Troque `x` por `-7.6` e observe como os resultados mudam: truncar e arredondar para baixo deixam de coincidir.

## Números aleatórios: Random

Para simular um dado, embaralhar ou escolher ao acaso, usa-se a classe `Random`, do pacote `java.util`. Cria-se um objeto e vão se pedindo números a ele:

| Método | Devolve |
| --- | --- |
| `nextInt(n)` | Um inteiro entre `0` e `n - 1` |
| `nextInt(a, b)` | Um inteiro entre `a` e `b - 1` |
| `nextDouble()` | Um decimal entre `0.0` e `1.0` (sem chegar a 1) |
| `nextBoolean()` | `true` ou `false` |

```java-run
import java.util.Random;

public class Main {
    public static void main(String[] args) {
        Random acaso = new Random();

        int dado = acaso.nextInt(6) + 1;        // de 1 a 6
        int nota = acaso.nextInt(0, 11);        // de 0 a 10
        boolean cara = acaso.nextBoolean();

        System.out.println("Dado: " + dado);
        System.out.println("Nota: " + nota);
        System.out.println(cara ? "Cara" : "Coroa");
    }
}
```

Execute várias vezes: a cada vez sai algo diferente. O limite superior **nunca é incluído**: para um dado pede-se `nextInt(6)`, que dá de 0 a 5, e soma-se 1.

> **Atenção:** A fórmula geral para um inteiro entre `min` e `max`, ambos incluídos, é `acaso.nextInt(max - min + 1) + min`. Esquecer o `+ 1` é um erro por um clássico: o máximo nunca sairia.

Você também vai ver código que usa `Math.random()`, que devolve um `double` entre 0 e 1. Funciona, mas `Random` é mais prática e mais clara.

## Classes empacotadoras

Os tipos primitivos não são objetos: não têm métodos e há lugares onde não podem ser usados (por exemplo, nas coleções que você vai ver mais adiante). Para isso, cada primitivo tem uma **classe empacotadora** (*wrapper*) que guarda seu valor dentro de um objeto:

| Primitivo | Empacotadora |
| --- | --- |
| `int` | `Integer` |
| `long` | `Long` |
| `double` | `Double` |
| `char` | `Character` |
| `boolean` | `Boolean` |

Têm o mesmo nome, mas com maiúscula, exceto `Integer` e `Character`.

## Autoboxing

Java converte entre o primitivo e sua empacotadora **automaticamente**. Colocar um `int` em um `Integer` se chama *autoboxing*; tirá-lo, *unboxing*:

```java-run
public class Main {
    public static void main(String[] args) {
        Integer empacotado = 42;    // autoboxing: int → Integer
        int normal = empacotado;    // unboxing: Integer → int

        System.out.println(empacotado + normal);
    }
}
```

Uma diferença importante: um `Integer` é um objeto, então **pode valer `null`**, e fazer unboxing de um `null` provoca uma `NullPointerException`. E, como com qualquer objeto, dois `Integer` se comparam com `equals`, não com `==`.

## O mais útil: seus métodos estáticos

No dia a dia, as classes empacotadoras são usadas sobretudo pelos seus métodos estáticos e suas constantes:

```java-run
public class Main {
    public static void main(String[] args) {
        // Conversões entre texto e número
        int n = Integer.parseInt("2025");
        double d = Double.parseDouble("3.5");
        String texto = Integer.toString(255);

        System.out.println(n + 1);
        System.out.println(d * 2);
        System.out.println(texto.length());

        // Limites de cada tipo
        System.out.println(Integer.MAX_VALUE);
        System.out.println(Integer.MIN_VALUE);

        // Outras bases
        System.out.println(Integer.toBinaryString(10));
        System.out.println(Integer.parseInt("ff", 16));
    }
}
```

`Character` tem ainda métodos para classificar caracteres, muito práticos ao processar texto:

```java-run
public class Main {
    public static void main(String[] args) {
        String senha = "Java21!";
        int letras = 0;
        int digitos = 0;

        for (int i = 0; i < senha.length(); i++) {
            char c = senha.charAt(i);
            if (Character.isLetter(c)) {
                letras++;
            } else if (Character.isDigit(c)) {
                digitos++;
            }
        }

        System.out.println("Letras: " + letras + ", dígitos: " + digitos);
        System.out.println(Character.toUpperCase('a'));
        System.out.println(Character.isUpperCase('J'));
    }
}
```

> **Moka:** Antes de programar um cálculo «de sempre» (uma potência, um máximo, um arredondamento), pergunte-se se ele já existe em `Math`. Quase sempre existe, está testado e é mais rápido que o seu.
