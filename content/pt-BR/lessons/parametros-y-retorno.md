Um método que faz sempre exatamente a mesma coisa tem uso limitado. Os métodos de verdade **recebem dados** para trabalhar com eles e **devolvem um resultado**. Pense em uma máquina: algo entra por um lado (os **parâmetros**) e algo sai pelo outro (o **valor de retorno**).

## Parâmetros: dados de entrada

Os **parâmetros** são declarados entre os parênteses do cabeçalho, cada um com seu tipo e seu nome. Dentro do método eles são usados como variáveis normais:

```java-run
public class Main {
    public static void main(String[] args) {
        saudar("Ada");
        saudar("Alan");
    }

    static void saudar(String nome) {
        System.out.println("Olá, " + nome + "!");
    }
}
```

Ao chamar o método é preciso dar um valor para cada parâmetro. Esses valores se chamam **argumentos**. Em `saudar("Ada")`, o argumento `"Ada"` é copiado no parâmetro `nome`.

## Vários parâmetros

São separados por vírgulas. Na chamada, os argumentos são emparelhados com os parâmetros **por posição**, e precisam coincidir em número e em tipo:

```java-run
public class Main {
    public static void main(String[] args) {
        desenharLinha('*', 10);
        desenharLinha('-', 25);

        int largura = 5;
        desenharLinha('#', largura * 2);
    }

    static void desenharLinha(char simbolo, int comprimento) {
        for (int i = 0; i < comprimento; i++) {
            System.out.print(simbolo);
        }
        System.out.println();
    }
}
```

Um argumento pode ser um literal, uma variável ou qualquer expressão: primeiro se calcula seu valor e depois ele é passado.

> **Atenção:** Cada parâmetro leva seu tipo, mesmo que se repita: `(int a, int b)`. Escrever `(int a, b)` não compila.

## Devolver um resultado: return

Um método pode **devolver um valor** a quem o chamou. Para isso:

1. No cabeçalho, em vez de `void`, coloca-se o **tipo** do valor que ele devolve.
2. No corpo, a instrução **`return`** indica o valor devolvido.

```java-run
public class Main {
    public static void main(String[] args) {
        int resultado = somar(4, 6);
        System.out.println(resultado);

        System.out.println(somar(10, 20));
        System.out.println(somar(1, 2) * 10);
    }

    static int somar(int a, int b) {
        return a + b;
    }
}
```

A chamada `somar(4, 6)` **é uma expressão** que vale o que o método devolve (10). Por isso ela pode ser guardada em uma variável, impressa ou usada dentro de um cálculo.

## Imprimir não é devolver

É a confusão mais comum desta unidade. Um método que **imprime** o resultado mostra-o na tela e o perde. Um método que o **devolve** entrega-o a quem chama, que decide o que fazer com ele:

```java-run
public class Main {
    public static void main(String[] args) {
        double preco = 100;
        double total = comImposto(preco);

        System.out.printf("Total: %.2f%n", total);
        System.out.printf("Por duas unidades: %.2f%n", comImposto(preco) * 2);
    }

    static double comImposto(double preco) {
        return preco * 1.21;
    }
}
```

Se `comImposto` se limitasse a imprimir, não seria possível calcular o preço de duas unidades nem formatá-lo. Como regra geral: **os métodos que calculam, devolvem**; imprimir fica para o final.

## return termina o método

`return` faz duas coisas: fixa o valor devolvido e **termina o método na hora**. O que vier depois não é executado. Por isso pode haver vários `return`, desde que qualquer caminho chegue a um deles:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(conceito(8));
        System.out.println(conceito(3));
    }

    static String conceito(int nota) {
        if (nota >= 9) {
            return "Excelente";
        }
        if (nota >= 5) {
            return "Aprovado";
        }
        return "Reprovado";
    }
}
```

Se um método com tipo de retorno puder terminar **sem** passar por um `return`, o compilador dá o erro *missing return statement*.

Em um método `void` é possível usar `return;` (sem valor) para sair antes da hora, embora raramente seja necessário.

## Métodos que devolvem boolean

São muito úteis para dar nome a uma condição. Por convenção se chamam `eh...`, `tem...`, `esta...`, e são usados diretamente em um `if`:

```java-run
public class Main {
    public static void main(String[] args) {
        int ano = 2024;

        if (ehBissexto(ano)) {
            System.out.println(ano + " tem 366 dias");
        } else {
            System.out.println(ano + " tem 365 dias");
        }
    }

    static boolean ehBissexto(int ano) {
        return (ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0;
    }
}
```

A condição já é um `boolean`: ela é devolvida tal qual, sem `if` nem `true`/`false` à mão.

## A assinatura de um método

O nome de um método junto com a lista de tipos dos seus parâmetros formam sua **assinatura**: `somar(int, int)`. Para usar um método você só precisa conhecer seu cabeçalho: o que você lhe dá e o que ele devolve. Como ele consegue isso por dentro é problema dele. Essa ideia, usar algo sem conhecer suas entranhas, se chama **abstração**, e é a base de toda a programação.

> **Moka:** Um método ideal faz **uma única coisa** e seu nome diz qual. Se para descrevê-lo você precisa da palavra «e» («calcula a média **e** a imprime»), provavelmente são dois métodos.
