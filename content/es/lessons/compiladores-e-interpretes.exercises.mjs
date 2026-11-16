import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'compilador-1',
    type: 'code',
    title: 'Un analizador léxico en miniatura',
    prompt:
      'La primera fase de un compilador divide el texto en **tokens**. Escribe un analizador léxico muy simple para expresiones aritméticas: recorre la línea carácter a carácter y muestra cada token en una línea, con su tipo:\n\n- Una secuencia de dígitos seguidos es un `NUMERO`.\n- Una secuencia de letras seguidas es un `IDENT` (identificador).\n- `+ - * / ( ) =` son `OPERADOR`.\n- Los espacios se ignoran.\n\nPara la entrada `total = 12*(precio+3)`:\n\n```text\nIDENT total\nOPERADOR =\nNUMERO 12\nOPERADOR *\nOPERADOR (\nIDENT precio\nOPERADOR +\nNUMERO 3\nOPERADOR )\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linea = teclado.nextLine();

    }
}
`,
    hint: 'Usa un índice `i`. Si `linea.charAt(i)` es dígito, avanza otro índice `j` mientras siga habiendo dígitos y muestra `linea.substring(i, j)`; igual con las letras (`Character.isLetter`). Si es un operador, muéstralo y avanza uno.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String linea = teclado.nextLine();

        int i = 0;
        while (i < linea.length()) {
            char c = linea.charAt(i);
            if (Character.isDigit(c)) {
                int j = i;
                while (j < linea.length() && Character.isDigit(linea.charAt(j))) {
                    j++;
                }
                System.out.println("NUMERO " + linea.substring(i, j));
                i = j;
            } else if (Character.isLetter(c)) {
                int j = i;
                while (j < linea.length() && Character.isLetter(linea.charAt(j))) {
                    j++;
                }
                System.out.println("IDENT " + linea.substring(i, j));
                i = j;
            } else {
                if ("+-*/()=".indexOf(c) >= 0) {
                    System.out.println("OPERADOR " + c);
                }
                i++;
            }
        }
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'total = 12*(precio+3)\n', expected: 'IDENT total\nOPERADOR =\nNUMERO 12\nOPERADOR *\nOPERADOR (\nIDENT precio\nOPERADOR +\nNUMERO 3\nOPERADOR )\n' },
      { name: 'Sin espacios', stdin: 'a=b/250\n', expected: 'IDENT a\nOPERADOR =\nIDENT b\nOPERADOR /\nNUMERO 250\n' },
      { name: 'Solo un número', stdin: '  2025  \n', expected: 'NUMERO 2025\n' },
    ],
  },
  {
    id: 'compilador-2',
    type: 'quiz',
    title: 'Fases del compilador',
    prompt: '¿En qué fase del compilador se detecta el error de `int edad = "veinte";`?',
    options: ['Análisis léxico', 'Análisis sintáctico', 'Análisis semántico', 'Optimización'],
    answer: 2,
    explanation: 'Los tokens y la estructura son correctos; el problema es que los tipos no son compatibles, y eso lo comprueba el análisis semántico.',
  },
  {
    id: 'compilador-3',
    type: 'quiz',
    title: 'Compilar o interpretar',
    prompt: '¿Cuál es una ventaja de un **intérprete** frente a un compilador?',
    options: [
      'El programa se ejecuta más rápido',
      'Se detectan todos los errores antes de ejecutar',
      'El mismo código fuente se ejecuta en cualquier plataforma con intérprete, sin generar ejecutables',
      'No hace falta tener nada instalado para ejecutar',
    ],
    answer: 2,
    explanation: 'A cambio, la ejecución es más lenta y los errores aparecen al llegar a la línea que falla.',
  },
  {
    id: 'compilador-4',
    type: 'quiz',
    title: 'El JIT',
    prompt: '¿Qué hace el compilador JIT de la JVM?',
    options: [
      'Compila el `.java` a `.class`',
      'Traduce a código máquina nativo, durante la ejecución, las partes del bytecode que más se usan',
      'Elimina los objetos que ya no se usan',
      'Comprueba que el bytecode no está manipulado',
    ],
    answer: 1,
    explanation: 'El paso de `.java` a `.class` lo hace `javac`; liberar memoria, el recolector de basura; verificar, el verificador.',
  },
  {
    id: 'compilador-5',
    type: 'quiz',
    title: 'JDK, JRE y JVM',
    prompt: '¿Qué incluye el **JDK** que no incluye el entorno de ejecución (JRE)?',
    options: [
      'La máquina virtual',
      'Las bibliotecas estándar',
      'Las herramientas de desarrollo, como el compilador `javac`',
      'El recolector de basura',
    ],
    answer: 2,
    explanation: 'El JDK es el JRE más las herramientas para crear programas: `javac`, `jar`, `javadoc`, el depurador…',
  },
  {
    id: 'compilador-6',
    type: 'quiz',
    title: 'Memoria en Java',
    prompt: '¿Quién libera la memoria de los objetos que ya no se usan en un programa Java?',
    options: ['El programador, con `delete`', 'El recolector de basura de la JVM', 'El compilador', 'El sistema operativo al apagar el equipo'],
    answer: 1,
    explanation: 'El *garbage collector* libera automáticamente los objetos a los que no apunta ninguna referencia.',
  },
];
