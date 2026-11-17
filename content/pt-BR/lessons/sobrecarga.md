Como se chama o método que imprime na tela? `println`. E o que imprime um inteiro? Também `println`. E um `double`, um `boolean`, um `char`? `println`, sempre `println`. Na verdade são métodos diferentes que compartilham o nome. Essa técnica se chama **sobrecarga** (*overloading*) e você também pode usá-la.

## Mesmo nome, parâmetros diferentes

Uma classe pode ter **vários métodos com o mesmo nome** desde que eles se diferenciem na **lista de parâmetros**: no número de parâmetros, nos seus tipos ou na ordem dos tipos.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(somar(2, 3));
        System.out.println(somar(2, 3, 4));
        System.out.println(somar(2.5, 3.1));
    }

    static int somar(int a, int b) {
        return a + b;
    }

    static int somar(int a, int b, int c) {
        return a + b + c;
    }

    static double somar(double a, double b) {
        return a + b;
    }
}
```

Ao compilar, Java olha os **argumentos de cada chamada** e escolhe a versão cujos parâmetros se encaixam: dois `int`, três `int` ou dois `double`.

## O que distingue um método

Lembre-se de que a **assinatura** de um método é seu nome mais os tipos dos seus parâmetros. Dois métodos podem conviver se tiverem assinaturas diferentes:

| Diferem em... | Vale como sobrecarga? | Exemplo |
| --- | --- | --- |
| Número de parâmetros | Sim | `area(int)` e `area(int, int)` |
| Tipo dos parâmetros | Sim | `mostrar(int)` e `mostrar(String)` |
| Ordem dos tipos | Sim | `repetir(String, int)` e `repetir(int, String)` |
| Só o **nome** dos parâmetros | **Não** | `area(int base)` e `area(int lado)` |
| Só o **tipo de retorno** | **Não** | `int ler()` e `double ler()` |

Os dois últimos casos não compilam: ao ver uma chamada como `area(5)` ou `ler()`, o compilador não teria como saber a qual você se refere.

## Para que serve

A sobrecarga permite dar **um único nome a uma mesma ideia**, mesmo que os dados mudem. Quem usa o método não precisa lembrar de `areaQuadrado`, `areaRetangulo`...:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Quadrado: " + area(4));
        System.out.println("Retângulo: " + area(4, 6));
    }

    static int area(int lado) {
        return lado * lado;
    }

    static int area(int base, int altura) {
        return base * altura;
    }
}
```

## Reutilizar uma versão a partir de outra

É muito comum que uma versão do método **chame outra** mais geral passando um valor padrão. Assim o código de verdade fica escrito uma única vez:

```java-run
public class Main {
    public static void main(String[] args) {
        desenharLinha();
        desenharLinha(10);
        desenharLinha(10, '*');
    }

    static void desenharLinha() {
        desenharLinha(20);              // por padrão, 20 hífens
    }

    static void desenharLinha(int comprimento) {
        desenharLinha(comprimento, '-'); // por padrão, hífens
    }

    static void desenharLinha(int comprimento, char simbolo) {
        for (int i = 0; i < comprimento; i++) {
            System.out.print(simbolo);
        }
        System.out.println();
    }
}
```

Java não tem parâmetros com valor padrão; esta é a forma habitual de conseguir o mesmo efeito.

## Sobrecarga e conversões

Se nenhuma versão se encaixa exatamente nos argumentos, Java tenta as **conversões implícitas** (de `int` para `long`, de `int` para `double`...) e escolhe a versão mais próxima:

```java-run
public class Main {
    public static void main(String[] args) {
        mostrar(5);
        mostrar(5.0);
        mostrar('A');
    }

    static void mostrar(int n) {
        System.out.println("Versão int: " + n);
    }

    static void mostrar(double n) {
        System.out.println("Versão double: " + n);
    }
}
```

Não há versão para `char`, mas um `char` se converte sozinho em `int`, então a terceira chamada usa a versão `int` (e mostra o código 65).

> **Atenção:** Sobrecarregue apenas os métodos que fazem **a mesma coisa** com dados diferentes. Se dois métodos fazem coisas diferentes, merecem nomes diferentes, mesmo que Java deixe você chamá-los igual.

> **Moka:** Da próxima vez que você escrever `System.out.println(...)` com qualquer coisa dentro, lembre-se: não é um método mágico que aceita tudo, são dez versões sobrecarregadas esperando sua vez.
