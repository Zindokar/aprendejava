import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'analizador-1',
    type: 'code',
    title: 'Tu propio analizador de estilo',
    prompt:
      'Escribe un pequeño analizador de estilo, como Checkstyle. Lee código Java línea a línea por la entrada estándar y aplica tres reglas, mostrando cada aviso con el formato `Línea N: mensaje` (una línea puede tener varios avisos; muéstralos en el orden de las reglas):\n\n1. Línea de más de **80** caracteres → `línea demasiado larga (L caracteres)`.\n2. Línea con un **tabulador** → `usa espacios en lugar de tabuladores`.\n3. Línea que termina en espacios → `espacios al final de la línea`.\n\nAl final, `N avisos`.\n\nPara la entrada (la línea 2 empieza con un tabulador y la 3 termina con dos espacios):\n\n```text\npublic class A {\n\tint x;\n    int y;  \n}\n```\n\nLa salida es:\n\n```text\nLínea 2: usa espacios en lugar de tabuladores\nLínea 3: espacios al final de la línea\n2 avisos\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

    }
}
`,
    hint: 'Lleva un contador de líneas y otro de avisos. Para las reglas: `linea.length() > 80`, `linea.contains("\\t")` y `linea.endsWith(" ")`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String linea;
        int numero = 0;
        int avisos = 0;
        while ((linea = in.readLine()) != null) {
            numero++;
            if (linea.length() > 80) {
                System.out.println("Línea " + numero + ": línea demasiado larga (" + linea.length() + " caracteres)");
                avisos++;
            }
            if (linea.contains("\t")) {
                System.out.println("Línea " + numero + ": usa espacios en lugar de tabuladores");
                avisos++;
            }
            if (linea.endsWith(" ")) {
                System.out.println("Línea " + numero + ": espacios al final de la línea");
                avisos++;
            }
        }
        System.out.println(avisos + " avisos");
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'public class A {\n\tint x;\n    int y;  \n}\n', expected: 'Línea 2: usa espacios en lugar de tabuladores\nLínea 3: espacios al final de la línea\n2 avisos\n' },
      { name: 'Línea larga con tabulador', stdin: '\t' + 'x'.repeat(85) + '\n', expected: 'Línea 1: línea demasiado larga (86 caracteres)\nLínea 1: usa espacios en lugar de tabuladores\n2 avisos\n' },
      { name: 'Código limpio', stdin: 'class B {\n}\n', expected: '0 avisos\n' },
    ],
  },
  {
    id: 'analizador-2',
    type: 'code',
    title: 'Corregir los avisos',
    prompt:
      'Un analizador ha marcado tres problemas en este código: **compara textos con `==`**, tiene un **`catch` vacío** y una **variable sin usar** (`temporal`). Corrígelos: usa `equals`, haz que el `catch` muestre `Número no válido: ` seguido del texto, y elimina la variable. El comportamiento con entradas válidas no debe cambiar.\n\nPara la entrada `admin 42`:\n\n```text\nBienvenido, administrador\nEl doble es 84\n```\n\nPara la entrada `ada x`:\n\n```text\nHola, ada\nNúmero no válido: x\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String usuario = teclado.next();
        String texto = teclado.next();
        int temporal = 0;

        if (usuario == "admin") {
            System.out.println("Bienvenido, administrador");
        } else {
            System.out.println("Hola, " + usuario);
        }

        try {
            System.out.println("El doble es " + Integer.parseInt(texto) * 2);
        } catch (NumberFormatException e) {
        }
    }
}
`,
    hint: '`usuario.equals("admin")` y, dentro del `catch`, `System.out.println("Número no válido: " + texto);`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String usuario = teclado.next();
        String texto = teclado.next();

        if (usuario.equals("admin")) {
            System.out.println("Bienvenido, administrador");
        } else {
            System.out.println("Hola, " + usuario);
        }

        try {
            System.out.println("El doble es " + Integer.parseInt(texto) * 2);
        } catch (NumberFormatException e) {
            System.out.println("Número no válido: " + texto);
        }
    }
}
`,
    forbid: [
      { pattern: '\\btemporal\\b', message: 'Elimina la variable sin usar `temporal`.' },
      { pattern: '==\\s*"', message: 'Compara los textos con `equals`.' },
    ],
    tests: [
      { name: 'Administrador', stdin: 'admin 42\n', expected: 'Bienvenido, administrador\nEl doble es 84\n' },
      { name: 'Número no válido', stdin: 'ada x\n', expected: 'Hola, ada\nNúmero no válido: x\n' },
    ],
  },
  {
    id: 'analizador-3',
    type: 'quiz',
    title: 'Estático',
    prompt: '¿Qué caracteriza al análisis **estático** de código?',
    options: ['Que se hace ejecutando el programa', 'Que examina el código sin ejecutarlo', 'Que solo mide el rendimiento', 'Que lo hace el usuario final'],
    answer: 1,
    explanation: 'Las pruebas y los perfiladores son análisis dinámico; los analizadores como PMD o SonarQube, estático.',
  },
  {
    id: 'analizador-4',
    type: 'quiz',
    title: 'Elegir herramienta',
    prompt: 'El equipo quiere que la construcción falle si el código no sigue la guía de estilo de Google. ¿Qué herramienta es la más indicada?',
    options: ['Checkstyle', 'JUnit', 'JaCoCo', 'Git'],
    answer: 0,
    explanation: 'Checkstyle comprueba las convenciones de estilo y puede integrarse en Maven o Gradle.',
  },
  {
    id: 'analizador-5',
    type: 'quiz',
    title: 'Barrera de calidad',
    prompt: '¿Qué es una barrera de calidad (*quality gate*) en SonarQube?',
    options: [
      'Un cortafuegos que protege el servidor',
      'Un conjunto de condiciones que el código debe cumplir (errores, cobertura, duplicación…) para darlo por bueno',
      'Una contraseña para acceder al informe',
      'El número máximo de líneas de un fichero',
    ],
    answer: 1,
    explanation: 'Si no se cumplen, la integración continua puede bloquear la fusión del cambio.',
  },
  {
    id: 'analizador-6',
    type: 'quiz',
    title: 'Falsos positivos',
    prompt: 'El analizador marca un aviso que, tras revisarlo, resulta no ser un problema real. ¿Qué es lo correcto?',
    options: [
      'Desactivar esa regla en todo el proyecto',
      'Suprimir el aviso solo en ese punto, justificándolo con un comentario',
      'Desinstalar el analizador',
      'Cambiar el código aunque empeore',
    ],
    answer: 1,
    explanation: 'La supresión local y justificada deja constancia de la decisión sin perder la regla en el resto del código.',
  },
];
