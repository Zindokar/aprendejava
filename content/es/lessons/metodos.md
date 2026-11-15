Tus programas han vivido hasta ahora dentro de un único bloque: `main`. Funciona mientras son cortos, pero un programa real tiene miles de líneas, y nadie puede entender miles de líneas seguidas. La solución es tan vieja como la ingeniería: **divide y vencerás**. En Java, las piezas en las que se divide un programa se llaman **métodos**.

## Qué es un método

Un **método** es un bloque de código con **nombre** que realiza una tarea concreta. Se escribe una vez y se puede ejecutar (se dice **llamar** o **invocar**) todas las veces que haga falta.

Ya has usado muchos sin saberlo: `println`, `nextInt`, `parseInt`... y has escrito uno en cada programa: `main`. Ahora vas a crear los tuyos:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Empieza el programa");
        saludar();
        saludar();
        System.out.println("Termina el programa");
    }

    static void saludar() {
        System.out.println("¡Hola!");
        System.out.println("Bienvenido al curso");
    }
}
```

## Definir y llamar

Hay dos momentos distintos:

- **Definir** el método: escribir su código. Se hace **dentro de la clase**, pero **fuera** de `main` y de cualquier otro método (los métodos no se anidan).
- **Llamarlo**: escribir su nombre seguido de paréntesis, `saludar();`.

La definición tiene dos partes: la **cabecera** y el **cuerpo**.

```java
static void saludar() {              // cabecera
    System.out.println("¡Hola!");    // cuerpo
}
```

| Parte de la cabecera | Significado |
| --- | --- |
| `static` | Permite llamarlo directamente desde `main`. De momento, ponlo siempre; lo entenderás al estudiar las clases |
| `void` | El método no devuelve ningún resultado (lo verás en la siguiente lección) |
| `saludar` | El nombre: un identificador en *lowerCamelCase*, normalmente un **verbo** |
| `()` | Los parámetros. Vacíos, de momento |

El orden en que se definen los métodos dentro de la clase **no importa**: puedes llamar a un método definido más abajo.

## El flujo de ejecución

Cuando Java encuentra una llamada, **salta** al cuerpo del método, lo ejecuta entero y **vuelve** al punto exacto desde el que fue llamado. Síguelo con este ejemplo:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("1. Estoy en main");
        mostrarMenu();
        System.out.println("4. He vuelto a main");
    }

    static void mostrarMenu() {
        System.out.println("2. Estoy en mostrarMenu");
        dibujarLinea();
        System.out.println("3. He vuelto a mostrarMenu");
    }

    static void dibujarLinea() {
        System.out.println("--------------------");
    }
}
```

Un método puede llamar a otros métodos. La ejecución siempre empieza en `main`, y un método que nadie llama nunca se ejecuta.

## Por qué dividir en métodos

- **Reutilizar.** Si una tarea se repite en tres sitios, se escribe una vez y se llama tres veces. Y si hay que corregirla, se corrige en un solo sitio.
- **Leer mejor.** Un `main` formado por llamadas con buenos nombres se lee como un índice: `leerDatos()`, `calcularNota()`, `mostrarResultado()`.
- **Pensar en pequeño.** Cada método resuelve un problema reducido, que se puede escribir y probar por separado.

Compara. Este programa dibuja un título enmarcado; primero, todo en `main`:

```java
System.out.println("====================");
System.out.println("  LISTA DE ALUMNOS");
System.out.println("====================");
// ... muchas líneas después ...
System.out.println("====================");
```

Y ahora con un método:

```java-run
public class Main {
    public static void main(String[] args) {
        dibujarLinea();
        System.out.println("  LISTA DE ALUMNOS");
        dibujarLinea();
        System.out.println("  Ada Lovelace");
        System.out.println("  Alan Turing");
        dibujarLinea();
    }

    static void dibujarLinea() {
        for (int i = 0; i < 20; i++) {
            System.out.print("=");
        }
        System.out.println();
    }
}
```

Si mañana la línea tiene que ser de guiones, basta con cambiar un carácter en un solo sitio.

> **Ojo:** Definir un método dentro de otro es un error de compilación muy frecuente al principio. Comprueba las llaves: `main` tiene que **cerrarse** antes de que empiece el siguiente método, y todos van dentro de las llaves de la clase.

> **Moka:** Una buena pista de que hace falta un método: has copiado y pegado un trozo de código. Copiar y pegar es pedir prestado al futuro; el método es pagar al contado.
