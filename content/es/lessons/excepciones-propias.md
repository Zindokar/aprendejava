Las excepciones estándar cubren los casos generales, pero en una aplicación real aparecen errores **del propio dominio**: un alumno que ya está matriculado, un producto sin existencias, un DNI con la letra equivocada. Crear tus propias clases de excepción permite nombrar esos problemas con precisión y tratarlos por separado.

## Crear una excepción

Una excepción propia es simplemente una clase que **hereda** de `Exception` (si quieres que sea checked) o de `RuntimeException` (si quieres que sea unchecked). Lo mínimo es un constructor que reciba el mensaje y se lo pase a la superclase:

```java-run
public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta(100);
        try {
            c.retirar(30);
            System.out.println("Quedan " + c.getSaldo());
            c.retirar(500);
            System.out.println("Quedan " + c.getSaldo());
        } catch (SaldoInsuficienteException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}

class SaldoInsuficienteException extends Exception {
    public SaldoInsuficienteException(String mensaje) {
        super(mensaje);
    }
}

class Cuenta {
    private double saldo;

    public Cuenta(double saldo) {
        this.saldo = saldo;
    }

    public double getSaldo() {
        return saldo;
    }

    public void retirar(double cantidad) throws SaldoInsuficienteException {
        if (cantidad > saldo) {
            throw new SaldoInsuficienteException("Faltan " + (cantidad - saldo) + " euros");
        }
        saldo -= cantidad;
    }
}
```

Por convenio, el nombre termina en **`Exception`**. `getMessage()` funciona sin escribir nada más porque lo hereda: `super(mensaje)` le entrega el texto a `Exception`, que lo guarda.

## Checked o unchecked

La decisión es la misma que explica la jerarquía:

- **Hereda de `Exception`** (checked) si es una situación **esperable** que quien llama debe tener en cuenta: saldo insuficiente, usuario no encontrado, plaza ya ocupada. El compilador obligará a tratarla.
- **Hereda de `RuntimeException`** (unchecked) si indica un **uso incorrecto** del código, un error de programación: llamar a un método con un argumento que nunca debería llegar.

```java
class SaldoInsuficienteException extends Exception { ... }          // checked
class CodigoProductoInvalidoException extends RuntimeException { ... }  // unchecked
```

Hoy muchos proyectos prefieren excepciones unchecked para casi todo, porque las checked obligan a escribir `throws` en cadena por todo el programa. Ambas opciones son defendibles; lo importante es ser coherente.

## Añadir información

Una excepción es una clase como cualquier otra: puede tener **atributos** con datos sobre el problema, para que quien la capture no tenga que analizar el texto del mensaje:

```java-run
public class Main {
    public static void main(String[] args) {
        Almacen a = new Almacen();
        try {
            a.reservar("teclado", 8);
        } catch (SinStockException e) {
            System.out.println(e.getMessage());
            System.out.println("Pedido: " + e.getPedidas() + ", disponible: " + e.getDisponibles());
            System.out.println("Faltan: " + e.getFaltan());
        }
    }
}

class SinStockException extends Exception {
    private final int pedidas;
    private final int disponibles;

    public SinStockException(String producto, int pedidas, int disponibles) {
        super("No hay suficiente " + producto);
        this.pedidas = pedidas;
        this.disponibles = disponibles;
    }

    public int getPedidas() {
        return pedidas;
    }

    public int getDisponibles() {
        return disponibles;
    }

    public int getFaltan() {
        return pedidas - disponibles;
    }
}

class Almacen {
    private int teclados = 5;

    public void reservar(String producto, int unidades) throws SinStockException {
        if (unidades > teclados) {
            throw new SinStockException(producto, unidades, teclados);
        }
        teclados -= unidades;
    }
}
```

Con `getFaltan()`, el programa puede, por ejemplo, ofrecer reservar solo las que hay, sin tener que trocear el mensaje.

## Jerarquías de excepciones propias

Igual que las de Java, tus excepciones pueden organizarse en una jerarquía. Así se pueden capturar todas las de tu aplicación a la vez, o cada una por separado:

```java-run
public class Main {
    public static void main(String[] args) {
        Matricula m = new Matricula();
        String[][] solicitudes = { { "Ada", "DAM" }, { "Ada", "DAM" }, { "Alan", "ASIR" } };

        for (String[] s : solicitudes) {
            try {
                m.matricular(s[0], s[1]);
                System.out.println(s[0] + " matriculada en " + s[1]);
            } catch (YaMatriculadoException e) {
                System.out.println("Repetida: " + e.getMessage());
            } catch (MatriculaException e) {               // cualquier otra de la familia
                System.out.println("Rechazada: " + e.getMessage());
            }
        }
    }
}

class MatriculaException extends Exception {
    public MatriculaException(String mensaje) {
        super(mensaje);
    }
}

class YaMatriculadoException extends MatriculaException {
    public YaMatriculadoException(String alumno) {
        super(alumno + " ya está matriculado");
    }
}

class CicloInexistenteException extends MatriculaException {
    public CicloInexistenteException(String ciclo) {
        super("No existe el ciclo " + ciclo);
    }
}

class Matricula {
    private String ultimo = "";

    public void matricular(String alumno, String ciclo) throws MatriculaException {
        if (!ciclo.equals("DAM") && !ciclo.equals("DAW")) {
            throw new CicloInexistenteException(ciclo);
        }
        if (alumno.equals(ultimo)) {
            throw new YaMatriculadoException(alumno);
        }
        ultimo = alumno;
    }
}
```

El método declara `throws MatriculaException`, y eso cubre todas las subclases.

## Encadenar excepciones

A veces capturas una excepción técnica y quieres lanzar otra más significativa para tu aplicación, sin perder la original. Todas las excepciones tienen un constructor que recibe la **causa**:

```java
try {
    int edad = Integer.parseInt(texto);
} catch (NumberFormatException e) {
    throw new DatoInvalidoException("La edad debe ser un número", e);   // e es la causa
}
```

Para eso, tu clase necesita un segundo constructor:

```java
public DatoInvalidoException(String mensaje, Throwable causa) {
    super(mensaje, causa);
}
```

La traza mostrará las dos, con `Caused by:`, y `getCause()` permite recuperar la original.

> **Ojo:** No crees una excepción nueva para cada `if`. Si `IllegalArgumentException` describe bien el problema, úsala. Una excepción propia se justifica cuando alguien va a querer capturarla **por separado**.

> **Moka:** Un buen nombre de excepción cuenta el problema antes de leer el mensaje. `SaldoInsuficienteException` dice más en una palabra que `Exception("error")` en una frase.
