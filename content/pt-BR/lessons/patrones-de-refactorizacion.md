Cada mau cheiro tem os seus remédios. Martin Fowler reuniu no seu livro *Refactoring* um catálogo de transformações com nome, cada uma com a sua motivação e os seus passos. Conhecer as mais comuns permite reconhecê-las, falar delas com a equipe e, sobretudo, aplicá-las com as ferramentas automáticas da IDE.

## Renomear

**O quê**: mudar o nome de uma variável, método, classe ou pacote para que ele expresse o seu propósito.

**Quando**: sempre que um nome não diz o que faz. É a refatoração mais simples e uma das mais úteis.

```java
int d;                        // antes
int diasDesdeAMatricula;      // depois
```

Na IDE: *Refactor → Rename* (Shift+F6 no IntelliJ). Muda todas as referências, inclusive em outros arquivos.

## Extrair método

**O quê**: transformar um trecho de código em um método com um nome que explique o que ele faz.

**Quando**: métodos longos, código duplicado, ou um trecho que precisa de um comentário para ser entendido (o comentário costuma ser um bom nome para o método).

```java
// Antes
void imprimirRelatorio(Aluno a) {
    System.out.println("Aluno: " + a.getNome());
    // calcular a média
    double soma = 0;
    for (double n : a.getNotas()) soma += n;
    double media = soma / a.getNotas().size();
    System.out.println("Média: " + media);
}

// Depois
void imprimirRelatorio(Aluno a) {
    System.out.println("Aluno: " + a.getNome());
    System.out.println("Média: " + calcularMedia(a.getNotas()));
}

double calcularMedia(List<Double> notas) {
    double soma = 0;
    for (double n : notas) soma += n;
    return soma / notas.size();
}
```

A inversa é **internalizar método** (*inline method*): quando um método é tão simples que o seu nome não acrescenta nada.

## Extrair variável

**O quê**: dar nome a uma expressão complicada guardando-a em uma variável.

```java
// Antes
if (idade >= 18 && idade < 65 && !ehEstudante && renda > 20000) { ... }

// Depois
boolean ehAdultoAtivo = idade >= 18 && idade < 65;
boolean pagaTarifaCheia = ehAdultoAtivo && !ehEstudante && renda > 20000;
if (pagaTarifaCheia) { ... }
```

## Substituir número mágico por constante

```java
// Antes
double comImposto = preco * 1.21;

// Depois
static final double IMPOSTO = 0.21;
double comImposto = preco * (1 + IMPOSTO);
```

Se o número mudar (o imposto subir), ele é mudado em um único lugar.

## Introduzir objeto parâmetro

**O quê**: substituir vários parâmetros que sempre viajam juntos por um objeto.

**Quando**: listas de parâmetros longas ou grupos de dados repetidos.

```java
// Antes
double distancia(double x1, double y1, double x2, double y2) { ... }

// Depois
record Ponto(double x, double y) { }
double distancia(Ponto a, Ponto b) { ... }
```

## Mover método ou atributo

**O quê**: levar um método para a classe cujos dados ele usa.

**Quando**: um método tem «inveja» de outra classe: usa os getters dela muito mais que os atributos próprios.

```java
// Antes: na classe Pedido
double totalItem(Item i) {
    return i.getPreco() * i.getUnidades() * (1 - i.getDesconto());
}

// Depois: na classe Item, que é quem tem os dados
double total() {
    return preco * unidades * (1 - desconto);
}
```

## Extrair classe

**O quê**: levar para uma classe nova um grupo de atributos e métodos que formam um conceito próprio.

**Quando**: classes grandes que fazem coisas demais. Um `Cliente` com `rua`, `numero`, `cidade` e `cep` está pedindo aos gritos uma classe `Endereco`, como você viu na lição de composição.

## Substituir condicional por polimorfismo

**O quê**: trocar um `switch` ou uma cadeia de `if` sobre o tipo de um objeto por um método sobrescrito em cada subclasse.

**Quando**: o mesmo `switch` aparece em vários lugares, ou é preciso mexer nele cada vez que se acrescenta um tipo.

```java
// Antes
double area(Figura f) {
    switch (f.getTipo()) {
        case "circulo":    return Math.PI * f.getRaio() * f.getRaio();
        case "quadrado":   return f.getLado() * f.getLado();
        default: throw new IllegalArgumentException();
    }
}

// Depois
abstract class Figura { abstract double area(); }
class Circulo extends Figura { double area() { return Math.PI * raio * raio; } }
class Quadrado extends Figura { double area() { return lado * lado; } }
```

É exatamente a ideia da UT7 de Programação.

## Decompor condicional e cláusulas de guarda

Os `if` aninhados são simplificados retornando cedo nos casos especiais (**cláusulas de guarda**):

```java
// Antes
double pagar(Funcionario f) {
    double resultado;
    if (f.estaAfastado()) {
        resultado = 0;
    } else {
        if (f.ehAposentado()) {
            resultado = f.getPensao();
        } else {
            resultado = f.getSalario();
        }
    }
    return resultado;
}

// Depois
double pagar(Funcionario f) {
    if (f.estaAfastado()) return 0;
    if (f.ehAposentado()) return f.getPensao();
    return f.getSalario();
}
```

## Encapsular atributo

Transformar um atributo público em privado com os seus métodos de acesso (UT6 de Programação). Permite acrescentar validações depois sem mudar quem o usa.

## Resumo

| Mau cheiro | Refatoração |
| --- | --- |
| Código duplicado | Extrair método, extrair classe |
| Método longo | Extrair método, decompor condicional |
| Nomes pouco claros | Renomear, extrair variável |
| Números mágicos | Substituir por constante (ou `enum`) |
| Lista de parâmetros longa | Introduzir objeto parâmetro |
| Inveja de funcionalidades | Mover método |
| Classe grande | Extrair classe |
| `switch` sobre tipos | Substituir condicional por polimorfismo |
| `if` aninhados | Cláusulas de guarda |

> **Atenção:** Aplique as refatorações uma de cada vez e execute os testes entre uma e outra. Dez mudanças ao mesmo tempo não são uma refatoração: são uma reescrita, e se algo quebrar você não vai saber qual foi.

> **Moka:** As refatorações com nome são o vocabulário do código limpo. «Aqui seria preciso extrair um método» é entendido em qualquer equipe do mundo.
