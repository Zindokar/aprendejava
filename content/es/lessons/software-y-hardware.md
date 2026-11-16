Entornos de Desarrollo empieza por una pregunta que parece obvia: ¿qué es exactamente un programa y qué relación tiene con la máquina que lo ejecuta? Entender esto bien es la base para todo lo demás del módulo: cómo se escribe, se compila, se prueba, se documenta y se mantiene el software.

## Hardware y software

Un sistema informático tiene dos partes inseparables:

- **Hardware**: los componentes físicos. El procesador, la memoria, los discos, la tarjeta de red, el teclado, la pantalla.
- **Software**: los programas y los datos. Todo lo que no se puede tocar: el sistema operativo, el navegador, tu aplicación Java.

El hardware sin software no hace nada útil; el software sin hardware no tiene dónde ejecutarse.

## La arquitectura de Von Neumann

Casi todos los ordenadores actuales siguen el modelo que describió John von Neumann en 1945:

```text
            ┌──────────────────────────────┐
            │            CPU               │
            │  ┌────────────┐ ┌──────────┐ │
            │  │ Unidad de  │ │   ALU    │ │
            │  │  control   │ │          │ │
            │  └────────────┘ └──────────┘ │
            │        registros             │
            └──────────────┬───────────────┘
                           │  buses
          ┌────────────────┼────────────────┐
   ┌──────┴──────┐                   ┌──────┴──────┐
   │   Memoria   │                   │ Entrada /   │
   │ (programa + │                   │   salida    │
   │   datos)    │                   │             │
   └─────────────┘                   └─────────────┘
```

- **CPU** (procesador): ejecuta las instrucciones. La **unidad de control** las lee una a una y la **ALU** (unidad aritmético-lógica) hace los cálculos. Los **registros** son pequeñas memorias ultrarrápidas dentro de la propia CPU.
- **Memoria principal** (RAM): guarda **a la vez** el programa que se ejecuta y los datos con los que trabaja. Esa es la idea clave de Von Neumann: el programa es también un dato almacenado.
- **Entrada/salida**: los dispositivos con los que el ordenador se comunica con el exterior.
- **Buses**: las conexiones por las que viajan datos, direcciones y señales de control.

## El ciclo de instrucción

La CPU repite sin parar el mismo ciclo, miles de millones de veces por segundo:

1. **Buscar** (*fetch*) la siguiente instrucción en memoria.
2. **Decodificar** qué hay que hacer.
3. **Ejecutar**: sumar, comparar, copiar un dato, saltar a otra instrucción…

Cada procesador entiende un repertorio fijo de instrucciones muy simples, su **juego de instrucciones** (x86-64 en la mayoría de PC, ARM en móviles y en muchos portátiles recientes). Un programa, al final, no es más que una larga secuencia de esas instrucciones.

## Todo son bits

La memoria solo guarda **bits**, ceros y unos, agrupados en **bytes** (8 bits). Números, letras, imágenes e instrucciones se representan con ellos. Por eso los tipos de Java tienen tamaños fijos: un `int` son 32 bits.

```java-run
public class Main {
    public static void main(String[] args) {
        int n = 42;
        char letra = 'A';

        System.out.println(n + " en binario: " + Integer.toBinaryString(n));
        System.out.println(n + " en hexadecimal: " + Integer.toHexString(n));
        System.out.println("'" + letra + "' es el código " + (int) letra + " = " + Integer.toBinaryString(letra));
        System.out.println("-1 en binario: " + Integer.toBinaryString(-1));
    }
}
```

## Qué es un programa

Un **programa** es un conjunto ordenado de instrucciones que indica a un ordenador cómo realizar una tarea. Un **algoritmo** es la secuencia de pasos para resolver un problema, independiente del lenguaje; el programa es ese algoritmo escrito en un lenguaje concreto.

Y el **software** es más que el programa: incluye también los datos que necesita, la configuración y la **documentación**. Un programa sin documentación es software incompleto.

## Tipos de software

| Tipo | Para qué | Ejemplos |
| --- | --- | --- |
| **De sistema** | Gestionar el hardware y dar servicio a otros programas | Sistemas operativos, controladores (*drivers*), firmware |
| **De aplicación** | Resolver tareas del usuario | Navegador, procesador de textos, un videojuego, la app del banco |
| **De programación** (o de desarrollo) | Crear otros programas | Compiladores, intérpretes, IDE, depuradores, Git |

Este módulo trata precisamente del software de programación: las herramientas con las que se construyen los demás.

## Software libre y licencias

Todo software se distribuye con una **licencia** que dice qué puede hacer el usuario con él:

| Tipo | Qué permite | Ejemplos |
| --- | --- | --- |
| **Propietario** | Usarlo según las condiciones del fabricante; el código fuente no se publica | Windows, Microsoft Office |
| **Libre** | Usarlo, estudiarlo, modificarlo y redistribuirlo; el código es público | Linux, Firefox, LibreOffice |
| **De código abierto** (*open source*) | Muy parecido a libre, centrado en el acceso al código | OpenJDK, Visual Studio Code |
| **Freeware** | Usarlo gratis, pero sin acceso al código | Muchas utilidades |

Licencias libres conocidas: **GPL** (las modificaciones deben seguir siendo libres), **MIT** y **Apache** (muy permisivas: se puede usar el código incluso en productos cerrados).

Gratis no es lo mismo que libre: el *freeware* es gratuito pero no libre, y se puede vender software libre.

> **Ojo:** Antes de copiar código de internet en un proyecto, mira su licencia. Un fragmento con licencia GPL dentro de un producto comercial cerrado puede obligar a publicar todo el código del producto.

> **Moka:** Debajo de cada línea de Java que escribes hay millones de instrucciones de CPU moviendo bits. Las herramientas de este módulo existen para que no tengas que pensar en ellas.
