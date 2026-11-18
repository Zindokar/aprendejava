// Idiomas del sitio. El primero es el idioma base: el temario se escribe en él y los demás
// son traducciones (si a una lección le falta la traducción, se sirve la del idioma base).
export const LANGS = ['es', 'en', 'pt-BR'];
export const BASE_LANG = LANGS[0];

/** Configuración regional de la JVM al ejecutar: decide, por ejemplo, coma o punto decimal en printf y Scanner. */
export const LOCALES = { es: 'es-ES', en: 'en-US', 'pt-BR': 'pt-BR' };

export const langOf = (req) => (LANGS.includes(req.query?.lang) ? req.query.lang : BASE_LANG);

const MESSAGES = {
  es: {
    lessonNotFound: 'Lección no encontrada',
    exerciseNotFound: 'Ejercicio no encontrado',
    examNotFound: 'Examen no encontrado',
    notFound: 'No encontrado',
    loginToRun: 'Inicia sesión con GitHub para ejecutar código.',
    missingAnswer: 'Falta la respuesta',
    missingCode: 'Falta el código',
    noSession: 'Sin sesión',
    badOrigin: 'Origen no permitido',
    badRequest: 'Petición no válida',
    tooMany: 'Demasiadas peticiones. Espera un momento.',
    internal: 'Error interno',
    githubOff: 'El inicio de sesión con GitHub no está configurado.',
    runnerDown: 'El servicio de ejecución no está disponible ahora mismo.',
    runnerBusy: 'Hay muchas ejecuciones en cola. Inténtalo en unos segundos.',
    runnerMine: 'Ya tienes ejecuciones en marcha. Espera a que terminen.',
    runnerRejected: 'El servicio de ejecución ha rechazado la petición.',
    runnerInternal: 'Error interno del servicio de ejecución.',
    testName: 'Prueba {n}',
  },
  en: {
    lessonNotFound: 'Lesson not found',
    exerciseNotFound: 'Exercise not found',
    examNotFound: 'Exam not found',
    notFound: 'Not found',
    loginToRun: 'Sign in with GitHub to run code.',
    missingAnswer: 'The answer is missing',
    missingCode: 'The code is missing',
    noSession: 'Not signed in',
    badOrigin: 'Origin not allowed',
    badRequest: 'Invalid request',
    tooMany: 'Too many requests. Wait a moment.',
    internal: 'Internal error',
    githubOff: 'Sign-in with GitHub is not configured.',
    runnerDown: 'The execution service is not available right now.',
    runnerBusy: 'There are many runs in the queue. Try again in a few seconds.',
    runnerMine: 'You already have runs in progress. Wait for them to finish.',
    runnerRejected: 'The execution service rejected the request.',
    runnerInternal: 'Internal error in the execution service.',
    testName: 'Test {n}',
  },
  'pt-BR': {
    lessonNotFound: 'Lição não encontrada',
    exerciseNotFound: 'Exercício não encontrado',
    examNotFound: 'Prova não encontrada',
    notFound: 'Não encontrado',
    loginToRun: 'Entre com o GitHub para executar código.',
    missingAnswer: 'Falta a resposta',
    missingCode: 'Falta o código',
    noSession: 'Sem sessão',
    badOrigin: 'Origem não permitida',
    badRequest: 'Requisição inválida',
    tooMany: 'Muitas requisições. Aguarde um momento.',
    internal: 'Erro interno',
    githubOff: 'O login com o GitHub não está configurado.',
    runnerDown: 'O serviço de execução não está disponível no momento.',
    runnerBusy: 'Há muitas execuções na fila. Tente de novo em alguns segundos.',
    runnerMine: 'Você já tem execuções em andamento. Aguarde até que terminem.',
    runnerRejected: 'O serviço de execução rejeitou a requisição.',
    runnerInternal: 'Erro interno do serviço de execução.',
    testName: 'Teste {n}',
  },
};

/** Mensaje del servidor en el idioma pedido. */
export function msg(lang, key, vars = {}) {
  const text = (MESSAGES[lang] ?? MESSAGES[BASE_LANG])[key] ?? MESSAGES[BASE_LANG][key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}
