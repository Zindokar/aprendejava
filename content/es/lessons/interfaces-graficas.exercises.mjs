import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'gui-1',
    type: 'code',
    title: 'Registrar oyentes',
    prompt:
      'Este programa imita cómo funciona un botón de Swing, sin pantalla: la clase `Boton` guarda una lista de oyentes y, al llamar a `pulsar()`, avisa a todos. Completa los dos métodos de `Boton` y, en el `main`, registra con **lambdas** dos oyentes: uno que imprima `Guardando...` y otro que cuente las pulsaciones en el contador.\n\nPara la entrada `3` (pulsaciones):\n\n```text\nGuardando...\nGuardando...\nGuardando...\nPulsado 3 veces\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int veces = teclado.nextInt();
        int[] contador = { 0 };

        Boton guardar = new Boton("Guardar");
        // Registra aquí los dos oyentes

        for (int i = 0; i < veces; i++) {
            guardar.pulsar();
        }
        System.out.println("Pulsado " + contador[0] + " veces");
    }
}

interface OyenteAccion {
    void accionRealizada(String origen);
}

class Boton {
    private String texto;
    private List<OyenteAccion> oyentes = new ArrayList<>();

    Boton(String texto) {
        this.texto = texto;
    }

    void anadirOyente(OyenteAccion o) {
        // Completa
    }

    void pulsar() {
        // Completa: avisa a todos los oyentes, pasándoles el texto del botón
    }
}
`,
    hint: '`anadirOyente` hace `oyentes.add(o);` y `pulsar` recorre la lista llamando a `o.accionRealizada(texto)`. En el `main`: `guardar.anadirOyente(origen -> System.out.println("Guardando..."));` y `guardar.anadirOyente(origen -> contador[0]++);`',
    solution: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int veces = teclado.nextInt();
        int[] contador = { 0 };

        Boton guardar = new Boton("Guardar");
        guardar.anadirOyente(origen -> System.out.println("Guardando..."));
        guardar.anadirOyente(origen -> contador[0]++);

        for (int i = 0; i < veces; i++) {
            guardar.pulsar();
        }
        System.out.println("Pulsado " + contador[0] + " veces");
    }
}

interface OyenteAccion {
    void accionRealizada(String origen);
}

class Boton {
    private String texto;
    private List<OyenteAccion> oyentes = new ArrayList<>();

    Boton(String texto) {
        this.texto = texto;
    }

    void anadirOyente(OyenteAccion o) {
        oyentes.add(o);
    }

    void pulsar() {
        for (OyenteAccion o : oyentes) {
            o.accionRealizada(texto);
        }
    }
}
`,
    require: [{ pattern: 'anadirOyente\\s*\\([^)]*->[\\s\\S]*anadirOyente\\s*\\([^)]*->', message: 'Registra los dos oyentes con lambdas.' }],
    tests: [
      { name: 'Tres pulsaciones', stdin: '3\n', expected: 'Guardando...\nGuardando...\nGuardando...\nPulsado 3 veces\n' },
      { name: 'Ninguna', stdin: '0\n', expected: 'Pulsado 0 veces\n' },
    ],
  },
  {
    id: 'gui-2',
    type: 'code',
    title: 'El modelo de una calculadora',
    prompt:
      'Antes de dibujar una calculadora hay que tener su **modelo**, sin nada de interfaz. Completa la clase `Calculadora`, que recibe las teclas una a una con `pulsar(String tecla)`:\n\n- Una cifra (`0`-`9`) se añade al número que se está escribiendo.\n- `+` o `-` guarda la operación pendiente.\n- `=` aplica la operación pendiente.\n- `C` lo borra todo.\n\n`getPantalla()` devuelve lo que mostraría la pantalla: el número que se escribe o el último resultado (`0` al empezar).\n\nEl `main` simula las pulsaciones de la entrada y muestra la pantalla tras cada `=`.\n\nPara la entrada `1 2 + 3 0 = - 2 =`:\n\n```text\n42\n40\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Calculadora calc = new Calculadora();
        while (teclado.hasNext()) {
            String tecla = teclado.next();
            calc.pulsar(tecla);
            if (tecla.equals("=")) {
                System.out.println(calc.getPantalla());
            }
        }
    }
}

class Calculadora {
    private long acumulado = 0;     // resultado hasta ahora
    private String escrito = "";    // número que se está escribiendo
    private char pendiente = ' ';   // operación pendiente: '+', '-' o ' '

