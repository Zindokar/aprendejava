Java é uma linguagem **orientada a objetos**. Até agora você programou com dados soltos (um `int`, um `double`) e métodos soltos. Em um programa orientado a objetos, os dados e as operações que trabalham com eles andam **juntos**, formando objetos. Nesta unidade você ainda não vai criar suas próprias classes: vai aprender a **usar** as que Java já traz, que são milhares.

## O que é um objeto

Olhe ao seu redor: uma TV, uma conta bancária, um personagem de videogame. Cada um desses «objetos» tem:

- **Estado**: os dados que o descrevem. Uma TV tem um canal, um volume e está ligada ou desligada.
- **Comportamento**: o que se pode fazer com ele. Ligar, mudar de canal, aumentar o volume.

Em programação, um **objeto** é exatamente isso: um conjunto de dados (seus **atributos**) junto com as operações que atuam sobre eles (seus **métodos**).

Você já usou objetos. Uma `String` é um deles: seu estado são os caracteres do texto e seus métodos permitem lhe perguntar coisas.

```java-run
public class Main {
    public static void main(String[] args) {
        String saudacao = "Olá, mundo";

        System.out.println(saudacao.length());
        System.out.println(saudacao.toUpperCase());
        System.out.println(saudacao.charAt(0));
    }
}
```

## Classes e objetos

Uma **classe** é o **molde** com que os objetos são fabricados: ela define que atributos e que métodos todos os do seu tipo terão. Um **objeto** é um exemplar concreto fabricado com esse molde; também é chamado de **instância** da classe.

| | Classe | Objeto |
| --- | --- | --- |
| O que é | A planta, o molde | Um exemplar concreto |
| Quantos há | Uma | Todos os que forem criados |
| Exemplo do dia a dia | A planta de um modelo de carro | O seu carro, com sua placa e sua cor |
| Exemplo em Java | `String` | `"Olá"`, `"Ada"`, `"Java"` |

`"Olá"` e `"Ada"` são dois objetos diferentes da mesma classe: têm os mesmos métodos (`length()`, `toUpperCase()`...), mas cada um tem seu próprio estado (suas próprias letras). **Em Java, a classe é o tipo da variável.**

## Enviar mensagens: o operador ponto

Para pedir algo a um objeto, escreve-se seu nome, um **ponto** e o método, com seus argumentos entre parênteses:

```text
objeto.metodo(argumentos)
```

```java-run
public class Main {
    public static void main(String[] args) {
        String nome = "Ada Lovelace";

        int letras = nome.length();                // sem argumentos
        boolean comeca = nome.startsWith("Ada");   // com um argumento
        String pedaco = nome.substring(4, 12);     // com dois

        System.out.println(letras);
        System.out.println(comeca);
        System.out.println(pedaco);
    }
}
```

É a mesma ideia de chamar um método, mas o método **atua sobre esse objeto concreto**. `nome.length()` devolve o comprimento *desse* texto, não de outro.

## Objetos que mudam

As `String` nunca mudam (você vai ver isso em detalhe mais adiante). Outros objetos têm, sim, um estado que evolui. Um `StringBuilder` é um texto **modificável**: cada chamada a `append` acrescenta algo a ele.

```java-run
public class Main {
    public static void main(String[] args) {
        StringBuilder lista = new StringBuilder();

        lista.append("pão");
        lista.append(", leite");
        lista.append(", ovos");

        System.out.println(lista);
        System.out.println(lista.length());

        lista.reverse();
        System.out.println(lista);
    }
}
```

O mesmo objeto `lista` responde coisas diferentes a `length()` conforme o que você fez com ele antes: **seu estado mudou**. A palavra `new` é a que cria o objeto; é o tema da próxima lição.

## Métodos de instância e métodos estáticos

Há dois tipos de métodos, e eles são chamados de forma diferente:

| Tipo | É chamado sobre... | Exemplo |
| --- | --- | --- |
| **De instância** | Um objeto | `nome.length()` |
| **Estático** (`static`) | A classe | `Math.sqrt(25)`, `Integer.parseInt("7")` |

Um método de instância precisa de um objeto: não faz sentido perguntar «que comprimento tem?» sem dizer de que texto. Um método estático não depende de nenhum objeto: a raiz quadrada de 25 é sempre a mesma. Os métodos que você escreveu na unidade anterior eram todos estáticos.

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println(Math.sqrt(25));        // estático: Classe.metodo()
        System.out.println(Math.max(3, 8));

        String texto = "java";
        System.out.println(texto.toUpperCase());  // de instância: objeto.metodo()
    }
}
```

Truque para distingui-los ao ler código: por convenção, as classes começam com **maiúscula** e as variáveis com minúscula.

## Encadear chamadas

Se um método devolve um objeto, pode-se pedir outra coisa a ele em seguida, na mesma linha:

```java-run
public class Main {
    public static void main(String[] args) {
        String entrada = "   Programação   ";

        String limpo = entrada.trim().toUpperCase().substring(0, 4);
        System.out.println(limpo);
    }
}
```

Lê-se da esquerda para a direita: tira os espaços, passa o resultado para maiúsculas e disso pega as quatro primeiras letras.

## Tipos primitivos e objetos

| | Tipos primitivos | Objetos |
| --- | --- | --- |
| Exemplos | `int`, `double`, `boolean`, `char` | `String`, `Scanner`, `StringBuilder` |
| O tipo é escrito em | minúscula | Maiúscula (é uma classe) |
| Têm métodos | Não | Sim |
| A variável guarda | O valor | Uma referência ao objeto |

Por isso `5.length()` não existe, mas `"cinco".length()` sim.

> **Atenção:** Não confunda `texto.length()` com um atributo. Os parênteses são obrigatórios ao chamar um método, mesmo que ele não receba argumentos: `texto.length` não compila.

> **Moka:** Não é preciso saber como uma TV é feita por dentro para usá-la: basta o controle remoto. Com os objetos acontece o mesmo. Você vai usar `String` ou `Scanner` milhares de vezes sem nunca ver seu código; a única coisa que precisa conhecer são seus métodos.
