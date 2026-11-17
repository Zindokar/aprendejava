Testar à mão, escrevendo `println` e olhando a saída, não escala: a cada mudança seria preciso repetir tudo. Os **testes unitários automáticos** são código que testa código: são escritos uma vez e executados em segundos quantas vezes for necessário. Em Java, a ferramenta padrão é o **JUnit 5**.

## Um teste com JUnit 5

Suponha esta classe que queremos testar:

```java
public class Calculadora {
    public int somar(int a, int b) {
        return a + b;
    }

    public int dividir(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("Divisão por zero");
        }
        return a / b;
    }
}
```

A sua classe de teste, em `src/test/java`, com o mesmo pacote:

```java
import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class CalculadoraTest {
    private Calculadora calc;

    @BeforeEach
    void prepararCalculadora() {
        calc = new Calculadora();           // um objeto novo antes de cada teste
    }

    @Test
    void somaDoisPositivos() {
        assertEquals(5, calc.somar(2, 3));
    }

    @Test
    @DisplayName("Somar um negativo subtrai")
    void somaComNegativo() {
        assertEquals(-1, calc.somar(2, -3));
    }

    @Test
    void dividirPorZeroLancaExcecao() {
        assertThrows(ArithmeticException.class, () -> calc.dividir(7, 0));
    }
}
```

- Cada método anotado com **`@Test`** é um caso de teste independente.
- As **asserções** verificam o resultado. Se uma falha, o teste é marcado como falho e o JUnit mostra o que se esperava e o que se obteve.
- O nome do método deve dizer **o que ele verifica**: quando falhar, o nome será a primeira coisa que você vai ler.

Ao executá-la, a IDE mostra uma barra **verde** se todos passam ou **vermelha** se algum falha, com o detalhe de cada um.

## A estrutura AAA

Um bom teste segue três passos, o padrão **AAA**:

```java
@Test
void sacarDescontaDoSaldo() {
    // Arrange (preparar)
    Conta conta = new Conta(100);

    // Act (agir)
    conta.sacar(30);

    // Assert (verificar)
    assertEquals(70, conta.getSaldo());
}
```

Cada teste deve verificar **uma só coisa**, sem depender de outros testes nem da ordem em que são executados.

## Asserções principais

| Asserção | Verifica |
| --- | --- |
| `assertEquals(esperado, obtido)` | Que são iguais (com `equals`) |
| `assertEquals(esperado, obtido, delta)` | Que dois decimais diferem menos que `delta` |
| `assertTrue(c)` / `assertFalse(c)` | Que a condição é verdadeira / falsa |
| `assertNull(x)` / `assertNotNull(x)` | Que é / não é `null` |
| `assertThrows(Tipo.class, () -> ...)` | Que o código lança essa exceção |
| `assertAll(...)` | Várias asserções, informando todas as que falharem |

A ordem importa: primeiro o valor **esperado** e depois o **obtido**. Ao contrário, a mensagem de erro se lê ao contrário.

Os decimais nunca são comparados com igualdade exata: `0.1 + 0.2` não é exatamente `0.3`. Por isso existe a versão com `delta`.

## Ciclo de vida dos testes

| Anotação | É executado |
| --- | --- |
| `@BeforeEach` | Antes de **cada** teste (preparar objetos) |
| `@AfterEach` | Depois de cada teste (limpar) |
| `@BeforeAll` | Uma vez, antes de todos (método `static`; por exemplo, abrir uma conexão) |
| `@AfterAll` | Uma vez, depois de todos |
| `@Disabled` | Desativa um teste (indicando por quê) |

## Testes parametrizados

Para testar muitos valores (por exemplo, os valores-limite da lição de caixa-preta) sem repetir o método, usam-se **testes parametrizados**:

```java
@ParameterizedTest
@CsvSource({ "4, Reprovado", "5, Aprovado", "6.99, Aprovado", "7, Bom", "9, Excelente" })
void conceitoSegundoANota(double nota, String esperado) {
    assertEquals(esperado, Notas.conceito(nota));
}
```

