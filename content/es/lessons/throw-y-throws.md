Hasta ahora las excepciones las lanzaba Java: al dividir entre cero, al salirte de un array. Pero tus propios métodos también pueden detectar situaciones imposibles y **avisar** lanzando una excepción. Es la forma correcta de decir «con estos datos no puedo hacer mi trabajo».

## El problema de los valores especiales

¿Qué debería hacer este método si le piden retirar más dinero del que hay?

```java
public void retirar(double cantidad) {
    if (cantidad > saldo) {
        // ¿qué hago aquí?
    }
    saldo -= cantidad;
}
```

Opciones que has usado hasta ahora: no hacer nada (y que nadie se entere), imprimir un mensaje (pero el método no debería decidir cómo se informa al usuario), o devolver `false` (y confiar en que quien llama lo compruebe). Ninguna es buena para un error de verdad. Una excepción, en cambio, **no se puede ignorar sin querer**: si nadie la trata, el programa se detiene y señala el sitio.

## throw

La sentencia **`throw`** lanza una excepción. Se crea el objeto con `new`, normalmente con un mensaje, y se lanza:

```java-run
public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta(100);
        c.retirar(30);
        System.out.println("Saldo: " + c.getSaldo());

        c.retirar(500);
        System.out.println("Esta línea no se ejecuta");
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

    public void retirar(double cantidad) {
        if (cantidad <= 0) {
            throw new IllegalArgumentException("La cantidad debe ser positiva");
        }
        if (cantidad > saldo) {
            throw new IllegalStateException("Saldo insuficiente: hay " + saldo);
        }
        saldo -= cantidad;
    }
}
```

`throw` funciona como un `return` de emergencia: el método termina en ese punto y la excepción sube a quien lo llamó, que puede capturarla:

```java-run
public class Main {
    public static void main(String[] args) {
        Cuenta c = new Cuenta(100);
        double[] intentos = { 30, -5, 500, 70 };

        for (double cantidad : intentos) {
            try {
                c.retirar(cantidad);
                System.out.println("Retirados " + cantidad + ", quedan " + c.getSaldo());
            } catch (IllegalArgumentException | IllegalStateException e) {
                System.out.println("No se pudo: " + e.getMessage());
            }
        }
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

    public void retirar(double cantidad) {
        if (cantidad <= 0) {
            throw new IllegalArgumentException("la cantidad debe ser positiva");
        }
        if (cantidad > saldo) {
            throw new IllegalStateException("saldo insuficiente");
        }
        saldo -= cantidad;
    }
}
```

Fíjate en el reparto de papeles: `Cuenta` **detecta** el problema y lo comunica; el `main` **decide** qué hacer con él. Cada uno hace lo que le corresponde.

## Excepciones estándar para lanzar

No hace falta inventar clases nuevas para los casos típicos. Java trae excepciones unchecked pensadas para lanzarlas tú:

| Excepción | Cuándo lanzarla |
| --- | --- |
| `IllegalArgumentException` | Un parámetro tiene un valor no válido (edad negativa, mes 13) |
| `IllegalStateException` | El objeto no está en un estado en que se pueda hacer eso (retirar de una cuenta cerrada) |
| `NullPointerException` | Un parámetro es `null` y no debería (`Objects.requireNonNull` lo hace por ti) |
| `UnsupportedOperationException` | La operación no está disponible en esta clase |

## Validar en el constructor

En la UT6 el constructor corregía los datos imposibles (un precio negativo pasaba a 0). Con excepciones hay una alternativa mejor: **negarse a crear el objeto**.

```java-run
public class Main {
    public static void main(String[] args) {
        Fecha buena = new Fecha(15, 3);
        System.out.println("Creada: " + buena);

        Fecha mala = new Fecha(31, 13);
        System.out.println("Creada: " + mala);
    }
}

class Fecha {
    private int dia;
    private int mes;

    public Fecha(int dia, int mes) {
        if (mes < 1 || mes > 12) {
            throw new IllegalArgumentException("Mes no válido: " + mes);
        }
        if (dia < 1 || dia > 31) {
            throw new IllegalArgumentException("Día no válido: " + dia);
        }
        this.dia = dia;
        this.mes = mes;
    }

    @Override
    public String toString() {
        return dia + "/" + mes;
    }
}
```

Si el constructor lanza una excepción, el objeto **no llega a existir**. Así es imposible tener una fecha del mes 13 circulando por el programa.

## throws

Cuando un método puede lanzar una excepción **checked** y no la captura, debe **declararlo** en su cabecera con **`throws`**. Es la segunda opción que tenías frente a una checked: en vez de tratarla, pasársela a quien te llama.

```java-run
public class Main {
    public static void main(String[] args) {
        try {
            cuentaAtras(3);
        } catch (InterruptedException e) {
            System.out.println("Cuenta atrás interrumpida");
        }
    }

    static void cuentaAtras(int desde) throws InterruptedException {
        for (int i = desde; i > 0; i--) {
            System.out.println(i);
            Thread.sleep(200);          // puede lanzar InterruptedException
        }
        System.out.println("¡Despegue!");
    }
}
```

`cuentaAtras` no sabe qué hacer si la interrumpen, así que lo declara con `throws InterruptedException` y deja la decisión a `main`. Ahora es `main` quien está obligado a capturarla (o a declararla también).

No confundas las dos palabras:

| | `throw` | `throws` |
| --- | --- | --- |
| Qué es | Una **sentencia** | Parte de la **cabecera** de un método |
| Qué hace | Lanza una excepción, ahora | Avisa de que el método puede lanzarla |
| Va seguida de | Un objeto: `throw new X(...)` | Uno o varios tipos: `throws X, Y` |

Las excepciones unchecked también se pueden poner en `throws` para documentarlas, pero no es obligatorio.

## Capturar o propagar

Ante una excepción checked, la pregunta es: **¿sé arreglarlo aquí?**

- Si sí (pedir otro dato, usar un valor por defecto, reintentar), **captúrala**.
- Si no, **propágala** con `throws` hasta un nivel que sepa qué hacer, normalmente cerca de la interfaz con el usuario.

Lo que no debes hacer es capturarla solo para que el compilador se calle.

> **Ojo:** `throw` necesita un objeto: `throw new IllegalArgumentException(...)`. Escribir `throw IllegalArgumentException;`, sin `new`, no compila.

> **Moka:** Lanza pronto, captura tarde. Detecta el problema en cuanto aparece, y trátalo donde de verdad sepas qué hacer.
