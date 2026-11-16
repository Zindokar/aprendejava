// Mini-JUnit para el playground: una imitación muy reducida de JUnit 5 que cabe en el
// propio fichero Main.java (el sandbox no tiene la biblioteca JUnit). Se añade al final
// del código inicial y de la solución de los ejercicios de pruebas unitarias.
// Si algún día se añade JUnit al sandbox, estos ejercicios pueden pasar a usar el real.
import { java } from './_helpers.mjs';

export const MINI_JUNIT = java`
// ============================================================
//  Mini-JUnit del playground. No hace falta modificarlo.
//  Imita lo esencial de JUnit 5: @Test y las aserciones.
// ============================================================
@java.lang.annotation.Retention(java.lang.annotation.RetentionPolicy.RUNTIME)
@interface Test { }

interface Ejecutable {
    void ejecutar() throws Throwable;
}

// Las clases de prueba heredan de Pruebas para usar assertEquals, assertTrue...
// (en JUnit se haría con: import static org.junit.jupiter.api.Assertions.*;)
class Pruebas {
    static void assertEquals(Object esperado, Object obtenido) {
        if (!java.util.Objects.equals(esperado, obtenido)) {
            throw new AssertionError("esperado <" + esperado + "> pero fue <" + obtenido + ">");
        }
    }

    static void assertEquals(double esperado, double obtenido, double delta) {
        if (Math.abs(esperado - obtenido) > delta) {
            throw new AssertionError("esperado <" + esperado + "> pero fue <" + obtenido + ">");
        }
    }

    static void assertTrue(boolean condicion) {
        if (!condicion) throw new AssertionError("se esperaba true");
    }

    static void assertFalse(boolean condicion) {
        if (condicion) throw new AssertionError("se esperaba false");
    }

    static void assertNull(Object valor) {
        if (valor != null) throw new AssertionError("se esperaba null pero fue <" + valor + ">");
    }

    static void assertNotNull(Object valor) {
        if (valor == null) throw new AssertionError("no se esperaba null");
    }

    static <T extends Throwable> T assertThrows(Class<T> tipo, Ejecutable codigo) {
        try {
            codigo.ejecutar();
        } catch (Throwable t) {
            if (tipo.isInstance(t)) return tipo.cast(t);
            throw new AssertionError("se esperaba " + tipo.getSimpleName() + " pero se lanzó " + t.getClass().getSimpleName());
        }
        throw new AssertionError("se esperaba " + tipo.getSimpleName() + " pero no se lanzó nada");
    }
}

class Ejecutor {
    // Ejecuta los métodos @Test de la clase (un objeto nuevo para cada uno, como JUnit)
    // y devuelve cuántos fallan. Con mostrar = true, escribe las que fallan y por qué.
    static int ejecutar(Class<?> clase, boolean mostrar) throws Exception {
        java.lang.reflect.Method[] metodos = clase.getDeclaredMethods();
        java.util.Arrays.sort(metodos, java.util.Comparator.comparing(java.lang.reflect.Method::getName));
        int fallos = 0;
        for (java.lang.reflect.Method m : metodos) {
            if (!m.isAnnotationPresent(Test.class)) continue;
            m.setAccessible(true);
            java.lang.reflect.Constructor<?> c = clase.getDeclaredConstructor();
            c.setAccessible(true);
            Object instancia = c.newInstance();
            try {
                m.invoke(instancia);
            } catch (java.lang.reflect.InvocationTargetException e) {
                fallos++;
                if (mostrar) System.out.println("  ✘ " + m.getName() + ": " + e.getCause().getMessage());
            }
        }
        return fallos;
    }

    static int contar(Class<?> clase) {
        int n = 0;
        for (java.lang.reflect.Method m : clase.getDeclaredMethods()) {
            if (m.isAnnotationPresent(Test.class)) n++;
        }
        return n;
    }
}
`;
