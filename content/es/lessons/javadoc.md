El código claro se explica en gran parte por sí mismo: buenos nombres, métodos cortos. Pero hay cosas que el código no puede decir: para qué sirve una clase, qué significa cada parámetro, qué valores se aceptan, qué excepciones puede lanzar un método. Esa información va en la **documentación**, y en Java hay una herramienta estándar para escribirla junto al código: **Javadoc**.

## Tipos de comentarios en Java

| Sintaxis | Uso |
| --- | --- |
| `// texto` | Comentario de una línea, para quien lee el código |
| `/* texto */` | Comentario de varias líneas, igual |
| `/** texto */` | **Comentario de documentación**: lo procesa Javadoc |

Los comentarios normales explican el **porqué** de una decisión en el código («usamos `long` porque los céntimos pueden superar el máximo de `int`»). Los comentarios Javadoc describen el **qué**: cómo se usa una clase o un método, sin necesidad de leer su código.

## Escribir un comentario Javadoc

Se escribe justo **antes** de la clase, el método, el constructor o el atributo que documenta:

```java
/**
 * Representa una cuenta bancaria con un saldo que nunca puede ser negativo.
 *
 * @author Ada Lovelace
 * @version 1.2
 */
public class Cuenta {

    /**
     * Retira dinero de la cuenta si hay saldo suficiente.
     * <p>
     * La operación no se realiza si la cantidad es mayor que el saldo disponible.
     *
     * @param cantidad importe a retirar, en euros; debe ser positivo
     * @return {@code true} si se ha realizado la retirada, {@code false} si no había saldo
     * @throws IllegalArgumentException si la cantidad es cero o negativa
     * @see #ingresar(double)
     */
    public boolean retirar(double cantidad) {
        // ...
    }
}
```

- La **primera frase** es el resumen: aparece en las listas y en las sugerencias del IDE. Debe ser corta y terminar en punto.
- Después, una descripción más detallada si hace falta. Se puede usar HTML básico (`<p>`, `<ul>`, `<b>`).
- Al final, las **etiquetas** (*tags*), cada una en su línea.

## Etiquetas principales

| Etiqueta | Dónde | Describe |
| --- | --- | --- |
| `@param nombre descripción` | Métodos y constructores | Un parámetro (una etiqueta por parámetro, en orden) |
| `@return descripción` | Métodos que devuelven algo | El valor devuelto |
| `@throws Tipo descripción` | Métodos y constructores | Una excepción que puede lanzar y cuándo |
| `@author nombre` | Clases | Autor |
| `@version texto` | Clases | Versión |
| `@since versión` | Cualquiera | Desde qué versión existe |
| `@see referencia` | Cualquiera | Enlace a otra clase o método relacionado |
| `@deprecated explicación` | Cualquiera | Está obsoleto y qué usar en su lugar |
| `{@code texto}` | Dentro del texto | Formatea como código |
| `{@link Clase#metodo}` | Dentro del texto | Enlace a otro elemento |

## Generar la documentación

La herramienta `javadoc` del JDK lee el código y genera un sitio web en HTML, con el mismo aspecto que la documentación oficial de Java:

```text
javadoc -d doc -author -version src/main/java/es/aleprofe/banco/*.java
```

Con Maven: `mvn javadoc:javadoc` (el resultado queda en `target/site/apidocs`). En el IDE: *Tools → Generate JavaDoc* en IntelliJ, *Project → Generate Javadoc* en Eclipse.

El IDE, además, muestra la documentación al pasar el ratón sobre un método o al autocompletar: por eso documentar bien tus clases ayuda a todo el equipo mientras programa. Si escribes `/**` y pulsas Intro sobre un método, el IDE crea el esqueleto con los `@param`, `@return` y `@throws` necesarios.

La documentación oficial de Java (la de `String`, `ArrayList`…) está generada exactamente así, a partir de los comentarios de su código fuente.

## Qué documentar

- **Siempre** lo que es `public` o `protected`: es lo que usarán otros.
- Las **precondiciones** (qué valores se aceptan) y lo que pasa si no se cumplen.
- Los **efectos** que no son obvios por el nombre.
- No hace falta documentar lo evidente: un getter `getNombre()` con «Devuelve el nombre» no aporta nada.

## Otra documentación del proyecto

Javadoc documenta la API, pero un proyecto necesita más:

- **README**: qué es el proyecto, cómo se instala, cómo se ejecuta, cómo se contribuye. Es lo primero que se ve en GitHub. Se escribe en **Markdown**.
- **CHANGELOG**: qué cambia en cada versión.
- **Documentación de usuario**: manuales y ayuda.
- **Documentación de diseño**: diagramas UML (unidades 5 y 6), decisiones de arquitectura.

## Un generador en miniatura

Javadoc funciona leyendo el código fuente y extrayendo los comentarios `/** */` y las declaraciones que los siguen. La idea, muy simplificada:

```java-run
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    public static void main(String[] args) {
        String codigo = """
                /**
                 * Suma dos números.
                 * @param a el primero
                 * @param b el segundo
                 */
                public int sumar(int a, int b) { return a + b; }

                /** Devuelve el mayor de dos números. */
                public int mayor(int a, int b) { return Math.max(a, b); }
                """;

        Matcher m = Pattern.compile("/\\*\\*(.*?)\\*/\\s*public\\s+(.*?)\\s*\\{", Pattern.DOTALL).matcher(codigo);
        while (m.find()) {
            String comentario = m.group(1).replaceAll("(?m)^\\s*\\*\\s?", "").trim();
            String resumen = comentario.split("\\.")[0] + ".";
            System.out.println(m.group(2) + "\n    " + resumen);
        }
    }
}
```

> **Ojo:** Una documentación desactualizada es peor que ninguna, porque engaña. Cuando cambies lo que hace un método, cambia también su Javadoc en el mismo commit.

> **Moka:** Documenta pensando en quien usará tu método sin poder leer su código. Muy a menudo, esa persona serás tú dentro de seis meses.
