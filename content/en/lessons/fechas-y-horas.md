Almost any application works with dates: a user's date of birth, the due date of an invoice, the days left before an exam. Working it out by hand is a nightmare (months of different lengths, leap years...), so Java comes with a whole package for it: **`java.time`**.

## The main classes

| Class | Represents | Example |
| --- | --- | --- |
| `LocalDate` | A date, without a time | 2025-03-15 |
| `LocalTime` | A time, without a date | 09:30 |
| `LocalDateTime` | Date and time | 2025-03-15T09:30 |
| `Period` | An interval in years, months and days | 2 years, 3 months and 5 days |
| `Duration` | An interval in hours, minutes and seconds | 1 hour and 45 minutes |

All of them have to be imported: `import java.time.LocalDate;`.

## Creating dates

These classes have no public constructors: their objects are created with static **factory methods**.

```java-run
import java.time.LocalDate;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalDate today = LocalDate.now();                  // the current date
        LocalDate christmas = LocalDate.of(2025, 12, 25);   // year, month, day
        LocalTime start = LocalTime.of(8, 30);              // hour, minutes

        System.out.println(today);
        System.out.println(christmas);
        System.out.println(start);
    }
}
```

When printed they come out in ISO format: `year-month-day`. If the data doesn't form a real date (`LocalDate.of(2025, 2, 30)`), the program stops with a `DateTimeException`.

## Querying a date

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2024, 2, 29);

        System.out.println(date.getYear());
        System.out.println(date.getMonthValue());
        System.out.println(date.getDayOfMonth());
        System.out.println(date.getDayOfWeek());
        System.out.println(date.getDayOfYear());
        System.out.println(date.isLeapYear());
        System.out.println(date.lengthOfMonth());
    }
}
```

`getDayOfWeek()` returns the day of the week in uppercase (`THURSDAY`): it is an enumerated type, which you'll meet later.

## Adding and subtracting: immutable dates

The `plus...` and `minus...` methods add or subtract days, weeks, months or years, and they take care of month and year changes by themselves:

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate start = LocalDate.of(2025, 1, 31);

        System.out.println(start.plusDays(1));
        System.out.println(start.plusWeeks(2));
        System.out.println(start.plusMonths(1));
        System.out.println(start.minusYears(10));

        System.out.println(start);
    }
}
```

Two details. One: adding a month to 31 January gives **28 February**, the last valid day. And two: the last line shows that `start` **hasn't changed**. Just like `String`s, `java.time` objects are **immutable**: the methods return a new date.

> **Watch out:** `date.plusDays(7);` on its own does nothing. You have to store the result: `date = date.plusDays(7);`

## Comparing dates

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate delivery = LocalDate.of(2025, 5, 20);
        LocalDate deadline = LocalDate.of(2025, 5, 15);

        System.out.println(delivery.isAfter(deadline));
        System.out.println(delivery.isBefore(deadline));
        System.out.println(delivery.equals(deadline));

        if (delivery.isAfter(deadline)) {
            System.out.println("Handed in late");
        }
    }
}
```

Since they are objects, equality is checked with `equals`, not with `==`.

## How much time there is between two dates

There are two ways, depending on what you need:

- `ChronoUnit.DAYS.between(a, b)` returns the **total** number of days (or months, years...) as a number.
- `Period.between(a, b)` returns the interval **broken down** into years, months and days.

```java-run
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        LocalDate birth = LocalDate.of(2006, 9, 12);
        LocalDate date = LocalDate.of(2025, 3, 15);

        long days = ChronoUnit.DAYS.between(birth, date);
        System.out.println("Days lived: " + days);

        Period age = Period.between(birth, date);
        System.out.println(age.getYears() + " years, " + age.getMonths() + " months and " + age.getDays() + " days");
    }
}
```

## Times

`LocalTime` works the same way, with hours, minutes and seconds:

```java-run
import java.time.Duration;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime start = LocalTime.of(8, 30);
        LocalTime end = start.plusMinutes(55);

        System.out.println(end);
        System.out.println(end.isAfter(LocalTime.of(9, 0)));

        Duration lesson = Duration.between(start, LocalTime.of(14, 15));
        System.out.println(lesson.toMinutes() + " minutes");
    }
}
```

## Formatting and reading dates

The ISO format is not the one people write day to day in many countries. A **`DateTimeFormatter`** describes the format with a pattern: `dd` is the day, `MM` the month, `yyyy` the year, `HH` the hour and `mm` the minutes.

```java-run
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        DateTimeFormatter format = DateTimeFormatter.ofPattern("dd/MM/yyyy");

        LocalDate date = LocalDate.of(2025, 3, 5);
        System.out.println(date.format(format));                  // from date to text

        LocalDate read = LocalDate.parse("24/12/2025", format);   // from text to date
        System.out.println(read.plusDays(1));
    }
}
```

Be careful with uppercase in the pattern: `MM` is the month and `mm` is the minutes.

> **Moka:** Never try to calculate dates with home-made arithmetic ("a month is 30 days"). The calendar is full of traps and `java.time` already knows them all.
