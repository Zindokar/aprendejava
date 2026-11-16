El procesador solo entiende instrucciones binarias de su juego de instrucciones; las personas escribimos `if`, `for` y `System.out.println`. Entre lo que escribe el programador y lo que ejecuta la máquina hay un camino con varias etapas, y en cada una el programa tiene una forma distinta: **código fuente**, **código objeto** y **código ejecutable**.

## Código fuente

El **código fuente** es el programa tal y como lo escribe el programador, en un lenguaje de programación, en ficheros de texto: `Main.java`, `app.py`, `programa.c`. Es legible por personas, se edita con cualquier editor y es lo que se guarda en el control de versiones.

```java
public class Main {
    public static void main(String[] args) {
        int total = 2 + 3;
        System.out.println(total);
    }
}
```

## Código objeto

El **código objeto** es el resultado de **traducir** el código fuente con un compilador. Ya no es texto: es código binario cercano al de la máquina (o al de una máquina virtual), pero todavía **no se puede ejecutar** por sí solo, porque le faltan piezas: las funciones de las bibliotecas que usa, el código de arranque del sistema operativo…

En lenguajes como C, compilar `programa.c` produce `programa.o` (código objeto).

## Código ejecutable

El **código ejecutable** se obtiene **enlazando** (*linking*) el código objeto con las bibliotecas que necesita. El **enlazador** (*linker*) junta todas las piezas y resuelve las referencias entre ellas. El resultado es un fichero que el sistema operativo puede cargar en memoria y ejecutar directamente: un `.exe` en Windows, un binario ELF en Linux.

```text
  programa.c ──[compilador]──► programa.o ──┐
                                            ├──[enlazador]──► programa.exe
  bibliotecas (.lib, .a, .so) ──────────────┘
   (código fuente)          (código objeto)          (código ejecutable)
```

El enlace puede ser:

- **Estático**: el código de las bibliotecas se copia dentro del ejecutable. El fichero es más grande pero no depende de nada externo.
- **Dinámico**: el ejecutable solo guarda referencias a las bibliotecas (`.dll` en Windows, `.so` en Linux), que se cargan al ejecutar. Ocupa menos y varias aplicaciones comparten la misma biblioteca.

## El caso de Java

Java añade una etapa intermedia. El compilador `javac` no genera código para un procesador concreto, sino **bytecode**: el código objeto de una máquina imaginaria, la **máquina virtual de Java** (JVM).

```text
  Main.java ──[javac]──► Main.class ──[java (JVM)]──► ejecución en este procesador
  (fuente)              (bytecode)
```

- `Main.java` es el código fuente.
- `Main.class` contiene **bytecode**: se parece al código objeto, pero no es de ningún procesador real.
- No hay un ejecutable nativo: la JVM carga los `.class`, los enlaza con las bibliotecas de Java **al ejecutar** y los traduce al código del procesador en el que esté.

Gracias a eso, el mismo `.class` funciona en Windows, Linux o macOS, en Intel o en ARM: *«write once, run anywhere»*. Varios `.class` se empaquetan en un fichero **JAR** para distribuirlos, como verás en la próxima unidad.

## Comprobarlo desde Java

Un programa Java puede consultar dónde y cómo se está ejecutando:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Sistema operativo: " + System.getProperty("os.name"));
        System.out.println("Arquitectura: " + System.getProperty("os.arch"));
        System.out.println("Versión de Java: " + System.getProperty("java.version"));
        System.out.println("Máquina virtual: " + System.getProperty("java.vm.name"));
        System.out.println("Procesadores: " + Runtime.getRuntime().availableProcessors());
    }
}
```

Ese mismo bytecode, ejecutado en tu ordenador, daría otros valores sin recompilar nada.

## Resumen

| | Código fuente | Código objeto | Código ejecutable |
| --- | --- | --- | --- |
| Lo produce | El programador | El compilador | El enlazador |
| Formato | Texto | Binario | Binario |
| ¿Lo lee una persona? | Sí | No | No |
| ¿Se ejecuta? | No | No (faltan piezas) | Sí |
| En C | `programa.c` | `programa.o` | `programa.exe` |
| En Java | `Main.java` | `Main.class` (bytecode) | Lo «ejecuta» la JVM |

> **Ojo:** Lo que se guarda en el repositorio de Git es el **código fuente**. Los `.class`, `.o`, `.exe` y `.jar` se generan a partir de él y se excluyen con `.gitignore`: si se pueden reconstruir, no se versionan.

> **Moka:** El código fuente se escribe para personas que, de paso, pueden traducirlo para la máquina. Si solo pensaras en la máquina, escribirías en binario.
