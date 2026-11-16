Existen cientos de lenguajes de programación: Java, Python, C, JavaScript, SQL, Kotlin, Rust… No se inventaron por capricho: cada uno nace para un tipo de problema y con una forma de pensar. Clasificarlos ayuda a elegir bien y a aprender uno nuevo en poco tiempo, porque casi todos comparten ideas.

## Qué es un lenguaje de programación

Un **lenguaje de programación** es un lenguaje formal, con reglas precisas, para expresar algoritmos que un ordenador pueda ejecutar. Como cualquier lenguaje, tiene:

- **Léxico**: las palabras y símbolos válidos (`if`, `class`, `+`, identificadores, literales).
- **Sintaxis**: las reglas para combinarlos (`if (condición) { ... }`). Un error de sintaxis impide compilar.
- **Semántica**: el significado de cada construcción, qué hace al ejecutarse. Un programa puede ser sintácticamente correcto y semánticamente erróneo: compila, pero no hace lo que querías.

## Por nivel de abstracción

| Nivel | Características | Ejemplos |
| --- | --- | --- |
| **Lenguaje máquina** | Ceros y unos; lo que ejecuta directamente la CPU; distinto para cada procesador | `10110000 01100001` |
| **Bajo nivel: ensamblador** | Cada instrucción máquina con un nombre (mnemónico); sigue atado al procesador | `MOV AL, 61h` |
| **Alto nivel** | Cercano al lenguaje humano y a los problemas; independiente del procesador | Java, Python, C#, JavaScript |

C se considera a veces de **nivel medio**: es de alto nivel, pero permite manipular la memoria directamente, por eso se usa para sistemas operativos y controladores.

Cuanto más alto el nivel, más productivo es el programador y más portable el programa; cuanto más bajo, más control sobre el hardware.

## Por forma de ejecución

- **Compilados**: un compilador traduce el programa completo antes de ejecutarlo (C, C++, Rust, Go).
- **Interpretados**: un intérprete lee y ejecuta el código instrucción a instrucción (Python, JavaScript en su origen, PHP).
- **Híbridos o de máquina virtual**: se compilan a un código intermedio que ejecuta una máquina virtual (Java, C#, Kotlin).

Lo verás en detalle en la próxima lección.

## Por paradigma

Un **paradigma** es un estilo de programar: una forma de organizar el programa y de pensar el problema.

### Imperativo y estructurado

El programa es una secuencia de **órdenes** que cambian el estado (las variables), paso a paso. La programación **estructurada** lo disciplina con solo tres estructuras: secuencia, selección (`if`) e iteración (bucles), sin saltos arbitrarios (`goto`). Es lo que hiciste en las primeras unidades de Programación.

### Orientado a objetos

El programa se organiza en **objetos** que combinan datos y comportamiento, y que colaboran entre sí. Sus pilares son los que has estudiado: **encapsulación**, **herencia**, **polimorfismo** y **abstracción**. Java, C#, Python, Kotlin, C++.

### Funcional

El programa se construye componiendo **funciones** que transforman datos sin modificar estado. Se evitan las variables que cambian y los efectos secundarios. Haskell, Elixir, Clojure… y, en parte, los streams y lambdas de Java.

### Lógico

Se describen **hechos** y **reglas**, y el sistema deduce las respuestas a las preguntas. Prolog. Se usa en inteligencia artificial clásica.

### Declarativo

Se describe **qué** resultado se quiere, no **cómo** obtenerlo. SQL es el ejemplo más conocido: `SELECT nombre FROM alumnos WHERE nota >= 5` no dice cómo recorrer la tabla. HTML y CSS también son declarativos. Los paradigmas funcional y lógico son formas de programación declarativa.

## El mismo problema, dos paradigmas

Java es **multiparadigma**: permite escribir el mismo cálculo de forma imperativa o funcional.

```java-run
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> notas = List.of(7, 4, 9, 5, 2, 10);

        // Imperativo: cómo hacerlo, paso a paso, cambiando variables
        int suma = 0;
        int aprobados = 0;
        for (int n : notas) {
            if (n >= 5) {
                suma += n;
                aprobados++;
            }
        }
        System.out.println("Imperativo: " + (double) suma / aprobados);

        // Funcional: qué se quiere, como una composición de transformaciones
        double media = notas.stream()
                .filter(n -> n >= 5)
                .mapToInt(n -> n)
                .average()
                .orElse(0);
        System.out.println("Funcional: " + media);
    }
}
```

## Otras clasificaciones

- **Por propósito**: de propósito **general** (Java, Python) o **específico** (SQL para bases de datos, HTML para documentos, R para estadística).
- **Por tipado**: **estático**, si los tipos se comprueban al compilar (Java, C#), o **dinámico**, si se comprueban al ejecutar (Python, JavaScript). **Fuerte** o **débil**, según cuánto permita mezclar tipos sin conversión explícita.
- **Por generación**: de la 1.ª (máquina) a la 4.ª (lenguajes orientados a un dominio, como SQL) y la 5.ª (orientados a la resolución de problemas, como Prolog).

## ¿Qué lenguaje elegir?

No hay un lenguaje mejor que todos: hay lenguajes más adecuados para cada caso.

| Necesidad | Lenguajes habituales |
| --- | --- |
| Aplicaciones empresariales, servidores | Java, C#, Kotlin |
| Web en el navegador | JavaScript, TypeScript |
| Ciencia de datos, scripts | Python, R |
| Apps Android / iOS | Kotlin / Swift |
| Sistemas, videojuegos, rendimiento | C, C++, Rust |
| Consultas a bases de datos | SQL |

> **Ojo:** Que un programa compile solo garantiza que su **sintaxis** es correcta. Si la condición de un `if` está al revés, el compilador no puede saberlo: es un error **semántico**, y para encontrarlo están las pruebas.

> **Moka:** Aprender tu segundo lenguaje cuesta mucho menos que el primero. Las variables, los bucles, los objetos y las funciones son los mismos; solo cambia cómo se escriben.
