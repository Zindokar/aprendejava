Casi cualquier aplicación trabaja con fechas: la de nacimiento de un usuario, el vencimiento de una factura, los días que faltan para un examen. Calcularlo a mano es una pesadilla (meses de distinta duración, años bisiestos...), así que Java trae un paquete entero para ello: **`java.time`**.

## Las clases principales

| Clase | Representa | Ejemplo |
| --- | --- | --- |
| `LocalDate` | Una fecha, sin hora | 2025-03-15 |
| `LocalTime` | Una hora, sin fecha | 09:30 |
| `LocalDateTime` | Fecha y hora | 2025-03-15T09:30 |
| `Period` | Un intervalo en años, meses y días | 2 años, 3 meses y 5 días |
| `Duration` | Un intervalo en horas, minutos y segundos | 1 hora y 45 minutos |

Todas hay que importarlas: `import java.time.LocalDate;`.

## Crear fechas

Estas clases no tienen constructores públicos: sus objetos se crean con **métodos de fábrica** estáticos.

```java-run
import java.time.LocalDate;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalDate hoy = LocalDate.now();                  // la fecha actual
        LocalDate navidad = LocalDate.of(2025, 12, 25);   // año, mes, día
        LocalTime entrada = LocalTime.of(8, 30);          // hora, minutos

        System.out.println(hoy);
        System.out.println(navidad);
        System.out.println(entrada);
    }
}
```

Al imprimirlas salen en formato ISO: `año-mes-día`. Si los datos no forman una fecha real (`LocalDate.of(2025, 2, 30)`), el programa se detiene con una `DateTimeException`.

## Consultar una fecha

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate fecha = LocalDate.of(2024, 2, 29);

        System.out.println(fecha.getYear());
        System.out.println(fecha.getMonthValue());
        System.out.println(fecha.getDayOfMonth());
        System.out.println(fecha.getDayOfWeek());
        System.out.println(fecha.getDayOfYear());
        System.out.println(fecha.isLeapYear());
        System.out.println(fecha.lengthOfMonth());
    }
}
```

`getDayOfWeek()` devuelve el día de la semana en inglés y en mayúsculas (`THURSDAY`): es un tipo enumerado, que conocerás más adelante.

## Sumar y restar: fechas inmutables

Los métodos `plus...` y `minus...` suman o restan días, semanas, meses o años, y se ocupan ellos solos de los cambios de mes y de año:

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate inicio = LocalDate.of(2025, 1, 31);

        System.out.println(inicio.plusDays(1));
        System.out.println(inicio.plusWeeks(2));
        System.out.println(inicio.plusMonths(1));
        System.out.println(inicio.minusYears(10));

        System.out.println(inicio);
    }
}
```

Dos detalles. Uno: sumar un mes al 31 de enero da el **28 de febrero**, el último día válido. Y dos: la última línea demuestra que `inicio` **no ha cambiado**. Igual que los `String`, los objetos de `java.time` son **inmutables**: los métodos devuelven una fecha nueva.

> **Ojo:** `fecha.plusDays(7);` suelto no hace nada. Hay que guardar el resultado: `fecha = fecha.plusDays(7);`

## Comparar fechas

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate entrega = LocalDate.of(2025, 5, 20);
        LocalDate limite = LocalDate.of(2025, 5, 15);

        System.out.println(entrega.isAfter(limite));
        System.out.println(entrega.isBefore(limite));
        System.out.println(entrega.equals(limite));

        if (entrega.isAfter(limite)) {
            System.out.println("Entregado fuera de plazo");
        }
    }
}
```

Como son objetos, la igualdad se comprueba con `equals`, no con `==`.

## Cuánto tiempo hay entre dos fechas

Hay dos formas, según lo que necesites:

- `ChronoUnit.DAYS.between(a, b)` devuelve el **total** de días (o de meses, años...) como un número.
- `Period.between(a, b)` devuelve el intervalo **desglosado** en años, meses y días.

```java-run
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        LocalDate nacimiento = LocalDate.of(2006, 9, 12);
        LocalDate fecha = LocalDate.of(2025, 3, 15);

        long dias = ChronoUnit.DAYS.between(nacimiento, fecha);
        System.out.println("Días vividos: " + dias);

        Period edad = Period.between(nacimiento, fecha);
        System.out.println(edad.getYears() + " años, " + edad.getMonths() + " meses y " + edad.getDays() + " días");
    }
}
```

## Horas

`LocalTime` funciona igual, con horas, minutos y segundos:

```java-run
import java.time.Duration;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime inicio = LocalTime.of(8, 30);
        LocalTime fin = inicio.plusMinutes(55);

        System.out.println(fin);
        System.out.println(fin.isAfter(LocalTime.of(9, 0)));

        Duration clase = Duration.between(inicio, LocalTime.of(14, 15));
        System.out.println(clase.toMinutes() + " minutos");
    }
}
```

## Dar formato y leer fechas

El formato ISO no es el que usamos en España. Un **`DateTimeFormatter`** describe el formato con un patrón: `dd` es el día, `MM` el mes, `yyyy` el año, `HH` la hora y `mm` los minutos.

```java-run
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        DateTimeFormatter formato = DateTimeFormatter.ofPattern("dd/MM/yyyy");

        LocalDate fecha = LocalDate.of(2025, 3, 5);
        System.out.println(fecha.format(formato));            // de fecha a texto

        LocalDate leida = LocalDate.parse("24/12/2025", formato);   // de texto a fecha
        System.out.println(leida.plusDays(1));
    }
}
```

Cuidado con las mayúsculas del patrón: `MM` es el mes y `mm` son los minutos.

> **Moka:** No intentes nunca calcular fechas con aritmética casera («un mes son 30 días»). El calendario está lleno de trampas y `java.time` ya se las sabe todas.
