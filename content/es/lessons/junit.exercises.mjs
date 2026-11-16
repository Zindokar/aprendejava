import { java } from '../../_helpers.mjs';

// ---------- Ejercicio 1: Descuento ----------
const DESCUENTO_MAIN = java`
import static org.junit.jupiter.api.Assertions.*;
import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.jupiter.api.Test;
import org.junit.platform.launcher.Launcher;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;
import org.junit.platform.launcher.listeners.SummaryGeneratingListener;

// Main ejecuta tus pruebas con JUnit 5, como haría el IDE, contra el código correcto
// y contra tres versiones con errores (mutantes). No hace falta modificarlo.
public class Main {
    public static void main(String[] args) {
        Descuento.mutante = 0;
        long fallos = ejecutar(DescuentoTest.class, true);
        System.out.println(fallos == 0 ? "Con el código correcto: todas superadas" : "Con el código correcto: " + fallos + " fallan");

        int detectados = 0;
        for (int m = 1; m <= 3; m++) {
            Descuento.mutante = m;
            if (ejecutar(DescuentoTest.class, false) > 0) {
                detectados++;
            }
        }
        System.out.println("Mutantes detectados: " + detectados + " de 3");
    }

    static final Launcher JUNIT = LauncherFactory.create();

    // Ejecuta las pruebas de la clase con JUnit y devuelve cuántas fallan.
    static long ejecutar(Class<?> clase, boolean mostrar) {
        SummaryGeneratingListener resumen = new SummaryGeneratingListener();
        JUNIT.execute(LauncherDiscoveryRequestBuilder.request().selectors(selectClass(clase)).build(), resumen);
        if (mostrar) {
            resumen.getSummary().getFailures().forEach(f -> System.out.println("  ✘ " + f.getTestIdentifier().getDisplayName() + ": " + f.getException().getMessage()));
        }
        return resumen.getSummary().getTotalFailureCount();
    }
}

// Clase que se prueba. NO LA MODIFIQUES: el número "mutante" activa versiones
// con errores introducidos a propósito para comprobar si tus pruebas los detectan.
class Descuento {
    static int mutante = 0;

    // Devuelve el precio tras aplicar el porcentaje de descuento (de 0 a 100).
    // Si el porcentaje está fuera de ese rango, lanza IllegalArgumentException.
    static double aplicar(double precio, int porcentaje) {
        if (porcentaje < 0 && mutante != 1) {
            throw new IllegalArgumentException("Porcentaje negativo");
        }
        if (mutante == 2 ? porcentaje >= 100 : porcentaje > 100) {
            throw new IllegalArgumentException("Porcentaje mayor que 100");
        }
        if (mutante == 3) {
            return precio * porcentaje / 100;
        }
        return precio * (100 - porcentaje) / 100;
    }
}
`;

// ---------- Ejercicio 2: Pila ----------
const PILA_MAIN = java`
import static org.junit.jupiter.api.Assertions.*;
import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.jupiter.api.Test;
import org.junit.platform.launcher.Launcher;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;
import org.junit.platform.launcher.listeners.SummaryGeneratingListener;

// Main ejecuta tus pruebas con JUnit 5, como haría el IDE, contra el código correcto
// y contra tres versiones con errores (mutantes). No hace falta modificarlo.
public class Main {
    public static void main(String[] args) {
        Pila.mutante = 0;
        long fallos = ejecutar(PilaTest.class, true);
        System.out.println(fallos == 0 ? "Con el código correcto: todas superadas" : "Con el código correcto: " + fallos + " fallan");

        int detectados = 0;
        for (int m = 1; m <= 3; m++) {
            Pila.mutante = m;
            if (ejecutar(PilaTest.class, false) > 0) {
                detectados++;
            }
        }
        System.out.println("Mutantes detectados: " + detectados + " de 3");
    }

    static final Launcher JUNIT = LauncherFactory.create();

    // Ejecuta las pruebas de la clase con JUnit y devuelve cuántas fallan.
    static long ejecutar(Class<?> clase, boolean mostrar) {
        SummaryGeneratingListener resumen = new SummaryGeneratingListener();
        JUNIT.execute(LauncherDiscoveryRequestBuilder.request().selectors(selectClass(clase)).build(), resumen);
        if (mostrar) {
            resumen.getSummary().getFailures().forEach(f -> System.out.println("  ✘ " + f.getTestIdentifier().getDisplayName() + ": " + f.getException().getMessage()));
        }
        return resumen.getSummary().getTotalFailureCount();
    }
}

// Clase que se prueba. NO LA MODIFIQUES: el número "mutante" activa versiones con errores.
// Una pila de textos: apilar() pone encima, desapilar() quita y devuelve el de encima,
// estaVacia() dice si no tiene elementos. Desapilar una pila vacía lanza IllegalStateException.
class Pila {
    static int mutante = 0;
    private final java.util.ArrayList<String> datos = new java.util.ArrayList<>();

    void apilar(String s) {
        datos.add(s);
    }

    String desapilar() {
        if (datos.isEmpty()) {
            if (mutante == 3) return null;
            throw new IllegalStateException("Pila vacía");
        }
        return mutante == 2 ? datos.remove(0) : datos.remove(datos.size() - 1);
    }

    boolean estaVacia() {
        return mutante == 1 ? datos.size() <= 1 : datos.isEmpty();
    }
}
`;

