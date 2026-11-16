Se puede programar en Java con un editor de texto y la terminal: escribir `Main.java` en el Bloc de notas, compilar con `javac` y ejecutar con `java`. Funciona, pero en cuanto el proyecto tiene más de un par de ficheros se vuelve lento y propenso a errores. Los profesionales usan un **entorno de desarrollo integrado** (IDE), que reúne en una sola aplicación todas las herramientas del ciclo de programación.

## Qué es un IDE

Un **IDE** (*Integrated Development Environment*) es una aplicación que integra las herramientas necesarias para escribir, compilar, ejecutar, depurar y gestionar el código de un proyecto. «Integrado» es la clave: las herramientas se comunican entre sí. El editor sabe qué errores ha encontrado el compilador y los subraya mientras escribes; el depurador se detiene en la línea del editor; el control de versiones marca qué líneas has cambiado.

## Componentes de un IDE

| Componente | Para qué sirve |
| --- | --- |
| **Editor de código** | Escribir el código con resaltado de sintaxis, sangría automática, autocompletado y detección de errores mientras se escribe |
| **Compilador / intérprete** | Traducir el código; el IDE lo invoca por ti y muestra los errores enlazados con la línea |
| **Depurador** (*debugger*) | Ejecutar paso a paso, detenerse en puntos de ruptura e inspeccionar variables (lo verás en la UT3) |
| **Explorador de proyecto** | Ver y organizar los ficheros, paquetes y recursos |
| **Constructor** (*build*) | Compilar todo el proyecto, gestionar dependencias y empaquetar (con Maven o Gradle) |
| **Control de versiones** | Integración con Git: ver cambios, hacer commits, gestionar ramas (UT4) |
| **Refactorización** | Renombrar, extraer métodos, mover clases… cambiando todas las referencias de forma segura (UT4) |
| **Terminal** y **consola** | Ejecutar órdenes y ver la salida del programa |
| **Diseñadores visuales** | Construir interfaces gráficas arrastrando componentes |

## Editor de texto o IDE

| | Editor + terminal | IDE |
| --- | --- | --- |
| Instalación | Mínima | Más pesada |
| Recursos | Pocos | Bastante memoria |
| Detección de errores | Al compilar | Mientras escribes |
| Autocompletado | Básico o ninguno | Completo, conoce todas las clases |
| Depuración | Con herramientas aparte | Integrada |
| Proyectos grandes | Difícil | Para eso está pensado |

Aprender a compilar desde la terminal tiene valor: entiendes qué hace el IDE por debajo. Pero para trabajar, el IDE multiplica la productividad.

## Los IDE más usados para Java

| IDE | Características | Licencia |
| --- | --- | --- |
| **IntelliJ IDEA** | El más usado hoy en la industria Java. Autocompletado y refactorización muy potentes | *Community* gratuita y libre; *Ultimate* de pago (gratis para estudiantes) |
| **Eclipse** | Veterano, muy extensible con *plugins*, base de muchos entornos comerciales | Libre (EPL) |
| **Visual Studio Code** | Editor ligero que se convierte en IDE con el paquete de extensiones de Java | Gratuito |
| **NetBeans** | Sencillo, bueno para aprender y con diseñador de interfaces Swing | Libre (Apache) |

Todos hacen lo esencial. Lo importante no es cuál eliges, sino aprender a usar a fondo el que uses.

## Otros entornos

Fuera de Java hay IDE específicos para cada plataforma: **Android Studio** (basado en IntelliJ) para apps Android, **Visual Studio** para .NET y C#, **Xcode** para iOS y macOS, **PyCharm** para Python. Cada vez más se usan también **entornos en la nube**, que funcionan desde el navegador: GitHub Codespaces, Gitpod… y este mismo playground es un entorno mínimo: un editor y un ejecutor conectados.

## La IA en el IDE

Los IDE actuales integran **asistentes de programación basados en inteligencia artificial** que sugieren código, explican errores o generan pruebas. Son herramientas muy útiles, pero no sustituyen a saber programar: tienes que entender y revisar todo lo que proponen, porque pueden equivocarse con total seguridad. Mientras aprendes, úsalos para entender, no para copiar.

> **Ojo:** Que el IDE no subraye nada en rojo no significa que el programa esté bien: solo que **compila**. Los errores de lógica no los detecta; para eso están las pruebas.

> **Moka:** El IDE es tu banco de trabajo. Dedica tiempo a conocerlo: cada atajo que aprendes son horas que recuperas.
