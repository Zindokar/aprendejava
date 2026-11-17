Ao dividir o programa em métodos surge uma pergunta nova: uma variável declarada em um método pode ser usada a partir de outro? A resposta curta é **não**, e entender por quê vai lhe poupar muitos erros de compilação.

## Variáveis locais

Uma variável declarada dentro de um método é uma **variável local**: ela só existe dentro desse método. De fora, não é vista nem pode ser tocada.

```java-run
public class Main {
    public static void main(String[] args) {
        int pontos = 100;
        mostrar();
    }

    static void mostrar() {
        System.out.println(pontos);
    }
}
```

O compilador reclama: em `mostrar` não existe nenhuma variável `pontos`. Ela é de `main`. A forma correta de um método usar um dado de outro é **passá-lo como argumento**:

```java-run
public class Main {
    public static void main(String[] args) {
        int pontos = 100;
        mostrar(pontos);
    }

    static void mostrar(int pontos) {
        System.out.println(pontos);
    }
}
```

Os **parâmetros** também são variáveis locais do método: são criados ao chamá-lo, com o valor do argumento.

## Escopo: onde uma variável é visível

O **escopo** de uma variável é a região do código em que ela pode ser usada. A regra é sempre a mesma: uma variável é visível **desde a linha em que é declarada até a chave que fecha o bloco** onde foi declarada.

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 1;                      // visível em todo o main, a partir daqui

        if (a > 0) {
            int b = 2;                  // visível só dentro do if
            System.out.println(a + b);
        }

        for (int i = 0; i < 2; i++) {   // i: visível só dentro do for
            int dobro = i * 2;          // é criada de novo a cada volta
            System.out.println(dobro);
        }

        System.out.println(a);
        // System.out.println(b);       // erro: b já não existe
        // System.out.println(i);       // erro: i já não existe
    }
}
```

Tire as barras das duas últimas linhas para ver os erros.

## O mesmo nome em métodos diferentes

Como cada método tem suas próprias variáveis, dois métodos podem usar o **mesmo nome** sem se atrapalhar. São variáveis diferentes que por acaso têm o mesmo nome:

```java-run
public class Main {
    public static void main(String[] args) {
        int total = 5;
        calcular();
        System.out.println("Em main: " + total);
    }

    static void calcular() {
        int total = 999;
        System.out.println("Em calcular: " + total);
    }
}
```

O `total` de `main` continua valendo 5. Isso é uma grande vantagem: você pode escrever um método sem se preocupar com os nomes que os outros usaram.

O que não é possível é declarar duas variáveis com o mesmo nome **no mesmo escopo** (nem em um bloco interno desse escopo):

```java
int x = 1;
if (x > 0) {
    int x = 2;   // erro: x já está declarada neste método
}
```

## Tempo de vida de uma variável

O escopo fala de *onde* ela é visível; o **tempo de vida** de uma variável, de *quanto tempo* ela existe na memória. Uma variável local **nasce** quando a execução chega à sua declaração e **morre** quando seu bloco termina. A cada chamada de um método, suas variáveis são criadas de novo: elas não lembram nada da chamada anterior.

```java-run
public class Main {
    public static void main(String[] args) {
        contar();
        contar();
        contar();
    }

    static void contar() {
        int chamadas = 0;
        chamadas++;
        System.out.println("Chamadas: " + chamadas);
    }
}
```

Imprime `1` as três vezes: `chamadas` é criada com zero a cada chamada e destruída ao terminar.

## Constantes e variáveis de classe

Se um dado precisa ser visível para **todos** os métodos, ele pode ser declarado **fora deles**, diretamente dentro da classe, com a palavra `static`. Para as **constantes** isso é o comum e o recomendável:

```java-run
public class Main {
    static final double IMPOSTO = 0.21;
    static final int MAX_TENTATIVAS = 3;

    public static void main(String[] args) {
        System.out.println("Tentativas permitidas: " + MAX_TENTATIVAS);
        System.out.println(comImposto(100));
    }

    static double comImposto(double preco) {
        return preco * (1 + IMPOSTO);
    }
}
```

Também é possível declarar variáveis de classe que **não** sejam constantes (sem `final`), às vezes chamadas de *variáveis globais*. Funcionam, mas são um mau hábito:

> **Atenção:** Uma variável que qualquer método pode modificar é uma variável que **você não sabe quem modificou** quando algo falha. Mantenha as variáveis o mais locais possível e comunique os métodos com parâmetros e `return`. As variáveis de classe terão seu lugar quando você estudar os objetos.

## Bons hábitos

- Declare cada variável **o mais perto possível** de onde ela é usada, e no menor bloco que sirva.
- Não reutilize uma variável para duas coisas diferentes: crie outra com um nome claro.
- Para comunicar métodos: **parâmetros** para a entrada, **`return`** para a saída.

> **Moka:** Pense em cada método como um quarto com a porta fechada: o que há dentro não é visto de fora. O que entra, entra pelos parâmetros; o que sai, sai pelo `return`.
