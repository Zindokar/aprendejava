**FizzBuzz** é uma brincadeira infantil para aprender a dividir, e também um dos testes de programação mais famosos: muitas empresas o usam nas suas entrevistas para verificar se alguém sabe programar de verdade. Parece trivial, mas exige combinar bem laços, condições e o operador módulo.

## As regras

Conta-se de 1 até um número *n*, dizendo cada número em voz alta, exceto que:

- Se o número for múltiplo de **3**, em vez do número diz-se **Fizz**.
- Se for múltiplo de **5**, diz-se **Buzz**.
- Se for múltiplo de **3 e de 5** ao mesmo tempo, diz-se **FizzBuzz**.

De 1 a 15:

```text
1  2  Fizz  4  Buzz  Fizz  7  8  Fizz  Buzz  11  Fizz  13  14  FizzBuzz
```

## A armadilha

O erro mais comum é verificar as condições na ordem em que são enunciadas:

```java-run
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            if (i % 3 == 0) {
                System.out.println("Fizz");
            } else if (i % 5 == 0) {
                System.out.println("Buzz");
            } else if (i % 3 == 0 && i % 5 == 0) {
                System.out.println("FizzBuzz");      // nunca chega aqui
            } else {
                System.out.println(i);
            }
        }
    }
}
```

Você vê o que acontece com o 15? Pense em que ordem as comparações devem ficar antes de partir para os exercícios.

## O que você pratica

- O operador módulo `%` para saber se um número é múltiplo de outro (UT1).
- `if` / `else if` e a **ordem** das condições (UT2).
- Laços `for` (UT2).
- No segundo exercício, generalizar o problema com arrays (UT5).

> **Moka:** Se der certo de primeira, tente resolver sem escrever `% 15` nem `&&`. Há pelo menos duas formas.