export default [
  {
    id: 'junit-1',
    type: 'code',
    title: 'Pruebas que detectan errores',
    prompt:
      'Escribe en `DescuentoTest` las pruebas unitarias del método `Descuento.aplicar(precio, porcentaje)`, que devuelve el precio con el descuento aplicado y lanza `IllegalArgumentException` si el porcentaje no está entre **0 y 100** (ambos válidos).\n\nEl programa ejecuta tus pruebas con el código correcto (deben pasar todas) y después contra **tres versiones con errores** escondidos (deben fallar con cada una). Piensa en las clases de equivalencia y en los **valores límite**. Usa `assertEquals(esperado, obtenido, 0.001)` para comparar decimales y `assertThrows` para las excepciones.\n\nSi alguna prueba falla con el código correcto, se muestra cuál y por qué. Cuando todo esté bien, la salida será:\n\n```text\nCon el código correcto: todas superadas\nMutantes detectados: 3 de 3\n```',
    starter:
      DESCUENTO_MAIN +
      java`
class DescuentoTest {

    @Test
    void diezPorCientoDeCien() {
        assertEquals(90.0, Descuento.aplicar(100, 10), 0.001);
    }

    // Añade aquí más pruebas

}
`,
    hint: 'Hacen falta, al menos: un caso normal (ya está), un porcentaje negativo que lance la excepción, el límite 100 (es válido y deja el precio a 0) y un caso que distinga «descuento» de «lo que se paga» con un porcentaje distinto de 50.',
    solution:
      DESCUENTO_MAIN +
      java`
class DescuentoTest {

    @Test
    void diezPorCientoDeCien() {
        assertEquals(90.0, Descuento.aplicar(100, 10), 0.001);
    }

    @Test
    void porcentajeNegativoLanzaExcepcion() {
        assertThrows(IllegalArgumentException.class, () -> Descuento.aplicar(100, -1));
    }

    @Test
    void cienPorCienDejaElPrecioACero() {
        assertEquals(0.0, Descuento.aplicar(80, 100), 0.001);
    }

    @Test
    void masDeCienLanzaExcepcion() {
        assertThrows(IllegalArgumentException.class, () -> Descuento.aplicar(80, 101));
    }

    @Test
    void ceroPorCientoNoCambiaElPrecio() {
        assertEquals(80.0, Descuento.aplicar(80, 0), 0.001);
    }
}
`,
    require: [{ pattern: 'assertThrows\\s*\\(', message: 'Prueba también los casos en que debe lanzarse una excepción, con `assertThrows`.' }],
    forbid: [{ pattern: 'class\\s+DescuentoTest[\\s\\S]*?\\bmutante\\b', message: 'Las pruebas no deben consultar la variable `mutante`: tienen que detectar los errores por el resultado.' }],
    tests: [{ name: 'Pruebas y mutantes', expected: 'Con el código correcto: todas superadas\nMutantes detectados: 3 de 3\n' }],
  },
  {
    id: 'junit-2',
    type: 'code',
    title: 'Probar una pila',
    prompt:
      'Escribe las pruebas de la clase `Pila` en `PilaTest`. Según su especificación:\n\n- Una pila nueva está vacía; tras apilar algo, ya no.\n- `desapilar()` devuelve el **último** elemento apilado.\n- Desapilar una pila vacía lanza `IllegalStateException`.\n\nComo en el ejercicio anterior, tus pruebas deben pasar con la clase correcta y detectar las **tres versiones con errores**. Ojo: uno de los errores solo aparece cuando la pila tiene **un solo** elemento.\n\nCuando todo esté bien, la salida será:\n\n```text\nCon el código correcto: todas superadas\nMutantes detectados: 3 de 3\n```',
    starter:
      PILA_MAIN +
      java`
class PilaTest {

    @Test
    void pilaNuevaEstaVacia() {
        Pila p = new Pila();
        assertTrue(p.estaVacia());
    }

    // Añade aquí más pruebas

}
`,
    hint: 'Prueba que tras apilar un solo elemento la pila no está vacía; que al apilar «a» y «b» se desapila primero «b»; y que desapilar una pila vacía lanza `IllegalStateException`.',
    solution:
      PILA_MAIN +
      java`
class PilaTest {

    @Test
    void pilaNuevaEstaVacia() {
        Pila p = new Pila();
        assertTrue(p.estaVacia());
    }

    @Test
    void conUnElementoNoEstaVacia() {
        Pila p = new Pila();
        p.apilar("a");
        assertFalse(p.estaVacia());
    }

    @Test
    void desapilaElUltimoApilado() {
        Pila p = new Pila();
        p.apilar("a");
        p.apilar("b");
        assertEquals("b", p.desapilar());
        assertEquals("a", p.desapilar());
    }

    @Test
    void desapilarVaciaLanzaExcepcion() {
        Pila p = new Pila();
        assertThrows(IllegalStateException.class, () -> p.desapilar());
    }
}
`,
    forbid: [{ pattern: 'class\\s+PilaTest[\\s\\S]*?\\bmutante\\b', message: 'Las pruebas no deben consultar la variable `mutante`.' }],
    tests: [{ name: 'Pruebas y mutantes', expected: 'Con el código correcto: todas superadas\nMutantes detectados: 3 de 3\n' }],
  },
  {
    id: 'junit-3',
    type: 'quiz',
    title: 'El orden de los argumentos',
    prompt: 'En `assertEquals(a, b)` de JUnit, ¿qué va en cada posición?',
    options: ['Primero el obtenido, después el esperado', 'Primero el esperado, después el obtenido', 'Da igual el orden', 'Los dos son el valor esperado'],
    answer: 1,
    explanation: 'Si se invierten, el mensaje de error dice lo contrario de lo que pasa.',
  },
  {
    id: 'junit-4',
    type: 'quiz',
    title: 'BeforeEach',
    prompt: '¿Cuándo se ejecuta un método anotado con `@BeforeEach`?',
    options: ['Una vez antes de todas las pruebas', 'Antes de cada una de las pruebas', 'Después de cada prueba', 'Solo si una prueba falla'],
    answer: 1,
    explanation: 'Sirve para preparar un estado limpio para cada prueba; `@BeforeAll` se ejecuta una sola vez.',
  },
  {
    id: 'junit-5',
    type: 'quiz',
    title: 'Comparar decimales',
    prompt: '¿Por qué se usa `assertEquals(0.3, resultado, 0.0001)` en lugar de `assertEquals(0.3, resultado)` con números decimales?',
    options: [
      'Porque es más rápido',
      'Porque los `double` tienen errores de redondeo y pueden no ser exactamente iguales',
      'Porque JUnit no admite `double`',
      'Porque el tercer argumento es el número de intentos',
    ],
    answer: 1,
    explanation: '`0.1 + 0.2` vale `0.30000000000000004`; el *delta* admite esa pequeña diferencia.',
  },
  {
    id: 'junit-6',
    type: 'quiz',
    title: 'TDD',
    prompt: '¿Cuál es el orden del ciclo de TDD?',
    options: [
      'Código, prueba, documentación',
      'Prueba que falla (rojo), código mínimo que la hace pasar (verde), refactorización',
      'Diseño, código, pruebas de aceptación',
      'Refactorizar, probar, programar',
    ],
    answer: 1,
    explanation: 'Rojo, verde, refactorizar: un ciclo corto que se repite para cada pequeña funcionalidad.',
  },
];
