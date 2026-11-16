Para que un programa escrito en un lenguaje de alto nivel se ejecute, alguien tiene que traducirlo al lenguaje de la máquina. Hay dos grandes estrategias, **compilar** e **interpretar**, y una tercera, la de Java, que combina las dos con una **máquina virtual**.

## Compiladores

Un **compilador** traduce el programa **completo** antes de ejecutarlo. Si encuentra errores, no genera nada; si no los hay, produce un fichero en otro lenguaje (normalmente código objeto o ejecutable) que después se ejecuta sin necesidad del compilador.

Un compilador trabaja por **fases**:

| Fase | Qué hace | Detecta |
| --- | --- | --- |
| **Análisis léxico** | Divide el texto en *tokens*: palabras clave, identificadores, números, operadores | Símbolos no válidos (`int 3x;`) |
| **Análisis sintáctico** | Comprueba que los tokens siguen la gramática y construye un árbol | `;` o paréntesis que faltan |
| **Análisis semántico** | Comprueba que el programa tiene sentido: tipos, variables declaradas… | `int x = "hola";`, variable no declarada |
| **Generación de código intermedio** | Traduce el árbol a una representación interna | — |
| **Optimización** | Mejora ese código: elimina cálculos innecesarios, simplifica | — |
| **Generación de código final** | Produce el código objeto | — |

Las tres primeras forman el **análisis** (o *front end*); las tres últimas, la **síntesis** (*back end*). Los mensajes de error de `javac` vienen de las fases de análisis.

## Intérpretes

Un **intérprete** lee el programa y lo **ejecuta directamente**, instrucción a instrucción, sin generar un fichero traducido. Cada vez que se ejecuta el programa hay que volver a interpretarlo.

| | Compilador | Intérprete |
| --- | --- | --- |
| Cuándo traduce | Todo, antes de ejecutar | Sobre la marcha, mientras ejecuta |
| Resultado | Un fichero ejecutable | Ninguno: solo la ejecución |
| Velocidad de ejecución | Alta | Menor |
| Errores | Se detectan todos los de compilación antes de empezar | Aparecen al llegar a la línea que falla |
| Para ejecutar se necesita | Solo el ejecutable | El intérprete instalado |
| Portabilidad | Hay que compilar para cada plataforma | El mismo código, donde haya intérprete |

## La máquina virtual de Java

Java combina las dos ideas:

1. **`javac` compila** el código fuente a **bytecode** (`.class`), con todas las comprobaciones de un compilador.
2. La **JVM** (*Java Virtual Machine*) **ejecuta** ese bytecode en cualquier plataforma.

La JVM es un programa que simula un ordenador con su propio juego de instrucciones. Para ser rápida, no se limita a interpretar: usa un compilador **JIT** (*just-in-time*) que, mientras el programa se ejecuta, detecta las partes que más se repiten (los «puntos calientes») y las traduce a código máquina nativo. Por eso un programa Java empieza algo lento y se acelera a medida que se ejecuta.

```java-run
public class Main {
    public static void main(String[] args) {
        for (int ronda = 1; ronda <= 5; ronda++) {
            long inicio = System.nanoTime();
            long suma = 0;
            for (int i = 0; i < 5_000_000; i++) {
                suma += i % 7;
            }
            long micros = (System.nanoTime() - inicio) / 1000;
            System.out.println("Ronda " + ronda + ": " + micros + " µs (suma " + suma + ")");
        }
    }
}
```

Ejecútalo varias veces: las primeras rondas suelen tardar más que las últimas, cuando el JIT ya ha compilado el bucle a código nativo. (Los tiempos varían de una ejecución a otra.)

## Componentes de la plataforma Java

| Sigla | Qué es | Contiene |
| --- | --- | --- |
| **JVM** | La máquina virtual que ejecuta bytecode | Cargador de clases, verificador, intérprete, JIT, recolector de basura |
| **JRE** | Entorno de ejecución: lo necesario para **ejecutar** programas Java | JVM + bibliotecas estándar |
| **JDK** | Kit de desarrollo: lo necesario para **crear** programas Java | JRE + `javac`, `jar`, `javadoc`, `jdb`… |

Hoy en día se descarga directamente el **JDK** (por ejemplo, de OpenJDK, Eclipse Temurin u Oracle), que incluye todo.

La JVM hace además otras tareas importantes:

- **Carga** las clases según se necesitan.
- **Verifica** el bytecode antes de ejecutarlo, para que un `.class` manipulado no pueda dañar el sistema.
- Gestiona la memoria con el **recolector de basura** (*garbage collector*): libera automáticamente los objetos a los que ya no apunta ninguna referencia. Por eso en Java nunca liberas memoria a mano.

## Del IDE a la ejecución

Cuando pulsas «Ejecutar» en el entorno de desarrollo, ocurre esto:

```text
Main.java ──[javac]──► Main.class ──[java Main]──► JVM: carga, verifica, interpreta/JIT ──► resultado
```

Desde la terminal se hace con dos órdenes:

```text
javac Main.java
java Main
```

Desde Java 11 también se puede lanzar directamente `java Main.java`: compila en memoria y ejecuta, sin dejar el `.class`. Es justo lo que hace este playground con tu código.

> **Ojo:** No confundas la **JVM** (ejecuta) con el **JDK** (desarrolla). Para programar necesitas el JDK; para que alguien ejecute tu programa, basta con un entorno de ejecución.

> **Moka:** La JVM es un ordenador inventado que existe en todos los ordenadores reales. Compilas una vez para ella, y ella se encarga del resto.
