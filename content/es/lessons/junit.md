Probar a mano, escribiendo `println` y mirando la salida, no escala: con cada cambio habría que repetirlo todo. Las **pruebas unitarias automáticas** son código que prueba código: se escriben una vez y se ejecutan en segundos tantas veces como haga falta. En Java, la herramienta estándar es **JUnit 5**.

## Una prueba con JUnit 5

Supón esta clase que queremos probar:

```java
public class Calculadora {
    public int sumar(int a, int b) {
        return a + b;
    }

    public int dividir(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("División entre cero");
        }
        return a / b;
    }
}
```

Su clase de prueba, en `src/test/java`, con el mismo paquete:

```java
import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class CalculadoraTest {
    private Calculadora calc;

    @BeforeEach
    void prepararCalculadora() {
        calc = new Calculadora();           // un objeto nuevo antes de cada prueba
    }

    @Test
    void sumaDosPositivos() {
        assertEquals(5, calc.sumar(2, 3));
    }

    @Test
    @DisplayName("Sumar un negativo resta")
    void sumaConNegativo() {
        assertEquals(-1, calc.sumar(2, -3));
    }

    @Test
    void dividirEntreCeroLanzaExcepcion() {
        assertThrows(ArithmeticException.class, () -> calc.dividir(7, 0));
    }
}
```

- Cada método anotado con **`@Test`** es un caso de prueba independiente.
- Las **aserciones** comprueban el resultado. Si una falla, la prueba se marca como fallida y JUnit muestra qué se esperaba y qué se obtuvo.
- El nombre del método debe decir **qué comprueba**: cuando falle, el nombre será lo primero que leas.

Al ejecutarla, el IDE muestra una barra **verde** si todas pasan o **roja** si alguna falla, con el detalle de cada una.

## La estructura AAA

Una buena prueba sigue tres pasos, el patrón **AAA**:

```java
@Test
void retirarDescuentaDelSaldo() {
    // Arrange (preparar)
    Cuenta cuenta = new Cuenta(100);

    // Act (actuar)
    cuenta.retirar(30);

    // Assert (comprobar)
    assertEquals(70, cuenta.getSaldo());
}
```

Cada prueba debe comprobar **una sola cosa**, no depender de otras pruebas ni del orden en que se ejecuten.

## Aserciones principales

| Aserción | Comprueba |
| --- | --- |
| `assertEquals(esperado, obtenido)` | Que son iguales (con `equals`) |
| `assertEquals(esperado, obtenido, delta)` | Que dos decimales difieren menos de `delta` |
| `assertTrue(c)` / `assertFalse(c)` | Que la condición es verdadera / falsa |
| `assertNull(x)` / `assertNotNull(x)` | Que es / no es `null` |
| `assertThrows(Tipo.class, () -> ...)` | Que el código lanza esa excepción |
| `assertAll(...)` | Varias aserciones, informando de todas las que fallen |

El orden importa: primero el valor **esperado** y después el **obtenido**. Al revés, el mensaje de error se lee al revés.

Los decimales nunca se comparan con igualdad exacta: `0.1 + 0.2` no es exactamente `0.3`. Por eso existe la versión con `delta`.

## Ciclo de vida de las pruebas

| Anotación | Se ejecuta |
| --- | --- |
| `@BeforeEach` | Antes de **cada** prueba (preparar objetos) |
| `@AfterEach` | Después de cada prueba (limpiar) |
| `@BeforeAll` | Una vez, antes de todas (método `static`; por ejemplo, abrir una conexión) |
| `@AfterAll` | Una vez, después de todas |
| `@Disabled` | Desactiva una prueba (indicando por qué) |

## Pruebas parametrizadas

Para probar muchos valores (por ejemplo, los valores límite de la lección de caja negra) sin repetir el método, se usan **pruebas parametrizadas**:

```java
@ParameterizedTest
@CsvSource({ "4, Suspenso", "5, Aprobado", "6.99, Aprobado", "7, Notable", "9, Sobresaliente" })
void calificaSegunLaNota(double nota, String esperado) {
    assertEquals(esperado, Notas.calificar(nota));
}
```

## Añadir JUnit a un proyecto

Con Maven, se añade la dependencia con ámbito `test`, y `mvn test` ejecuta todas las pruebas:

```xml
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.11.0</version>
    <scope>test</scope>
</dependency>
```

Los IDE generan el esqueleto de la clase de prueba (en IntelliJ, *Alt+Intro* sobre el nombre de la clase → *Create Test*).

## JUnit en este playground

El playground tiene **JUnit 5 de verdad**: los `import` y las anotaciones son exactamente los mismos que en el IDE. La única diferencia es que aquí no hay botón de «Ejecutar pruebas», así que el `main` lanza JUnit con su API (*Launcher*) y muestra el resultado. En los ejercicios ese `main` ya está escrito: tú solo escribes la clase de prueba.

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
        System.out.println("Pruebas de CalculadoraTest:");
        LauncherFactory.create().execute(
                LauncherDiscoveryRequestBuilder.request().selectors(selectClass(CalculadoraTest.class)).build(),
                new TestExecutionListener() {
                    @Override
                    public void executionFinished(TestIdentifier prueba, TestExecutionResult resultado) {
                        if (prueba.isTest()) {
                            boolean ok = resultado.getStatus() == TestExecutionResult.Status.SUCCESSFUL;
                            String motivo = resultado.getThrowable().map(t -> ": " + t.getMessage()).orElse("");
                            System.out.println((ok ? "  ✔ " : "  ✘ ") + prueba.getDisplayName() + motivo);
                        }
                    }
                });
    }
}

class Calculadora {
    int sumar(int a, int b) {
        return a + b;
    }

    int dividir(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("División entre cero");
        }
        return a / b;
    }
}

class CalculadoraTest {
    Calculadora calc = new Calculadora();

    @Test
    void sumaDosPositivos() {
        assertEquals(5, calc.sumar(2, 3));
    }

    @Test
    void divisionEntera() {
        assertEquals(3, calc.dividir(7, 2));
    }

    @Test
    void dividirEntreCeroLanzaExcepcion() {
        assertThrows(ArithmeticException.class, () -> calc.dividir(7, 0));
    }

    @Test
    void pruebaMalEscrita() {
        assertEquals(4, calc.sumar(2, 3));       // esta falla: el esperado es incorrecto
    }
}
```

Además, para comprobar que tus pruebas son buenas, los ejercicios las ejecutan también contra versiones de la clase con **errores introducidos a propósito** (*mutantes*). Unas pruebas buenas pasan con el código correcto y **fallan con cada mutante**. Esta técnica existe de verdad y se llama **pruebas de mutación** (por ejemplo, con la herramienta PIT).

## TDD: primero la prueba

El **desarrollo guiado por pruebas** (*Test-Driven Development*) invierte el orden habitual con un ciclo corto que se repite:

1. **Rojo**: escribe una prueba para algo que aún no existe. Falla.
2. **Verde**: escribe el código **mínimo** para que pase.
3. **Refactoriza**: mejora el código sin cambiar su comportamiento; las pruebas avisan si rompes algo.

Obliga a pensar en la especificación antes que en la implementación y deja el código cubierto de pruebas desde el primer día.

> **Ojo:** Una prueba sin aserciones siempre pasa y no comprueba nada. Y una prueba que nunca has visto fallar puede estar mal escrita: rompe el código a propósito y comprueba que se pone en rojo.

> **Moka:** Las pruebas automáticas son una red de seguridad: te dejan cambiar el código sin miedo, porque si rompes algo te enteras en segundos y no en producción.
