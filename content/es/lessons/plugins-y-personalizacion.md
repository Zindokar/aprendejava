Ningún IDE trae de serie todo lo que puede necesitar un proyecto. Por eso todos se pueden **ampliar** con *plugins* (o extensiones) y **personalizar** para adaptarlos a tu forma de trabajar y a las normas de tu equipo.

## Qué es un plugin

Un **plugin** es un módulo que se instala en el IDE para añadirle funciones: soporte para un lenguaje nuevo, integración con una herramienta, un analizador de código, un tema visual… La arquitectura de plugins es lo que permite que un mismo IDE sirva para Java, para desarrollo web o para bases de datos.

Se instalan desde el **mercado** de cada IDE:

| IDE | Dónde |
| --- | --- |
| IntelliJ IDEA | *Settings → Plugins → Marketplace* |
| Eclipse | *Help → Eclipse Marketplace* |
| Visual Studio Code | Panel de *Extensiones* |

## Plugins útiles para Java

| Tipo | Ejemplos | Para qué |
| --- | --- | --- |
| Calidad del código | **SonarLint** (SonarQube for IDE), **Checkstyle**, **SpotBugs**, **PMD** | Detectar errores, malos olores y saltos de las normas de estilo mientras escribes (UT4) |
| Pruebas | Integración de **JUnit**, cobertura de código | Ejecutar pruebas y ver qué líneas cubren (UT3) |
| Control de versiones | Git (integrado), GitHub, GitLab | Commits, ramas, *pull requests* sin salir del IDE |
| Construcción | Maven, Gradle (integrados) | Dependencias y compilación |
| Bases de datos | *Database tools*, DBeaver | Conectarse a la base de datos y lanzar consultas |
| Diagramas | PlantUML | Dibujar diagramas UML desde texto (UT5 y UT6) |
| Otros lenguajes | Kotlin, Python, Markdown, XML | Editar otros tipos de fichero |
| Asistentes | Asistentes de IA | Sugerencias de código |

## Personalizar el entorno

Desde la configuración del IDE se puede ajustar prácticamente todo:

- **Apariencia**: tema claro u oscuro, tipo y tamaño de letra del editor. Para programar se usan **fuentes monoespaciadas** (todas las letras ocupan lo mismo), como JetBrains Mono, Fira Code o Consolas, que alinean el código y distinguen bien `0` de `O` y `l` de `1`.
- **Atajos de teclado** (*keymap*): se pueden cambiar o adoptar los de otro IDE, útil si vienes de Eclipse o VS Code.
- **Estilo de código**: sangría, espacios, posición de las llaves, orden de los `import`. Se aplica al reformatear.
- **Plantillas**: crear abreviaturas para el código que más usas.
- **Inspecciones**: qué avisos muestra el IDE y con qué gravedad.
- **Codificación de ficheros**: siempre **UTF-8**, para que las tildes y la ñ no se corrompan.

## Configuración del proyecto y del equipo

Hay dos niveles de configuración:

- **Del IDE (personal)**: tema, fuente, atajos. Cada uno elige los suyos.
- **Del proyecto (compartida)**: estilo de código, codificación, versión de Java, inspecciones. Debe ser igual para todo el equipo.

Para que la configuración compartida no dependa de qué IDE use cada uno, se guarda en ficheros estándar dentro del repositorio:

```text
# .editorconfig: lo entienden IntelliJ, Eclipse (con plugin), VS Code…
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true

[*.java]
indent_style = space
indent_size = 4
max_line_length = 120
```

La versión de Java, las dependencias y los plugins de análisis se fijan en el `pom.xml` o en el `build.gradle`, como verás en la próxima lección. Así, el proyecto se compila igual en cualquier IDE y en el servidor de integración continua.

## Exportar e importar la configuración

Los IDE permiten **exportar** la configuración a un fichero e **importarla** en otro ordenador, o sincronizarla con una cuenta. Es útil al cambiar de equipo o para repartir la misma configuración en un aula.

## Rendimiento

Cada plugin consume memoria y tiempo de arranque. Si el IDE va lento:

- Desactiva los plugins que no usas.
- Aumenta la memoria máxima del IDE (en IntelliJ, *Help → Change Memory Settings*).
- Excluye de la indexación las carpetas que no son código (`target`, `node_modules`).

> **Ojo:** Instala plugins solo de fuentes de confianza. Un plugin tiene acceso a todo tu código y a tu ordenador: uno malicioso podría robar credenciales o modificar el código.

> **Moka:** Personaliza tu IDE para estar cómodo, pero comparte con el equipo todo lo que afecta al código. Tu tema de colores es cosa tuya; la sangría, no.
