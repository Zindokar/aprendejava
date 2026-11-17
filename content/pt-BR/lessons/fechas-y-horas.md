Quase qualquer aplicação trabalha com datas: a de nascimento de um usuário, o vencimento de uma fatura, os dias que faltam para uma prova. Calcular isso à mão é um pesadelo (meses de durações diferentes, anos bissextos...), então Java traz um pacote inteiro para isso: **`java.time`**.

## As classes principais

| Classe | Representa | Exemplo |
| --- | --- | --- |
| `LocalDate` | Uma data, sem hora | 2025-03-15 |
| `LocalTime` | Uma hora, sem data | 09:30 |
| `LocalDateTime` | Data e hora | 2025-03-15T09:30 |
| `Period` | Um intervalo em anos, meses e dias | 2 anos, 3 meses e 5 dias |
| `Duration` | Um intervalo em horas, minutos e segundos | 1 hora e 45 minutos |

Todas precisam ser importadas: `import java.time.LocalDate;`.

## Criar datas

Essas classes não têm construtores públicos: seus objetos são criados com **métodos de fábrica** estáticos.

```java-run
import java.time.LocalDate;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalDate hoje = LocalDate.now();                 // a data atual
        LocalDate natal = LocalDate.of(2025, 12, 25);     // ano, mês, dia
        LocalTime entrada = LocalTime.of(8, 30);          // hora, minutos

        System.out.println(hoje);
        System.out.println(natal);
        System.out.println(entrada);
    }
}
```

Ao imprimi-las, elas saem no formato ISO: `ano-mês-dia`. Se os dados não formarem uma data real (`LocalDate.of(2025, 2, 30)`), o programa para com uma `DateTimeException`.

## Consultar uma data

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate data = LocalDate.of(2024, 2, 29);

        System.out.println(data.getYear());
        System.out.println(data.getMonthValue());
        System.out.println(data.getDayOfMonth());
        System.out.println(data.getDayOfWeek());
        System.out.println(data.getDayOfYear());
        System.out.println(data.isLeapYear());
        System.out.println(data.lengthOfMonth());
    }
}
```

`getDayOfWeek()` devolve o dia da semana em inglês e em maiúsculas (`THURSDAY`): é um tipo enumerado, que você vai conhecer mais adiante.

## Somar e subtrair: datas imutáveis

Os métodos `plus...` e `minus...` somam ou subtraem dias, semanas, meses ou anos, e cuidam sozinhos das mudanças de mês e de ano:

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

Dois detalhes. Um: somar um mês a 31 de janeiro dá **28 de fevereiro**, o último dia válido. E dois: a última linha demonstra que `inicio` **não mudou**. Assim como as `String`, os objetos de `java.time` são **imutáveis**: os métodos devolvem uma data nova.

> **Atenção:** `data.plusDays(7);` sozinho não faz nada. É preciso guardar o resultado: `data = data.plusDays(7);`

## Comparar datas

```java-run
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate entrega = LocalDate.of(2025, 5, 20);
        LocalDate prazo = LocalDate.of(2025, 5, 15);

        System.out.println(entrega.isAfter(prazo));
        System.out.println(entrega.isBefore(prazo));
        System.out.println(entrega.equals(prazo));

        if (entrega.isAfter(prazo)) {
            System.out.println("Entregue fora do prazo");
        }
    }
}
```

Como são objetos, a igualdade é verificada com `equals`, não com `==`.

## Quanto tempo há entre duas datas

Há duas formas, conforme o que você precisar:

- `ChronoUnit.DAYS.between(a, b)` devolve o **total** de dias (ou de meses, anos...) como um número.
- `Period.between(a, b)` devolve o intervalo **detalhado** em anos, meses e dias.

```java-run
import java.time.LocalDate;
import java.time.Period;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        LocalDate nascimento = LocalDate.of(2006, 9, 12);
        LocalDate data = LocalDate.of(2025, 3, 15);

        long dias = ChronoUnit.DAYS.between(nascimento, data);
        System.out.println("Dias vividos: " + dias);

        Period idade = Period.between(nascimento, data);
        System.out.println(idade.getYears() + " anos, " + idade.getMonths() + " meses e " + idade.getDays() + " dias");
    }
}
```

## Horas

`LocalTime` funciona do mesmo jeito, com horas, minutos e segundos:

```java-run
import java.time.Duration;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime inicio = LocalTime.of(8, 30);
        LocalTime fim = inicio.plusMinutes(55);

        System.out.println(fim);
        System.out.println(fim.isAfter(LocalTime.of(9, 0)));

        Duration aula = Duration.between(inicio, LocalTime.of(14, 15));
        System.out.println(aula.toMinutes() + " minutos");
    }
}
```

## Formatar e ler datas

O formato ISO não é o que usamos no Brasil. Um **`DateTimeFormatter`** descreve o formato com um padrão: `dd` é o dia, `MM` o mês, `yyyy` o ano, `HH` a hora e `mm` os minutos.

```java-run
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        DateTimeFormatter formato = DateTimeFormatter.ofPattern("dd/MM/yyyy");

        LocalDate data = LocalDate.of(2025, 3, 5);
        System.out.println(data.format(formato));                   // de data para texto

        LocalDate lida = LocalDate.parse("24/12/2025", formato);    // de texto para data
        System.out.println(lida.plusDays(1));
    }
}
```

Cuidado com as maiúsculas do padrão: `MM` é o mês e `mm` são os minutos.

> **Moka:** Nunca tente calcular datas com aritmética caseira («um mês são 30 dias»). O calendário está cheio de armadilhas e o `java.time` já conhece todas.
