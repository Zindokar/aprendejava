import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'visibilidad-1',
    type: 'code',
    title: 'Lo privado no se toca',
    prompt:
      'Este programa no compila: el `main` intenta usar directamente un atributo y un método privados de `Caja`. Corrige **solo el `main`** para que use los métodos públicos de la clase.\n\n```text\n15\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        Caja caja = new Caja();

        caja.contenido = 10;
        caja.sumar(5);
        System.out.println(caja.contenido);
    }
}

class Caja {
    private int contenido;

    public void meter(int cantidad) {
        if (cantidad > 0) {
            sumar(cantidad);
        }
    }

    public int getContenido() {
        return contenido;
    }

    private void sumar(int cantidad) {
        contenido += cantidad;
    }
}
`,
    hint: 'Usa `caja.meter(10);`, `caja.meter(5);` y `caja.getContenido()`.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        Caja caja = new Caja();

        caja.meter(10);
        caja.meter(5);
        System.out.println(caja.getContenido());
    }
}

class Caja {
    private int contenido;

    public void meter(int cantidad) {
        if (cantidad > 0) {
            sumar(cantidad);
        }
    }

    public int getContenido() {
        return contenido;
    }

    private void sumar(int cantidad) {
        contenido += cantidad;
    }
}
`,
    require: [
      { pattern: 'private\\s+int\\s+contenido', message: 'No cambies la clase: `contenido` debe seguir siendo `private`.' },
      { pattern: 'private\\s+void\\s+sumar', message: 'No cambies la clase: `sumar` debe seguir siendo `private`.' },
    ],
    tests: [{ name: 'Usa la interfaz pública', expected: '15\n' }],
  },
  {
    id: 'visibilidad-2',
    type: 'code',
    title: 'Un ayudante privado',
    prompt:
      'La clase `Validador` repite la misma comprobación en dos métodos. Extráela a un método **privado** `boolean enRango(int valor, int min, int max)` y úsalo en `horaValida` (0–23) y `minutoValido` (0–59).\n\nEl `main` lee una hora y un minuto.\n\nPara la entrada `23 60`:\n\n```text\ntrue\nfalse\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Validador v = new Validador();

        System.out.println(v.horaValida(teclado.nextInt()));
        System.out.println(v.minutoValido(teclado.nextInt()));
    }
}

class Validador {
    public boolean horaValida(int hora) {
        return hora >= 0 && hora <= 23;
    }

    public boolean minutoValido(int minuto) {
        return minuto >= 0 && minuto <= 59;
    }
}
`,
    hint: '`private boolean enRango(int valor, int min, int max) { return valor >= min && valor <= max; }` y `return enRango(hora, 0, 23);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Validador v = new Validador();

        System.out.println(v.horaValida(teclado.nextInt()));
        System.out.println(v.minutoValido(teclado.nextInt()));
    }
}

class Validador {
    public boolean horaValida(int hora) {
        return enRango(hora, 0, 23);
    }

    public boolean minutoValido(int minuto) {
        return enRango(minuto, 0, 59);
    }

    private boolean enRango(int valor, int min, int max) {
        return valor >= min && valor <= max;
    }
}
`,
    require: [
      { pattern: 'private\\s+boolean\\s+enRango\\s*\\(', message: 'Define el método `private boolean enRango(...)`.' },
      { pattern: 'enRango\\s*\\([^)]*\\)[\\s\\S]*enRango\\s*\\([^)]*\\)[\\s\\S]*enRango\\s*\\(', message: 'Usa `enRango` en los dos métodos públicos.' },
    ],
    tests: [
      { name: 'Hora válida, minuto no', stdin: '23 60\n', expected: 'true\nfalse\n' },
      { name: 'Los dos válidos', stdin: '0 0\n', expected: 'true\ntrue\n' },
      { name: 'Hora no válida', stdin: '24 59\n', expected: 'false\ntrue\n' },
      { name: 'Negativos', stdin: '-1 -1\n', expected: 'false\nfalse\n' },
    ],
  },
  {
    id: 'visibilidad-3',
    type: 'quiz',
    title: 'Sin modificador',
    prompt: 'Un método declarado sin ningún modificador de acceso, `void calcular()`, es accesible desde…',
    options: ['Solo su propia clase', 'Las clases de su mismo paquete', 'Cualquier clase del programa', 'Solo las clases que lo importen'],
    answer: 1,
    explanation: 'Es el nivel «de paquete» (package-private): visible dentro del paquete e invisible fuera.',
  },
  {
    id: 'visibilidad-4',
    type: 'quiz',
    title: 'Paquetes y carpetas',
    prompt: 'La clase `Factura` empieza con `package es.tienda.ventas;`. ¿Dónde debe estar su fichero, dentro de la carpeta de código fuente?',
    options: ['`Factura.java`, en la raíz', '`es.tienda.ventas/Factura.java`', '`es/tienda/ventas/Factura.java`', '`ventas/tienda/es/Factura.java`'],
    answer: 2,
    explanation: 'Cada parte del nombre del paquete es una carpeta, en el mismo orden.',
  },
  {
    id: 'visibilidad-5',
    type: 'quiz',
    title: 'Qué necesita import',
    prompt: 'La clase `tienda.Main` usa `tienda.Cesta`, `tienda.modelo.Producto` y `String`. ¿Cuáles necesita importar?',
    options: ['Las tres', 'Solo `tienda.modelo.Producto`', '`tienda.Cesta` y `tienda.modelo.Producto`', 'Ninguna'],
    answer: 1,
    explanation: '`Cesta` está en su mismo paquete y `String` pertenece a `java.lang`, que se importa solo. `tienda.modelo` es otro paquete distinto, aunque su nombre empiece igual.',
  },
  {
    id: 'visibilidad-6',
    type: 'quiz',
    title: 'El mínimo acceso',
    prompt: 'Un método auxiliar solo lo utilizan otros métodos de su misma clase. ¿Qué visibilidad le corresponde?',
    options: ['`public`, por si hace falta más adelante', '`private`', 'Sin modificador', '`protected`'],
    answer: 1,
    explanation: 'Se da siempre el mínimo acceso que funcione. Abrirlo después es fácil; cerrarlo cuando otros ya lo usan, no.',
  },
];
