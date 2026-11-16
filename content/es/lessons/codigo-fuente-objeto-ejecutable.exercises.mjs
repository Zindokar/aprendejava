import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'codigo-1',
    type: 'code',
    title: '¿Dónde me ejecuto?',
    prompt:
      'Escribe un programa que muestre, a partir de las propiedades del sistema, el **nombre del sistema operativo** (`os.name`) y si la **versión principal de Java** es 17 o posterior. La versión principal es lo que hay antes del primer punto en `java.version` (por ejemplo, `21` en `21.0.13`).\n\nEn este playground, la salida es:\n\n```text\nSistema: Linux\n¿Java 17 o posterior? true\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: '`System.getProperty("os.name")`. Para la versión: `String v = System.getProperty("java.version"); v.split("\\\\.")[0]`, o `Runtime.version().feature()`, y compara con 17.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        String version = System.getProperty("java.version");
        System.out.println("Sistema: " + System.getProperty("os.name"));
        System.out.println("¿Java 17 o posterior? " + (Integer.parseInt(version.split("\\.")[0]) >= 17));
    }
}
`,
    require: [{ pattern: 'getProperty\\s*\\(\\s*"os\\.name"\\s*\\)', message: 'Lee la propiedad `os.name`.' }],
    tests: [{ name: 'En el playground', expected: 'Sistema: Linux\n¿Java 17 o posterior? true\n' }],
  },
  {
    id: 'codigo-2',
    type: 'quiz',
    title: 'Las tres formas',
    prompt: '¿Qué herramienta convierte el código objeto, junto con las bibliotecas, en código ejecutable?',
    options: ['El editor', 'El compilador', 'El enlazador (*linker*)', 'El depurador'],
    answer: 2,
    explanation: 'El compilador produce código objeto; el enlazador une ese código con las bibliotecas y resuelve las referencias.',
  },
  {
    id: 'codigo-3',
    type: 'quiz',
    title: 'Qué hay en un .class',
    prompt: '¿Qué contiene el fichero `Main.class` que genera `javac`?',
    options: [
      'Código fuente de Java',
      'Código máquina del procesador del ordenador donde se compiló',
      'Bytecode para la máquina virtual de Java',
      'Un ejecutable `.exe`',
    ],
    answer: 2,
    explanation: 'El bytecode no es de ningún procesador real: lo interpreta y traduce la JVM, por eso es portable.',
  },
  {
    id: 'codigo-4',
    type: 'quiz',
    title: 'Enlace estático y dinámico',
    prompt: '¿Qué ventaja tiene el enlace **dinámico** frente al estático?',
    options: [
      'El ejecutable no depende de ningún fichero externo',
      'Los ejecutables ocupan menos y varias aplicaciones pueden compartir la misma biblioteca',
      'El programa se ejecuta siempre más rápido',
      'No necesita compilador',
    ],
    answer: 1,
    explanation: 'Con enlace dinámico las bibliotecas (`.dll`, `.so`) se cargan al ejecutar; a cambio, tienen que estar instaladas.',
  },
  {
    id: 'codigo-5',
    type: 'quiz',
    title: 'Qué se versiona',
    prompt: '¿Qué ficheros de un proyecto Java se deben guardar en el repositorio de Git?',
    options: ['Los `.class`', 'Los `.java`', 'Los `.jar` generados', 'Todos los anteriores'],
    answer: 1,
    explanation: 'Se versiona el código fuente; lo que se genera a partir de él se excluye con `.gitignore`.',
  },
  {
    id: 'codigo-6',
    type: 'quiz',
    title: 'Portabilidad',
    prompt: 'Compilas `Main.java` en Windows con un procesador Intel. ¿Puedes ejecutar el `Main.class` en un Mac con procesador ARM?',
    options: [
      'No: hay que recompilar para cada procesador',
      'Sí, si tiene instalada una JVM de una versión compatible',
      'Solo si se convierte antes a `.exe`',
      'Solo si ambos tienen el mismo sistema operativo',
    ],
    answer: 1,
    explanation: 'El bytecode es independiente de la plataforma; lo que cambia en cada sistema es la JVM.',
  },
];
