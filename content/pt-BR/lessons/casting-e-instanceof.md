Com o polimorfismo você guarda um `Cachorro` em uma variável `Animal` e o trata como mais um animal. Mas às vezes você precisa recuperar o cachorro: chamar um método que só os cachorros têm. Para isso é preciso **converter** a referência (fazer um *cast*) e, antes, **verificar** que ele é mesmo um cachorro.

## Upcasting: para cima, sempre seguro

Guardar um objeto em uma variável da sua superclasse (ou de uma interface que ele implementa) se chama **upcasting**. É automático e nunca falha, porque um cachorro sempre é um animal:

```java
Cachorro c = new Cachorro();
Animal a = c;            // upcasting implícito
Object o = c;            // também
```

O que se perde é **acesso**: por meio de `a` só se veem os métodos de `Animal`.

## Downcasting: para baixo, com risco

Recuperar o tipo mais concreto se chama **downcasting**, e é preciso pedi-lo **explicitamente** com o tipo entre parênteses, como com os tipos primitivos:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Cachorro();

        Cachorro c = (Cachorro) a;   // downcasting explícito
        c.buscarBola();               // agora o método é visível
    }
}

class Animal {
    void comer() {
        System.out.println("Nham");
    }
}

class Cachorro extends Animal {
    void buscarBola() {
        System.out.println("Toma a bola");
    }
}

class Gato extends Animal {
    void ronronar() {
        System.out.println("Rrrr");
    }
}
```

O cast não transforma o objeto: o objeto **já era** um cachorro. Só muda o tipo com que o compilador o enxerga.

## ClassCastException

E se o animal não fosse um cachorro? O compilador não tem como saber e deixa o cast passar, mas ao executar ele falha:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal a = new Gato();
        Cachorro c = (Cachorro) a;   // compila... mas o objeto é um Gato
        c.buscarBola();
    }
}

class Animal { }

class Cachorro extends Animal {
    void buscarBola() {
        System.out.println("Toma a bola");
    }
}

class Gato extends Animal { }
```

`ClassCastException: class Gato cannot be cast to class Cachorro`. Um downcasting só é seguro se o tipo real tiver sido verificado antes.

Os casts impossíveis o compilador detecta: `(String) new Cachorro()` não compila, porque um `Cachorro` nunca poderia ser uma `String`.

## instanceof

O operador **`instanceof`** pergunta se um objeto é de um tipo (ou de uma de suas subclasses). Ele devolve um `boolean`:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal[] animais = { new Cachorro(), new Gato(), new Cachorro() };

        for (Animal a : animais) {
            if (a instanceof Cachorro) {
                Cachorro c = (Cachorro) a;
                c.buscarBola();
            } else if (a instanceof Gato) {
                Gato g = (Gato) a;
                g.ronronar();
            }
        }
    }
}

class Animal { }

class Cachorro extends Animal {
    void buscarBola() {
        System.out.println("Toma a bola");
    }
}

class Gato extends Animal {
    void ronronar() {
        System.out.println("Rrrr");
    }
}
```

Algumas regras:

- `x instanceof Tipo` é `true` se o objeto for desse tipo **ou de uma subclasse**: um `Cachorro` é `instanceof Animal` e `instanceof Object`.
- Com interfaces também funciona: `a instanceof Voador`.
- Se `x` for `null`, o resultado é **`false`**, sem exceção.

## Pattern matching: verificar e converter ao mesmo tempo

Verificar e depois converter é tão comum que desde o Java 16 é possível fazer isso em um passo. Acrescenta-se um nome de variável depois do tipo:

```java-run
public class Main {
    public static void main(String[] args) {
        Animal[] animais = { new Cachorro(), new Gato() };

        for (Animal a : animais) {
            if (a instanceof Cachorro c) {   // se for um Cachorro, c já é do tipo Cachorro
                c.buscarBola();
            } else if (a instanceof Gato g) {
                g.ronronar();
            }
        }
    }
}

class Animal { }

class Cachorro extends Animal {
    void buscarBola() {
        System.out.println("Toma a bola");
    }
}

class Gato extends Animal {
    void ronronar() {
        System.out.println("Rrrr");
    }
}
```

A variável `c` só existe onde o compilador sabe que a verificação foi cumprida. É a forma recomendada hoje, e é a usada nos `equals` modernos:

```java
@Override
public boolean equals(Object outro) {
    return outro instanceof Ponto p && x == p.x && y == p.y;
}
```

## Quando não usar instanceof

Compare estes dois projetos:

```java
// Com instanceof: é preciso mexer nele toda vez que aparece uma figura nova
double area(Figura f) {
    if (f instanceof Circulo c) return Math.PI * c.getRaio() * c.getRaio();
    if (f instanceof Quadrado q) return q.getLado() * q.getLado();
    return 0;
}

// Com polimorfismo: cada figura sabe calcular sua área
double area = f.area();
```

Se `instanceof` serve para **escolher o que fazer conforme o tipo**, quase sempre é melhor um método sobrescrito. Use-o quando você realmente precisar de algo que só uma subclasse tem, em `equals`, ou quando as classes não são suas e você não pode acrescentar métodos a elas.

## Resumo

| Conversão | Exemplo | Como | Pode falhar? |
| --- | --- | --- | --- |
| Upcasting | `Animal a = cachorro;` | Automática | Não |
| Downcasting | `Cachorro c = (Cachorro) a;` | Explícita | Sim: `ClassCastException` |
| Verificação | `a instanceof Cachorro` | Devolve `boolean` | Não (com `null`, `false`) |
| Verificar e converter | `a instanceof Cachorro c` | Java 16+ | Não |

> **Atenção:** O cast se aplica ao que vem logo depois. `(Cachorro) a.buscarBola()` tenta converter o resultado do método, não `a`. Escreva `((Cachorro) a).buscarBola()`.

> **Moka:** Cada `instanceof` é uma pergunta: «quem é você?». Se você se pegar fazendo-a muitas vezes, talvez devesse deixar os objetos responderem por si mesmos com um método sobrescrito.