    void pulsar(String tecla) {
        // Completa
    }

    String getPantalla() {
        return escrito.isEmpty() ? String.valueOf(acumulado) : escrito;
    }
}
`,
    hint: 'Escribe un método privado `aplicar()` que, si hay algo escrito, combine `acumulado` con ese número según `pendiente` (si no hay operación, el número pasa a ser el acumulado) y vacíe `escrito`. Llámalo al pulsar `+`, `-` o `=`.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Calculadora calc = new Calculadora();
        while (teclado.hasNext()) {
            String tecla = teclado.next();
            calc.pulsar(tecla);
            if (tecla.equals("=")) {
                System.out.println(calc.getPantalla());
            }
        }
    }
}

class Calculadora {
    private long acumulado = 0;
    private String escrito = "";
    private char pendiente = ' ';

    void pulsar(String tecla) {
        char c = tecla.charAt(0);
        if (Character.isDigit(c)) {
            escrito += c;
        } else if (c == '+' || c == '-') {
            aplicar();
            pendiente = c;
        } else if (c == '=') {
            aplicar();
            pendiente = ' ';
        } else if (c == 'C') {
            acumulado = 0;
            escrito = "";
            pendiente = ' ';
        }
    }

    private void aplicar() {
        if (escrito.isEmpty()) {
            return;
        }
        long n = Long.parseLong(escrito);
        if (pendiente == '+') {
            acumulado += n;
        } else if (pendiente == '-') {
            acumulado -= n;
        } else {
            acumulado = n;
        }
        escrito = "";
    }

    String getPantalla() {
        return escrito.isEmpty() ? String.valueOf(acumulado) : escrito;
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: '1 2 + 3 0 = - 2 =\n', expected: '42\n40\n' },
      { name: 'Borrar', stdin: '9 + 1 = C 5 =\n', expected: '10\n5\n' },
      { name: 'Encadenadas', stdin: '1 0 0 - 1 + 1 0 =\n', expected: '109\n' },
      { name: 'Resultado negativo', stdin: '3 - 1 0 =\n', expected: '-7\n' },
    ],
  },
  {
    id: 'gui-3',
    type: 'quiz',
    title: 'Dirigido por eventos',
    prompt: '¿Qué caracteriza a un programa con interfaz gráfica frente a uno de consola?',
    options: [
      'Que se ejecuta más rápido',
      'Que monta la interfaz y espera a que el usuario genere eventos, a los que reacciona',
      'Que no necesita método `main`',
      'Que no puede leer ficheros',
    ],
    answer: 1,
    explanation: 'Es programación dirigida por eventos: el orden de ejecución lo marcan las acciones del usuario.',
  },
  {
    id: 'gui-4',
    type: 'quiz',
    title: 'Reaccionar a un botón',
    prompt: '¿Cómo se indica qué debe ocurrir al pulsar un `JButton`?',
    options: [
      'Sobrescribiendo el método `click()` de `JButton`',
      'Registrando un `ActionListener` con `addActionListener`',
      'Con un bucle que comprueba si el botón está pulsado',
      'Llamando a `boton.setVisible(true)`',
    ],
    answer: 1,
    explanation: 'Se registra un oyente; Swing llama a su `actionPerformed` cada vez que se pulsa. Con una lambda: `boton.addActionListener(e -> ...)`.',
  },
  {
    id: 'gui-5',
    type: 'quiz',
    title: 'Layouts',
    prompt: '¿Qué gestor de distribución coloca los componentes en una cuadrícula de celdas del mismo tamaño, como el teclado de una calculadora?',
    options: ['`FlowLayout`', '`BorderLayout`', '`GridLayout`', '`BoxLayout`'],
    answer: 2,
    explanation: '`new GridLayout(filas, columnas)` reparte el espacio en celdas iguales.',
  },
  {
    id: 'gui-6',
    type: 'quiz',
    title: 'Dónde va la lógica',
    prompt: '¿Dónde debería estar el cálculo de los intereses en una aplicación bancaria con interfaz gráfica?',
    options: [
      'Dentro del `actionPerformed` del botón «Calcular»',
      'En una clase del modelo, sin nada de Swing, a la que llama el oyente',
      'En el método `main`',
      'En el constructor de la ventana',
    ],
    answer: 1,
    explanation: 'Separar el modelo de la vista permite probarlo sin pantalla y cambiar la interfaz sin tocar la lógica.',
  },
];