## Acrescentar o JUnit a um projeto

Com Maven, acrescenta-se a dependência com escopo `test`, e `mvn test` executa todos os testes:

```xml
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.11.0</version>
    <scope>test</scope>
</dependency>
```

As IDEs geram o esqueleto da classe de teste (no IntelliJ, *Alt+Enter* sobre o nome da classe → *Create Test*).

## JUnit neste playground

O playground tem **JUnit 5 de verdade**: os `import` e as anotações são exatamente os mesmos da IDE. A única diferença é que aqui não há botão de «Executar testes», então o `main` inicia o JUnit com a sua API (*Launcher*) e mostra o resultado. Nos exercícios esse `main` já está escrito: você só escreve a classe de teste.

```java-run
import static org.junit.jupiter.api.Assertions.*;
import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.jupiter.api.Test;
import org.junit.platform.engine.TestExecutionResult;
import org.junit.platform.launcher.TestExecutionListener;
import org.junit.platform.launcher.TestIdentifier;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;

public class Main {
    public static void main(String[] args) {
        System.out.println("Testes de CalculadoraTest:");
        LauncherFactory.create().execute(
                LauncherDiscoveryRequestBuilder.request().selectors(selectClass(CalculadoraTest.class)).build(),
                new TestExecutionListener() {
                    @Override
                    public void executionFinished(TestIdentifier teste, TestExecutionResult resultado) {
                        if (teste.isTest()) {
                            boolean ok = resultado.getStatus() == TestExecutionResult.Status.SUCCESSFUL;
                            String motivo = resultado.getThrowable().map(t -> ": " + t.getMessage()).orElse("");
                            System.out.println((ok ? "  ✔ " : "  ✘ ") + teste.getDisplayName() + motivo);
                        }
                    }
                });
    }
}

class Calculadora {
    int somar(int a, int b) {
        return a + b;
    }

    int dividir(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("Divisão por zero");
        }
        return a / b;
    }
}

class CalculadoraTest {
    Calculadora calc = new Calculadora();

    @Test
    void somaDoisPositivos() {
        assertEquals(5, calc.somar(2, 3));
    }

    @Test
    void divisaoInteira() {
        assertEquals(3, calc.dividir(7, 2));
    }

    @Test
    void dividirPorZeroLancaExcecao() {
        assertThrows(ArithmeticException.class, () -> calc.dividir(7, 0));
    }

    @Test
    void testeMalEscrito() {
        assertEquals(4, calc.somar(2, 3));       // este falha: o esperado está incorreto
    }
}
```

Além disso, para verificar se os seus testes são bons, os exercícios também os executam contra versões da classe com **erros introduzidos de propósito** (*mutantes*). Bons testes passam com o código correto e **falham com cada mutante**. Essa técnica existe de verdade e se chama **teste de mutação** (por exemplo, com a ferramenta PIT).

## TDD: primeiro o teste

O **desenvolvimento guiado por testes** (*Test-Driven Development*) inverte a ordem habitual com um ciclo curto que se repete:

1. **Vermelho**: escreva um teste para algo que ainda não existe. Ele falha.
2. **Verde**: escreva o código **mínimo** para que ele passe.
3. **Refatore**: melhore o código sem mudar o seu comportamento; os testes avisam se você quebrar algo.

Ele obriga a pensar na especificação antes da implementação e deixa o código coberto de testes desde o primeiro dia.

> **Atenção:** Um teste sem asserções sempre passa e não verifica nada. E um teste que você nunca viu falhar pode estar mal escrito: quebre o código de propósito e verifique se ele fica vermelho.

> **Moka:** Os testes automáticos são uma rede de segurança: deixam você mudar o código sem medo, porque se quebrar algo você fica sabendo em segundos, e não em produção.
