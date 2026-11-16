import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'refactor-1',
    type: 'code',
    title: 'Eliminar el código duplicado',
    prompt:
      'El programa calcula el área de tres habitaciones con el mismo cálculo copiado tres veces. **Refactorízalo** extrayendo un método `static double area(double largo, double ancho)` que se llame tres veces. La salida debe ser **exactamente la misma**.\n\nPara la entrada `4 3 5 2,5 3 3`:\n\n```text\nSalón: 12,00 m²\nCocina: 12,50 m²\nBaño: 9,00 m²\nTotal: 33,50 m²\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double l1 = teclado.nextDouble(), a1 = teclado.nextDouble();
        double l2 = teclado.nextDouble(), a2 = teclado.nextDouble();
        double l3 = teclado.nextDouble(), a3 = teclado.nextDouble();

        double s1 = l1 * a1;
        if (s1 < 0) s1 = 0;
        System.out.printf("Salón: %.2f m²%n", s1);

        double s2 = l2 * a2;
        if (s2 < 0) s2 = 0;
        System.out.printf("Cocina: %.2f m²%n", s2);

        double s3 = l3 * a3;
        if (s3 < 0) s3 = 0;
        System.out.printf("Baño: %.2f m²%n", s3);

        System.out.printf("Total: %.2f m²%n", s1 + s2 + s3);
    }
}
`,
    hint: '`static double area(double largo, double ancho) { double s = largo * ancho; return s < 0 ? 0 : s; }` y en `main`: `double s1 = area(l1, a1);`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        double l1 = teclado.nextDouble(), a1 = teclado.nextDouble();
        double l2 = teclado.nextDouble(), a2 = teclado.nextDouble();
        double l3 = teclado.nextDouble(), a3 = teclado.nextDouble();

        double s1 = area(l1, a1);
        double s2 = area(l2, a2);
        double s3 = area(l3, a3);
        System.out.printf("Salón: %.2f m²%n", s1);
        System.out.printf("Cocina: %.2f m²%n", s2);
        System.out.printf("Baño: %.2f m²%n", s3);
        System.out.printf("Total: %.2f m²%n", s1 + s2 + s3);
    }

    static double area(double largo, double ancho) {
        double superficie = largo * ancho;
        return superficie < 0 ? 0 : superficie;
    }
}
`,
    require: [
      { pattern: 'static\\s+double\\s+area\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)', message: 'Extrae el método `static double area(double largo, double ancho)`.' },
      { pattern: 'area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\([^)]*\\)[\\s\\S]*area\\s*\\(', message: 'Llama a `area` para cada habitación.' },
    ],
    forbid: [{ pattern: 'if\\s*\\(\\s*s[123]\\s*<\\s*0\\s*\\)', message: 'La comprobación del negativo debe estar solo dentro de `area`.' }],
    tests: [
      { name: 'Ejemplo', stdin: '4 3 5 2,5 3 3\n', expected: 'Salón: 12,00 m²\nCocina: 12,50 m²\nBaño: 9,00 m²\nTotal: 33,50 m²\n' },
      { name: 'Con un negativo', stdin: '2 2 -1 4 1 1\n', expected: 'Salón: 4,00 m²\nCocina: 0,00 m²\nBaño: 1,00 m²\nTotal: 5,00 m²\n' },
    ],
  },
  {
    id: 'refactor-2',
    type: 'code',
    title: 'Nombres y números mágicos',
    prompt:
      'Este método calcula el precio final de un billete, pero nadie entiende qué hace. Refactorízalo **sin cambiar su resultado**:\n\n- Renombra el método a `precioBillete` y sus parámetros a `kilometros` y `edad`.\n- Sustituye los números mágicos por las constantes `PRECIO_KM` (0.12), `EDAD_INFANTIL` (12), `EDAD_SENIOR` (65) y `DESCUENTO` (0.5), declaradas `static final`.\n\nPara la entrada `100 8`:\n\n```text\n6,00\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int km = teclado.nextInt();
        int edad = teclado.nextInt();
        System.out.printf("%.2f%n", calc(km, edad));
    }

    static double calc(int a, int b) {
        double r = a * 0.12;
        if (b < 12 || b >= 65) {
            r = r * 0.5;
        }
        return r;
    }
}
`,
    hint: '`static final double PRECIO_KM = 0.12;` y así con las demás. Recuerda cambiar también la llamada en `main`.',
    solution: java`
