Existem centenas de linguagens de programação: Java, Python, C, JavaScript, SQL, Kotlin, Rust… Elas não foram inventadas por capricho: cada uma nasce para um tipo de problema e com uma forma de pensar. Classificá-las ajuda a escolher bem e a aprender uma nova em pouco tempo, porque quase todas compartilham ideias.

## O que é uma linguagem de programação

Uma **linguagem de programação** é uma linguagem formal, com regras precisas, para expressar algoritmos que um computador possa executar. Como qualquer linguagem, ela tem:

- **Léxico**: as palavras e os símbolos válidos (`if`, `class`, `+`, identificadores, literais).
- **Sintaxe**: as regras para combiná-los (`if (condição) { ... }`). Um erro de sintaxe impede a compilação.
- **Semântica**: o significado de cada construção, o que ela faz ao ser executada. Um programa pode estar sintaticamente correto e semanticamente errado: compila, mas não faz o que você queria.

## Por nível de abstração

| Nível | Características | Exemplos |
| --- | --- | --- |
| **Linguagem de máquina** | Zeros e uns; o que a CPU executa diretamente; diferente para cada processador | `10110000 01100001` |
| **Baixo nível: assembly** | Cada instrução de máquina com um nome (mnemônico); continua presa ao processador | `MOV AL, 61h` |
| **Alto nível** | Próxima da linguagem humana e dos problemas; independente do processador | Java, Python, C#, JavaScript |

O C às vezes é considerado de **nível médio**: é de alto nível, mas permite manipular a memória diretamente, por isso é usado para sistemas operacionais e drivers.

Quanto mais alto o nível, mais produtivo é o programador e mais portável é o programa; quanto mais baixo, mais controle sobre o hardware.

## Por forma de execução

- **Compiladas**: um compilador traduz o programa completo antes de executá-lo (C, C++, Rust, Go).
- **Interpretadas**: um interpretador lê e executa o código instrução por instrução (Python, JavaScript na sua origem, PHP).
- **Híbridas ou de máquina virtual**: são compiladas para um código intermediário que uma máquina virtual executa (Java, C#, Kotlin).

Você verá isso em detalhe na próxima lição.

## Por paradigma

Um **paradigma** é um estilo de programar: uma forma de organizar o programa e de pensar o problema.

### Imperativo e estruturado

O programa é uma sequência de **ordens** que mudam o estado (as variáveis), passo a passo. A programação **estruturada** o disciplina com apenas três estruturas: sequência, seleção (`if`) e iteração (laços), sem saltos arbitrários (`goto`). É o que você fez nas primeiras unidades de Programação.

### Orientado a objetos

O programa é organizado em **objetos** que combinam dados e comportamento e que colaboram entre si. Os seus pilares são os que você estudou: **encapsulamento**, **herança**, **polimorfismo** e **abstração**. Java, C#, Python, Kotlin, C++.

### Funcional

O programa é construído compondo **funções** que transformam dados sem modificar estado. Evitam-se as variáveis que mudam e os efeitos colaterais. Haskell, Elixir, Clojure… e, em parte, os streams e as lambdas do Java.

### Lógico

Descrevem-se **fatos** e **regras**, e o sistema deduz as respostas às perguntas. Prolog. É usado na inteligência artificial clássica.

### Declarativo

Descreve-se **qual** resultado se quer, não **como** obtê-lo. O SQL é o exemplo mais conhecido: `SELECT nome FROM alunos WHERE nota >= 5` não diz como percorrer a tabela. HTML e CSS também são declarativos. Os paradigmas funcional e lógico são formas de programação declarativa.

## O mesmo problema, dois paradigmas

O Java é **multiparadigma**: permite escrever o mesmo cálculo de forma imperativa ou funcional.

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> notas = List.of(7, 4, 9, 5, 2, 10);

        // Imperativo: como fazer, passo a passo, mudando variáveis
        int soma = 0;
        int aprovados = 0;
        for (int n : notas) {
            if (n >= 5) {
                soma += n;
                aprovados++;
            }
        }
        System.out.println("Imperativo: " + (double) soma / aprovados);

        // Funcional: o que se quer, como uma composição de transformações
        double media = notas.stream()
                .filter(n -> n >= 5)
                .mapToInt(n -> n)
                .average()
                .orElse(0);
        System.out.println("Funcional: " + media);
    }
}
```

## Outras classificações

- **Por propósito**: de propósito **geral** (Java, Python) ou **específico** (SQL para bancos de dados, HTML para documentos, R para estatística).
- **Por tipagem**: **estática**, se os tipos são verificados ao compilar (Java, C#), ou **dinâmica**, se são verificados ao executar (Python, JavaScript). **Forte** ou **fraca**, conforme o quanto ela permite misturar tipos sem conversão explícita.
- **Por geração**: da 1.ª (máquina) à 4.ª (linguagens orientadas a um domínio, como SQL) e à 5.ª (orientadas à resolução de problemas, como Prolog).

## Que linguagem escolher?

Não existe uma linguagem melhor que todas: existem linguagens mais adequadas para cada caso.

| Necessidade | Linguagens habituais |
| --- | --- |
| Aplicações empresariais, servidores | Java, C#, Kotlin |
| Web no navegador | JavaScript, TypeScript |
| Ciência de dados, scripts | Python, R |
| Apps Android / iOS | Kotlin / Swift |
| Sistemas, videogames, desempenho | C, C++, Rust |
| Consultas a bancos de dados | SQL |

> **Atenção:** Um programa compilar só garante que a sua **sintaxe** está correta. Se a condição de um `if` está invertida, o compilador não tem como saber: é um erro **semântico**, e para encontrá-lo existem os testes.

> **Moka:** Aprender a sua segunda linguagem custa muito menos que a primeira. As variáveis, os laços, os objetos e as funções são os mesmos; só muda como se escrevem.
