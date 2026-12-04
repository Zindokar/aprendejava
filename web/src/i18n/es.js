// Textos de la interfaz en español (idioma base). Las claves son las mismas en todos los
// idiomas; si a un idioma le falta una, se muestra la de este fichero.
// Marcas admitidas en algunos textos: **negrita**, `código` y [[tecla]]. {nombre} = variable.
export default {
  brand1: 'Aprende',
  brand2: 'Java',
  siteTitle: 'Aprende Java',
  language: 'Idioma',

  // Cuenta
  savedInAccount: 'progreso guardado en tu cuenta',
  logout: 'salir',
  localOnly: 'progreso solo local',
  loginFailed: 'no se ha podido iniciar sesión con GitHub; inténtalo de nuevo',
  loginGithub: 'Entrar con GitHub',
  githubHelp: 'configura la OAuth App de GitHub en `.env` para guardar el progreso',
  devLogin: 'entrar como alumno de pruebas (solo desarrollo)',

  // Barra lateral
  searchPlaceholder: 'buscar lección…',
  searchAria: 'Buscar lección',
  syllabusOf: 'Temario de {title}',
  soon: 'pronto',
  examWord: 'examen',
  unitShort: 'UT{n}',
  blockShort: 'Bloque {n}',
  extrasEyebrow: 'Más allá del temario',
  openMenu: 'Abrir temario',

  // Página no encontrada
  notFoundText: 'Esta página no existe.',
  backHome: 'Volver al inicio',

  // Editor y ejecución
  reset: 'Reiniciar',
  run: 'Ejecutar',
  runTitle: 'Ejecutar (Ctrl + Enter)',
  editorAria: 'Editor de código Java',
  sampleInput: 'Entrada de ejemplo al ejecutar',
  stdinTyped: 'Entrada (lo que «teclea» el usuario)',
  notice: 'Aviso',
  noOutput: '(el programa no ha escrito nada)',
  st_compile_error: 'Error de compilación',
  st_runtime_error: 'Error en tiempo de ejecución',
  st_timeout: 'Tiempo agotado',
  st_output_limit: 'Demasiada salida',
  st_memory_limit: 'Memoria agotada',
  help_timeout: 'El programa ha tardado demasiado y se ha detenido. ¿Hay un bucle infinito o está esperando una entrada que no existe?',
  help_output_limit: 'El programa ha escrito demasiado texto y se ha detenido.',
  help_memory_limit: 'El programa ha superado la memoria disponible.',

  // Corrección de ejercicios
  check: 'Comprobar',
  correct: '¡Correcto!',
  passedOne: 'Has superado la prueba.',
  passedMany: 'Has superado las {n} pruebas.',
  quizWrong: 'No es esa. Repasa la lección y vuelve a intentarlo.',
  notSubmitted: 'Sin entregar.',
  rulesFail: 'Casi. Falta cumplir el enunciado:',
  noCompile: 'El programa no compila.',
  failsTest: 'No supera la prueba «{name}».',
  fail_runtime_error: 'El programa ha fallado durante la ejecución.',
  fail_timeout: 'El programa ha tardado demasiado (¿bucle infinito?).',
  fail_output_limit: 'El programa ha escrito demasiada salida.',
  fail_memory_limit: 'El programa ha agotado la memoria.',
  input: 'Entrada',
  expectedOutput: 'Salida esperada',
  yourOutput: 'Tu salida',
  nothing: '(nada)',
  tagQuiz: 'test',
  tagCode: 'código',
  hideHint: 'Ocultar pista',
  askHint: '¿Atascado? Pide una pista a Moka',

  // Portada
  heroString: 'Aprende ',
  heroLine1: 'Aprende',
  heroLine2: 'desde cero',
  lead: 'El temario oficial de **Programación** y **Entornos de Desarrollo** de 1º de DAM, paso a paso y con ejercicios que se compilan y ejecutan de verdad en cada lección.',
  chipUnits: '{n} unidades de trabajo',
  chipLessons: '{n} lecciones disponibles',
  chipExercises: '{n} ejercicios',
  startFirst: 'Comenzar primera lección',
  continueWhere: 'Continuar donde lo dejaste',
  seeSyllabus: 'Ver el temario ↓',
  howEyebrow: 'Cómo funciona',
  howTitle: 'Lee, practica y demuestra lo que sabes',
  how1Title: 'Lee la lección',
  how1Text: 'Explicaciones cortas con ejemplos que puedes modificar y ejecutar con un clic, sin instalar nada.',
  how2Title: 'Resuelve los retos',
  how2Text: 'Tu código se compila con el JDK real. Si falla, ves el error del compilador y Moka te da una pista.',
  how3Title: 'Aprueba el examen',
  how3Text: 'Cada unidad de trabajo termina con un examen de test y problemas, corregido al momento y con nota.',
  syllabusEyebrow: 'Temario',
  syllabusTitle: 'Dos módulos, {n} unidades de trabajo',
  syllabusOrganized: 'Organizado según los resultados de aprendizaje (RA) del {reference}.',
  comingSoon: 'próximamente',
  nExercises: '{n} ejercicios',
  footer: 'Aprende Java · material docente para 1º de DAM',
  footerAi: 'Realizado con ayuda de inteligencia artificial por Alejandro L. · Profesor de Informática',
  footerDesign: 'Diseño inspirado por {sql} y {rust}, de Midudev',

  // Lección
  lessonOf: 'Lección {i} de {n}',
  minRead: '{n} min de lectura',
  practice: 'Practica',
  exercises: 'Ejercicios',
  doneOf: '{d} de {n} completados',
  prev: '← Anterior',
  next: 'Siguiente →',
  inThisLesson: 'En esta lección',
  goToExercises: 'Ir a los ejercicios',
  nChallenges: '{n} retos para practicar',
  untranslated: 'Este contenido todavía no está traducido: se muestra en español.',

  // Examen
  exam: 'Examen',
  bestGrade: 'Tu mejor nota:',
  examPassed: '¡Examen aprobado!',
  examFailed: 'Todavía no está aprobado',
  examSummary: '{a} de {b} preguntas correctas · {c} de {d} problemas resueltos',
  examRetry: 'Repetir el examen',
  examSummaryQuiz: '{a} de {b} preguntas correctas',
  examQuizOnly: 'Test',
  diagramSource: 'Ver el código PlantUML del diagrama',
  diagramAlt: 'Diagrama',
  examPart1: 'Parte 1 · Test',
  examPart2: 'Parte 2 · Problemas',
  failsAllTests: 'No supera todas las pruebas.',
  answeredOf: '{a} de {n} preguntas respondidas. Puedes ejecutar tus programas antes de entregar.',
  grading: 'Corrigiendo…',
  submitExam: 'Entregar examen',
  backToSyllabus: 'Volver al temario',

  // Playground
  pgCrumb: 'Java 21 · sin instalar nada',
  pgIntro: 'Escribe cualquier programa Java y ejecútalo. El código corre en un entorno aislado: sin red, con memoria y tiempo limitados (10 s).',
  pgStdin: 'Entrada (stdin)',
  pgStdinPlaceholder: 'Lo que leerá tu Scanner…',
  pgPlaceholder: 'Pulsa [[Ctrl]] + [[Enter]] o «Ejecutar» para ver aquí la salida.',
  pgDefaultStdin: 'Ada\n',
  pgDefaultCode: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        String nombre = teclado.nextLine();

        for (int i = 1; i <= 3; i++) {
            System.out.println(i + ". ¡Hola, " + nombre + "!");
        }
    }
}
`,

  // Otros cursos de aleprofe.es (portada)
  coursesTitle: 'Más cursos gratuitos en aleprofe.es',
  course_java_title: 'Aprende Java',
  course_java_text: 'Programación y Entornos de Desarrollo de 1.º de DAM: lecciones, ejercicios que se compilan de verdad y exámenes.',
  course_python_title: 'Aprende Python',
  course_python_text: 'El curso de especialización en Python: sintaxis, objetos, ficheros, bases de datos y análisis de datos con pandas.',
  course_git_title: 'Aprende Git',
  course_git_text: 'Git y GitHub desde cero: commits, ramas, push, forks y pull requests, con una terminal para practicar en cada lección.',
  courseGo: 'Ir al curso',
  courseNew: 'Nuevo',
};
