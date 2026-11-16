Escribir buenas pruebas es la mitad del trabajo. La otra mitad es **ejecutarlas siempre**, sin depender de que alguien se acuerde, y **documentarlas** para saber qué se ha probado, con qué resultado y qué queda pendiente.

## Automatizar la ejecución

Las pruebas unitarias se ejecutan en tres momentos:

1. **En el IDE**, mientras programas: un clic o un atajo ejecuta las de la clase en la que trabajas.
2. **Al construir el proyecto**: `mvn test` o `gradle test` ejecutan todas, y si alguna falla, la construcción se detiene. Nadie puede generar un JAR con pruebas en rojo.
3. **En la integración continua**, cada vez que alguien sube cambios al repositorio.

## Integración continua

La **integración continua** (CI, *Continuous Integration*) consiste en que un servidor, cada vez que alguien sube código al repositorio, **descarga el proyecto, lo compila y ejecuta todas las pruebas** automáticamente. Si algo falla, avisa al equipo en minutos, cuando aún es fácil saber qué cambio lo ha roto.

Herramientas habituales: **GitHub Actions**, **GitLab CI**, **Jenkins**. En GitHub Actions basta con un fichero en el repositorio:

```yaml
# .github/workflows/pruebas.yml
name: Pruebas
on: [push, pull_request]

jobs:
  probar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 21
      - run: mvn --batch-mode test
```

Con cada `push`, GitHub ejecuta las pruebas en una máquina limpia y muestra una marca verde o roja junto al commit. En una *pull request*, la integración se puede bloquear hasta que las pruebas pasen.

El paso siguiente es la **entrega continua** (CD): si todo pasa, el sistema empaqueta y despliega la aplicación automáticamente.

## Informes de pruebas

Al ejecutar las pruebas, Maven (con el plugin *Surefire*) genera un **informe** en `target/surefire-reports`, en formato XML, que entienden los IDE y los servidores de CI:

```xml
<testsuite name="CalculadoraTest" tests="4" failures="1" errors="0" skipped="0" time="0.031">
  <testcase name="sumaDosPositivos" time="0.002"/>
  <testcase name="divisionEntera" time="0.001"/>
  <testcase name="dividirEntreCero" time="0.004"/>
  <testcase name="sumaConNegativo" time="0.001">
    <failure message="expected: &lt;-1&gt; but was: &lt;5&gt;"/>
  </testcase>
</testsuite>
```

- **failure**: una aserción no se ha cumplido (el código no hace lo esperado).
- **error**: se ha producido una excepción no esperada durante la prueba.
- **skipped**: la prueba está desactivada.

## Cobertura en el informe

Con el plugin **JaCoCo** se obtiene además un informe de **cobertura** (la de la lección de caja blanca) en HTML: el porcentaje de líneas y ramas ejecutadas por las pruebas, clase a clase, con el código coloreado. Muchos equipos fijan un mínimo (por ejemplo, 80 %) y la integración continua falla si no se alcanza.

## Documentar las pruebas

En proyectos de cierto tamaño, las pruebas se planifican y documentan formalmente. La norma de referencia es la **ISO/IEC/IEEE 29119** (sucesora de la IEEE 829). Los documentos principales son:

| Documento | Contenido |
| --- | --- |
| **Plan de pruebas** | Qué se va a probar y qué no, con qué estrategia, qué recursos y calendario, criterios para dar las pruebas por terminadas |
| **Especificación de casos de prueba** | Cada caso: identificador, objetivo, precondiciones, datos de entrada, pasos, resultado esperado |
| **Registro de ejecución** | Qué casos se ejecutaron, cuándo, en qué versión, con qué resultado |
| **Informe de incidencias** | Cada fallo encontrado: cómo reproducirlo, resultado esperado y obtenido, gravedad |
| **Informe final** | Resumen de lo probado, resultados, incidencias abiertas y valoración de la calidad |

### Informar de una incidencia

Un buen informe de incidencia (un *bug report*) permite reproducir el fallo sin preguntar nada a quien lo encontró:

| Campo | Ejemplo |
| --- | --- |
| Título | La media sale mal cuando un alumno no tiene notas |
| Versión | 1.4.2 |
| Pasos para reproducir | 1. Crear un alumno. 2. No ponerle notas. 3. Abrir su boletín |
| Resultado esperado | La media aparece como «—» |
| Resultado obtenido | Aparece «NaN» |
| Gravedad / prioridad | Media / alta |
| Adjuntos | Captura de pantalla, traza |

Las incidencias se gestionan en herramientas como **GitHub Issues**, **GitLab** o **Jira**, donde se asignan, se discuten y se cierran al corregirse.

## Pruebas más allá de las unitarias

También se automatizan otros niveles:

- **De integración**, con bases de datos reales en contenedores (Testcontainers).
- **De interfaz web**, que manejan un navegador real (Selenium, Playwright).
- **De rendimiento y carga**, que simulan miles de usuarios (JMeter, Gatling).
- **Dobles de prueba** (*mocks*, con Mockito): objetos falsos que sustituyen a dependencias lentas o externas para probar una clase aislada.

> **Ojo:** Una prueba que falla a veces sí y a veces no (*flaky test*) es peor que no tenerla: el equipo se acostumbra a ignorar el rojo. Si una prueba depende de la hora, del orden o de la red, arréglala.

> **Moka:** Lo que no está automatizado acaba sin hacerse. Si las pruebas se ejecutan solas en cada cambio, no hace falta disciplina: basta con mirar el color.
