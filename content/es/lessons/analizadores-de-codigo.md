Encontrar a ojo todos los malos olores, los errores sospechosos y las infracciones de estilo de un proyecto de miles de líneas es imposible. Los **analizadores de código estático** lo hacen automáticamente: leen el código, **sin ejecutarlo**, y avisan de los problemas que encuentran.

## Análisis estático y dinámico

- **Análisis estático**: examina el código fuente (o el bytecode) sin ejecutarlo. Encuentra problemas de estilo, posibles errores y malos olores.
- **Análisis dinámico**: observa el programa mientras se ejecuta: las pruebas, la cobertura, los perfiladores de rendimiento.

El compilador ya hace un análisis estático básico (tipos, sintaxis). Los analizadores van mucho más allá.

## Qué detectan

| Categoría | Ejemplos |
| --- | --- |
| **Posibles errores** (*bugs*) | Comparar `String` con `==`; un posible `NullPointerException`; un recurso que no se cierra; `equals` sin `hashCode`; una condición siempre verdadera |
| **Malos olores** | Métodos demasiado largos o complejos; código duplicado; demasiados parámetros; código muerto; variables sin usar |
| **Estilo** | Nombres que no siguen las convenciones; líneas demasiado largas; llaves mal colocadas; `import` sin usar |
| **Seguridad** | Contraseñas escritas en el código; consultas SQL construidas concatenando texto (riesgo de inyección); uso de algoritmos inseguros |
| **Métricas** | Complejidad ciclomática, líneas de código, porcentaje de duplicación, cobertura |

## Herramientas para Java

| Herramienta | Especialidad |
| --- | --- |
| **Checkstyle** | Estilo y convenciones de código (por ejemplo, las de Google o las de Sun) |
| **PMD** | Malos olores y malas prácticas; incluye CPD, que detecta código copiado y pegado |
| **SpotBugs** | Errores probables, analizando el bytecode (sucesor de FindBugs) |
| **SonarQube / SonarLint** | Plataforma que combina todo lo anterior: errores, vulnerabilidades, malos olores, cobertura, deuda técnica |
| **Inspecciones del IDE** | IntelliJ y Eclipse traen cientos de reglas integradas |

## Cómo se usan

**En el IDE**, mientras escribes: el plugin (SonarLint, Checkstyle) subraya los problemas como si fueran avisos del compilador y suele ofrecer la corrección.

**En la construcción**, con Maven o Gradle: se añade el plugin del analizador y la construcción falla si se superan ciertos umbrales.

```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-checkstyle-plugin</artifactId>
    <version>3.5.0</version>
    <configuration>
        <configLocation>google_checks.xml</configLocation>
        <failOnViolation>true</failOnViolation>
    </configuration>
</plugin>
```

**En la integración continua**: el servidor analiza cada cambio y publica un informe. SonarQube define **barreras de calidad** (*quality gates*): por ejemplo, «el código nuevo no puede tener errores graves, debe tener al menos un 80 % de cobertura y menos de un 3 % de duplicación». Si no se cumplen, la *pull request* no se puede fusionar.

## Gravedad de los avisos

Los analizadores clasifican lo que encuentran por gravedad, típicamente de **bloqueante** o **crítico** (seguro que es un error o una vulnerabilidad grave) a **menor** o **informativo** (estilo). No todo aviso exige actuar, pero todos merecen una mirada.

Cuando un aviso es un **falso positivo** (el analizador se equivoca), se puede suprimir de forma explícita y justificada, por ejemplo con `@SuppressWarnings("nombre-de-la-regla")` y un comentario que explique por qué. Lo que no se debe hacer es desactivar reglas solo para que deje de quejarse.

## Un analizador en miniatura

La idea de un analizador es sencilla: recorrer el código buscando patrones problemáticos. Este ejemplo busca dos de los errores más típicos de principiante:

```java-run
public class Main {
    public static void main(String[] args) {
        String[] codigo = {
            "String nombre = teclado.next();",
            "if (nombre == \"Ada\") {",
            "    System.out.println(\"Hola\");",
            "}",
            "int resultado = total / cantidad;",
            "catch (Exception e) { }",
        };

        for (int i = 0; i < codigo.length; i++) {
            String linea = codigo[i];
            if (linea.matches(".*==\\s*\".*")) {
                System.out.println("Línea " + (i + 1) + ": compara un String con ==; usa equals()");
            }
            if (linea.matches(".*catch\\s*\\(.*\\)\\s*\\{\\s*\\}.*")) {
                System.out.println("Línea " + (i + 1) + ": catch vacío; la excepción se ignora");
            }
        }
    }
}
```

Los analizadores reales no trabajan con texto, sino con el **árbol sintáctico** del código (el mismo que construye el compilador), y por eso entienden el programa con mucha más precisión.

> **Ojo:** Un analizador sin avisos no garantiza un código correcto, igual que un 100 % de cobertura no garantiza que no haya errores. Son herramientas que complementan las pruebas y las revisiones de código, no las sustituyen.

> **Moka:** Deja que la máquina vigile lo mecánico (estilo, errores típicos) para que las revisiones entre personas se centren en lo importante: el diseño y la lógica.
