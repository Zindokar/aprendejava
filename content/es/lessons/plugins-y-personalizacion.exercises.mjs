import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'plugins-1',
    type: 'code',
    title: 'Leer un .editorconfig',
    prompt:
      'El fichero `.editorconfig` tiene secciones entre corchetes (`[*.java]`) y, debajo, líneas `clave = valor`. Las líneas vacías y las que empiezan por `#` se ignoran. Lee el fichero de la entrada y muestra el valor de `indent_size` para la sección `[*.java]`. Si no aparece, muestra `no definido`.\n\nPara la entrada:\n\n```text\nroot = true\n\n[*]\ncharset = utf-8\nindent_size = 2\n\n[*.java]\n# Java con 4 espacios\nindent_size = 4\n```\n\nLa salida es:\n\n```text\n4\n```',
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
    hint: 'Guarda en una variable la sección actual (cuando la línea empiece por `[`). Si la sección es `[*.java]` y la línea es `indent_size = …`, quédate con lo que hay tras el `=`, con `trim()`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String seccion = "";
        String valor = "no definido";
        String linea;
        while ((linea = in.readLine()) != null) {
            linea = linea.trim();
            if (linea.isEmpty() || linea.startsWith("#")) {
                continue;
            }
            if (linea.startsWith("[")) {
                seccion = linea;
            } else if (seccion.equals("[*.java]")) {
                String[] partes = linea.split("=", 2);
                if (partes.length == 2 && partes[0].trim().equals("indent_size")) {
                    valor = partes[1].trim();
                }
            }
        }
        System.out.println(valor);
    }
}
`,
    tests: [
      { name: 'Ejemplo', stdin: 'root = true\n\n[*]\ncharset = utf-8\nindent_size = 2\n\n[*.java]\n# Java con 4 espacios\nindent_size = 4\n', expected: '4\n' },
      { name: 'Solo en la sección general', stdin: '[*]\nindent_size = 2\n[*.md]\nindent_size = 3\n', expected: 'no definido\n' },
      { name: 'Sin espacios', stdin: '[*.java]\nindent_size=8\n', expected: '8\n' },
    ],
  },
  {
    id: 'plugins-2',
    type: 'quiz',
    title: 'Para qué un plugin',
    prompt: 'Quieres que el IDE te avise, mientras escribes, de posibles errores y de código que no sigue buenas prácticas. ¿Qué tipo de plugin instalas?',
    options: ['Un tema visual', 'Un analizador de código como SonarLint o Checkstyle', 'Un plugin de Markdown', 'Un cliente de base de datos'],
    answer: 1,
    explanation: 'Los analizadores estáticos revisan el código sin ejecutarlo; los verás en la UT4.',
  },
  {
    id: 'plugins-3',
    type: 'quiz',
    title: 'Fuentes para programar',
    prompt: '¿Por qué se usan fuentes monoespaciadas en el editor de código?',
    options: [
      'Porque ocupan menos memoria',
      'Porque todas las letras ocupan lo mismo, el código queda alineado y se distinguen mejor caracteres parecidos',
      'Porque son las únicas que admiten tildes',
      'Porque lo exige el compilador',
    ],
    answer: 1,
    explanation: 'Fuentes como JetBrains Mono o Consolas facilitan la lectura del código.',
  },
  {
    id: 'plugins-4',
    type: 'quiz',
    title: 'Configuración compartida',
    prompt: '¿Cuál de estas opciones debería ser **igual para todo el equipo** y guardarse en el repositorio?',
    options: ['El tema de colores', 'El tamaño de la letra', 'La sangría y la codificación de los ficheros', 'Los atajos de teclado'],
    answer: 2,
    explanation: 'Lo que afecta al código se comparte (por ejemplo, con `.editorconfig`); lo demás es preferencia personal.',
  },
  {
    id: 'plugins-5',
    type: 'quiz',
    title: 'Codificación',
    prompt: '¿Qué codificación de caracteres se recomienda configurar para los ficheros del proyecto?',
    options: ['ASCII', 'ISO-8859-1', 'UTF-8', 'La que tenga cada ordenador'],
    answer: 2,
    explanation: 'UTF-8 representa todos los caracteres y es el estándar actual; usar la de cada ordenador corrompe las tildes al compartir.',
  },
  {
    id: 'plugins-6',
    type: 'quiz',
    title: 'Seguridad',
    prompt: '¿Qué precaución hay que tener con los plugins del IDE?',
    options: [
      'Ninguna: no pueden hacer nada fuera del IDE',
      'Instalarlos solo de fuentes de confianza, porque tienen acceso al código y al sistema',
      'Instalar todos los posibles para tener más funciones',
      'Actualizarlos solo una vez al año',
    ],
    answer: 1,
    explanation: 'Un plugin se ejecuta con tus permisos. Además, cuantos menos plugins, más ágil va el IDE.',
  },
];
