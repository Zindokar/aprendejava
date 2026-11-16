Cada mal olor tiene sus remedios. Martin Fowler recopiló en su libro *Refactoring* un catálogo de transformaciones con nombre, cada una con su motivación y sus pasos. Conocer las más habituales te permite reconocerlas, hablar de ellas con el equipo y, sobre todo, aplicarlas con las herramientas automáticas del IDE.

## Renombrar

**Qué**: cambiar el nombre de una variable, método, clase o paquete para que exprese su propósito.

**Cuándo**: siempre que un nombre no diga lo que hace. Es la refactorización más sencilla y una de las más útiles.

```java
int d;                        // antes
int diasDesdeLaMatricula;     // después
```

En el IDE: *Refactor → Rename* (Shift+F6 en IntelliJ). Cambia todas las referencias, incluso en otros ficheros.

## Extraer método

**Qué**: convertir un fragmento de código en un método con un nombre que explique qué hace.

**Cuándo**: métodos largos, código duplicado, o un fragmento que necesita un comentario para entenderse (el comentario suele ser un buen nombre para el método).

```java
// Antes
void imprimirInforme(Alumno a) {
    System.out.println("Alumno: " + a.getNombre());
    // calcular la media
    double suma = 0;
    for (double n : a.getNotas()) suma += n;
    double media = suma / a.getNotas().size();
    System.out.println("Media: " + media);
}

// Después
void imprimirInforme(Alumno a) {
    System.out.println("Alumno: " + a.getNombre());
    System.out.println("Media: " + calcularMedia(a.getNotas()));
}

double calcularMedia(List<Double> notas) {
    double suma = 0;
    for (double n : notas) suma += n;
    return suma / notas.size();
}
```

La inversa es **integrar método** (*inline method*): cuando un método es tan simple que su nombre no aporta nada.

## Extraer variable

**Qué**: dar nombre a una expresión complicada guardándola en una variable.

```java
// Antes
if (edad >= 18 && edad < 65 && !esEstudiante && ingresos > 20000) { ... }

// Después
boolean esAdultoActivo = edad >= 18 && edad < 65;
boolean pagaTarifaCompleta = esAdultoActivo && !esEstudiante && ingresos > 20000;
if (pagaTarifaCompleta) { ... }
```

## Sustituir número mágico por constante

```java
// Antes
double conIva = precio * 1.21;

// Después
static final double IVA = 0.21;
double conIva = precio * (1 + IVA);
```

Si el número cambia (sube el IVA), se cambia en un solo sitio.

## Introducir objeto parámetro

**Qué**: sustituir varios parámetros que siempre viajan juntos por un objeto.

**Cuándo**: listas de parámetros largas o grupos de datos repetidos.

```java
// Antes
double distancia(double x1, double y1, double x2, double y2) { ... }

// Después
record Punto(double x, double y) { }
double distancia(Punto a, Punto b) { ... }
```

## Mover método o atributo

**Qué**: llevar un método a la clase cuyos datos usa.

**Cuándo**: un método tiene «envidia» de otra clase: usa sus getters mucho más que los atributos propios.

```java
// Antes: en la clase Factura
double totalLinea(Linea l) {
    return l.getPrecio() * l.getUnidades() * (1 - l.getDescuento());
}

// Después: en la clase Linea, que es quien tiene los datos
double total() {
    return precio * unidades * (1 - descuento);
}
```

## Extraer clase

**Qué**: sacar a una clase nueva un grupo de atributos y métodos que forman un concepto propio.

**Cuándo**: clases grandes que hacen demasiadas cosas. Un `Cliente` con `calle`, `numero`, `ciudad` y `codigoPostal` pide a gritos una clase `Direccion`, como viste en la lección de composición.

## Sustituir condicional por polimorfismo

**Qué**: cambiar un `switch` o una cadena de `if` sobre el tipo de un objeto por un método sobrescrito en cada subclase.

**Cuándo**: el mismo `switch` aparece en varios sitios, o hay que tocarlo cada vez que se añade un tipo.

```java
// Antes
double area(Figura f) {
    switch (f.getTipo()) {
        case "circulo":    return Math.PI * f.getRadio() * f.getRadio();
        case "cuadrado":   return f.getLado() * f.getLado();
        default: throw new IllegalArgumentException();
    }
}

// Después
abstract class Figura { abstract double area(); }
class Circulo extends Figura { double area() { return Math.PI * radio * radio; } }
class Cuadrado extends Figura { double area() { return lado * lado; } }
```

Es exactamente la idea de la UT7 de Programación.

## Descomponer condicional y cláusulas de guarda

Los `if` anidados se simplifican devolviendo pronto en los casos especiales (**cláusulas de guarda**):

```java
// Antes
double pagar(Empleado e) {
    double resultado;
    if (e.estaDeBaja()) {
        resultado = 0;
    } else {
        if (e.esJubilado()) {
            resultado = e.getPension();
        } else {
            resultado = e.getSueldo();
        }
    }
    return resultado;
}

// Después
double pagar(Empleado e) {
    if (e.estaDeBaja()) return 0;
    if (e.esJubilado()) return e.getPension();
    return e.getSueldo();
}
```

## Encapsular atributo

Convertir un atributo público en privado con sus métodos de acceso (UT6 de Programación). Permite añadir validaciones después sin cambiar quién lo usa.

## Resumen

| Mal olor | Refactorización |
| --- | --- |
| Código duplicado | Extraer método, extraer clase |
| Método largo | Extraer método, descomponer condicional |
| Nombres poco claros | Renombrar, extraer variable |
| Números mágicos | Sustituir por constante (o `enum`) |
| Lista de parámetros larga | Introducir objeto parámetro |
| Envidia de funcionalidades | Mover método |
| Clase grande | Extraer clase |
| `switch` sobre tipos | Sustituir condicional por polimorfismo |
| `if` anidados | Cláusulas de guarda |

> **Ojo:** Aplica las refactorizaciones de una en una y ejecuta las pruebas entre cada una. Diez cambios a la vez no son una refactorización: son una reescritura, y si algo se rompe no sabrás cuál fue.

> **Moka:** Las refactorizaciones con nombre son el vocabulario del código limpio. «Aquí habría que extraer un método» se entiende en cualquier equipo del mundo.