import java.util.Scanner;

public class Main {
    static final double PRECIO_KM = 0.12;
    static final int EDAD_INFANTIL = 12;
    static final int EDAD_SENIOR = 65;
    static final double DESCUENTO = 0.5;

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int km = teclado.nextInt();
        int edad = teclado.nextInt();
        System.out.printf("%.2f%n", precioBillete(km, edad));
    }

    static double precioBillete(int kilometros, int edad) {
        double precio = kilometros * PRECIO_KM;
        if (edad < EDAD_INFANTIL || edad >= EDAD_SENIOR) {
            precio = precio * DESCUENTO;
        }
        return precio;
    }
}
`,
    require: [
      { pattern: 'static\\s+double\\s+precioBillete\\s*\\(\\s*int\\s+kilometros\\s*,\\s*int\\s+edad\\s*\\)', message: 'Renombra el método a `precioBillete(int kilometros, int edad)`.' },
      { pattern: 'static\\s+final\\s+double\\s+PRECIO_KM', message: 'Declara la constante `PRECIO_KM`.' },
      { pattern: 'static\\s+final\\s+int\\s+EDAD_INFANTIL', message: 'Declara la constante `EDAD_INFANTIL`.' },
      { pattern: 'static\\s+final\\s+int\\s+EDAD_SENIOR', message: 'Declara la constante `EDAD_SENIOR`.' },
      { pattern: 'static\\s+final\\s+double\\s+DESCUENTO', message: 'Declara la constante `DESCUENTO`.' },
    ],
    forbid: [{ pattern: 'precioBillete\\s*\\([^)]*\\)\\s*\\{[^}]*(0\\.12|0\\.5|\\b12\\b|\\b65\\b)', message: 'Dentro del método no deben quedar números mágicos: usa las constantes.' }],
    tests: [
      { name: 'Infantil', stdin: '100 8\n', expected: '6,00\n' },
      { name: 'Adulto', stdin: '250 30\n', expected: '30,00\n' },
      { name: 'Senior en el límite', stdin: '50 65\n', expected: '3,00\n' },
      { name: 'Límite infantil', stdin: '10 12\n', expected: '1,20\n' },
    ],
  },
  {
    id: 'refactor-3',
    type: 'quiz',
    title: 'Qué es refactorizar',
    prompt: '¿Cuál de estos cambios es una refactorización?',
    options: [
      'Corregir un cálculo que daba un resultado erróneo',
      'Añadir la opción de exportar a PDF',
      'Dividir un método largo en tres métodos más pequeños, sin cambiar lo que hace',
      'Cambiar el color de los botones a petición del cliente',
    ],
    answer: 2,
    explanation: 'Refactorizar mejora la estructura sin alterar el comportamiento observable.',
  },
  {
    id: 'refactor-4',
    type: 'quiz',
    title: 'Identificar el mal olor',
    prompt: 'En una clase aparece `if (tipo == 3) { precio = precio * 0.85; }`. ¿Qué malos olores se detectan?',
    options: ['Código muerto', 'Números mágicos', 'Clase grande', 'Generalidad especulativa'],
    answer: 1,
    explanation: '¿Qué es el tipo 3? ¿Qué es 0,85? Deberían ser constantes con nombre, o un `enum`.',
  },
  {
    id: 'refactor-5',
    type: 'quiz',
    title: 'La red de seguridad',
    prompt: '¿Qué es imprescindible tener antes de refactorizar un código?',
    options: ['Un diagrama UML', 'Pruebas automáticas que pasen', 'Permiso del cliente', 'Una copia impresa del código'],
    answer: 1,
    explanation: 'Las pruebas confirman que el comportamiento no ha cambiado después de cada paso.',
  },
  {
    id: 'refactor-6',
    type: 'quiz',
    title: 'Deuda técnica',
    prompt: '¿Qué es la deuda técnica?',
    options: [
      'El dinero que se debe a los proveedores de software',
      'El coste futuro de los atajos y malas soluciones tomados para ir más rápido, que encarecen cada cambio',
      'Las licencias pendientes de pagar',
      'El tiempo que falta para terminar el proyecto',
    ],
    answer: 1,
    explanation: 'Como una deuda, genera intereses hasta que se «paga» refactorizando.',
  },
];
