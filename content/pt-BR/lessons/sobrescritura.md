Herdar um método é bom quando ele serve à subclasse do jeito que está. Mas muitas vezes a subclasse precisa fazer **a mesma coisa de outra maneira**: todos os animais emitem um som, mas cada um o seu. Substituir um método herdado por uma versão própria se chama **sobrescrita** (*overriding*).

## Sobrescrever um método

Para sobrescrever, a subclasse declara um método com **o mesmo cabeçalho** do herdado: mesmo nome, mesmos parâmetros e mesmo tipo de retorno.

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Animal();
        Cachorro c = new Cachorro();
        Gato g = new Gato();

        a.emitirSom();
        c.emitirSom();
        g.emitirSom();
    }
}

class Animal {
    void emitirSom() {
        System.out.println("...");
    }
}

class Cachorro extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Au au!");
    }
}

class Gato extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Miau!");
    }
}
```

Quando `emitirSom()` é chamado sobre um `Cachorro`, é executada a versão de `Cachorro`; a de `Animal` fica escondida.

Você já tinha feito isso sem dar nome: ao escrever `toString()` ou `equals()` você sobrescrevia os métodos herdados de `Object`.

## @Override, outra vez

A anotação **`@Override`** pede ao compilador que verifique se realmente existe na superclasse um método com esse cabeçalho. Sem ela, um erro de digitação cria em silêncio um método novo:

```java-run
public class Main {
    public static void main(String[] args) {
        Cachorro c = new Cachorro();
        c.emitirSom();
    }
}

class Animal {
    void emitirSom() {
        System.out.println("...");
    }
}

class Cachorro extends Animal {
    void emitirsom() {               // com s minúsculo: é OUTRO método
        System.out.println("Au au!");
    }
}
```

Imprime `...` e ninguém avisa. Acrescente `@Override` em cima de `emitirsom` e o compilador detecta: `method does not override or implement a method from a supertype`.

## super: reutilizar a versão herdada

Muitas vezes não se quer substituir o método por completo, mas **ampliá-lo**. Com **`super.metodo()`** chama-se a versão da superclasse a partir da subclasse:

```java-run
public class Main {
    public static void main(String[] args) {
        Funcionario f = new Funcionario("Ada", 2000);
        Chefe c = new Chefe("Grace", 3000, 500);

        System.out.println(f);
        System.out.println(f.salarioTotal());
        System.out.println(c);
        System.out.println(c.salarioTotal());
    }
}

class Funcionario {
    private String nome;
    private double salario;

    public Funcionario(String nome, double salario) {
        this.nome = nome;
        this.salario = salario;
    }

    public double salarioTotal() {
        return salario;
    }

    @Override
    public String toString() {
        return nome + " (" + salario + ")";
    }
}

class Chefe extends Funcionario {
    private double bonus;

    public Chefe(String nome, double salario, double bonus) {
        super(nome, salario);
        this.bonus = bonus;
    }

    @Override
    public double salarioTotal() {
        return super.salarioTotal() + bonus;     // o do funcionário, mais o bônus
    }

    @Override
    public String toString() {
        return super.toString() + " + bônus de " + bonus;
    }
}
```

`Chefe` não repete o cálculo do salário nem a forma de mostrar o nome: reutiliza o que `Funcionario` já faz e acrescenta o seu. Se amanhã o cálculo mudar em `Funcionario`, `Chefe` se atualiza sozinho.

Não confunda os dois usos de `super`:

| Forma | O que faz | Onde |
| --- | --- | --- |
| `super(...)` | Chama um **construtor** da superclasse | Só como primeira instrução de um construtor |
| `super.metodo(...)` | Chama a versão herdada de um **método** | Em qualquer método da subclasse |

## Regras da sobrescrita

- **Mesmo cabeçalho**: nome e lista de parâmetros idênticos.
- O **tipo de retorno** deve ser o mesmo (ou um subtipo).
- A **visibilidade não pode ser reduzida**: um método `public` não pode ser sobrescrito como `private`. Ela pode ser ampliada.
- Não é possível sobrescrever os métodos **`private`** (a subclasse não os vê), **`static`** (são da classe) nem **`final`**.

Um método `final` é um método que a classe proíbe suas subclasses de modificar:

```java
class Conta {
    public final boolean validarPin(int pin) {     // nenhuma subclasse pode mudá-lo
        // ...
        return true;
    }
}
```

## Sobrescrita e sobrecarga

Os nomes se parecem e não têm nada a ver:

| | Sobrecarga (*overload*) | Sobrescrita (*override*) |
| --- | --- | --- |
| Onde | Na mesma classe (ou herdando) | Entre superclasse e subclasse |
| Parâmetros | **Diferentes** | **Idênticos** |
| Efeito | Há vários métodos com o mesmo nome | Um método substitui outro |
| É decidido | Ao compilar, conforme os argumentos | Ao executar, conforme o objeto |

```java
class Impressora {
    void imprimir(String texto) { }
    void imprimir(String texto, int copias) { }     // sobrecarga: outros parâmetros
}

class ImpressoraColorida extends Impressora {
    @Override
    void imprimir(String texto) { }                  // sobrescrita: os mesmos
}
```

## Que versão é executada

Quando um método é chamado sobre um objeto, Java procura **de baixo para cima**: primeiro na classe do objeto; se não estiver lá, na sua superclasse; e assim até `Object`. É executada a primeira que encontrar.

```java-run
public class Main {
    public static void main(String[] args) {
        Filhote f = new Filhote();
        f.emitirSom();       // definido por Filhote
        f.dormir();          // não está em Filhote nem em Cachorro: o de Animal
    }
}

class Animal {
    void emitirSom() {
        System.out.println("...");
    }

    void dormir() {
        System.out.println("Zzz");
    }
}

class Cachorro extends Animal {
    @Override
    void emitirSom() {
        System.out.println("Au au!");
    }
}

class Filhote extends Cachorro {
    @Override
    void emitirSom() {
        System.out.println("Au, au, au!");
    }
}
```

> **Atenção:** Se você mudar os parâmetros, não sobrescreve: sobrecarrega. `boolean equals(Ponto p)` não substitui `boolean equals(Object o)`; os dois convivem, e quase sempre é chamado o que você não queria.

> **Moka:** Antes de copiar e retocar o código do método herdado, pergunte-se se você pode chamar `super.metodo()` e acrescentar só a diferença.
