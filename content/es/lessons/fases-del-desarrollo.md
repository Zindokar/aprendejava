Un programa de ejercicio se escribe en una tarde. Una aplicación real, la de un banco o la de gestión de un instituto, la construye un equipo durante meses y se mantiene durante años. Para que eso salga bien no basta con programar: hay que entender qué se necesita, diseñar, probar, desplegar y mantener. Esas etapas son las **fases del desarrollo de software**.

## Por qué hace falta un proceso

La historia de la informática está llena de proyectos que fracasaron no por falta de buenos programadores, sino porque construyeron algo que nadie había pedido, que no funcionaba con datos reales o que nadie sabía mantener. La **ingeniería del software** aplica métodos sistemáticos para que el desarrollo sea predecible: que el producto haga lo que se necesita, en el plazo y con el coste previstos, y con calidad.

## Las fases

```plantuml
skinparam ranksep 22
rectangle "Análisis" as A
rectangle "Diseño" as D
rectangle "Codificación" as C
rectangle "Pruebas" as P
rectangle "Documentación" as DO
rectangle "Explotación" as E
rectangle "Mantenimiento" as M
A --> D
D --> C
C --> P
P --> DO
DO --> E
E --> M
```

### 1. Análisis de requisitos

Se averigua **qué** debe hacer el sistema, hablando con el cliente y los futuros usuarios. El resultado es la **especificación de requisitos** (en inglés, *SRS*).

- **Requisitos funcionales**: lo que el sistema hace. «El profesor puede introducir las notas de cada evaluación», «el sistema calcula la media».
- **Requisitos no funcionales**: cómo lo hace o con qué restricciones. Rendimiento («la página carga en menos de 2 segundos»), seguridad, usabilidad, plataforma, legislación (protección de datos)…

Es la fase más importante y la más difícil: un error aquí se arrastra a todas las demás, y corregirlo al final cuesta muchísimo más.

### 2. Diseño

Se decide **cómo** se va a construir: la arquitectura (capas, módulos, cliente y servidor), las clases y sus relaciones, la base de datos, las interfaces de usuario. Se usan diagramas, como los de **UML** que verás en las unidades 5 y 6 de este módulo. El diseño debe ser independiente de los detalles del código, pero lo bastante concreto como para programar a partir de él.

### 3. Codificación

Se escribe el código en el lenguaje elegido, siguiendo el diseño y unas **normas de estilo** comunes al equipo. Es la fase que más conoces, pero en un proyecto real suele ocupar menos tiempo que las demás juntas.

### 4. Pruebas

Se comprueba que el software hace lo que dicen los requisitos y que no tiene errores: pruebas **unitarias** de cada clase, de **integración** entre módulos, del **sistema** completo y de **aceptación** con el cliente. Lo verás a fondo en la unidad 3.

### 5. Documentación

Se documenta todo lo necesario para usar y mantener el software: la documentación **técnica** (diseño, código con Javadoc, instrucciones de instalación) y la de **usuario** (manuales, ayuda). No es una fase que se haga solo al final: se documenta a lo largo de todo el proyecto.

### 6. Explotación (despliegue)

Se instala el software en el entorno real, con los datos reales, y los usuarios empiezan a usarlo. Incluye la migración de datos antiguos y la formación de los usuarios.

### 7. Mantenimiento

El software sigue cambiando durante toda su vida, y esta fase suele ser la **más larga y costosa**. Hay cuatro tipos:

| Tipo | Motivo | Ejemplo |
| --- | --- | --- |
| **Correctivo** | Corregir errores encontrados en uso | La media sale mal cuando un alumno no tiene notas |
| **Adaptativo** | Adaptarse a cambios del entorno | Nueva versión del sistema operativo o de la ley |
| **Perfectivo** | Mejorar o añadir funciones | Exportar las notas a PDF |
| **Preventivo** | Mejorar la calidad interna para evitar problemas futuros | Refactorizar un código difícil de entender |

## Validación y verificación

Dos preguntas que se hacen a lo largo de todo el proceso:

- **Verificación**: ¿estamos construyendo el producto **correctamente**? ¿Cumple el diseño y la especificación?
- **Validación**: ¿estamos construyendo el producto **correcto**? ¿Es lo que el cliente necesita de verdad?

Un programa puede estar perfectamente verificado (hace exactamente lo especificado) y no pasar la validación (lo especificado no era lo que hacía falta).

## De la especificación al código

Una especificación bien escrita deja claro qué debe hacer un módulo, incluidos los casos límite, sin decir cómo hacerlo. Por ejemplo:

> **Requisito RF-07.** El sistema calculará la letra de control de un DNI a partir de su número (entre 0 y 99 999 999): la letra es la que ocupa la posición *número mod 23* en la cadena `TRWAGMYFPDXBNJZSQVHLCKE`. Si el número está fuera de rango, se indicará que no es válido.

Con eso, cualquier programador puede implementarlo, y cualquier probador puede comprobarlo, sin hablar entre ellos. Lo harás en el ejercicio de esta lección.

> **Ojo:** Cuanto más tarde se detecta un error, más caro es corregirlo. Un requisito mal entendido cuesta una conversación en la fase de análisis y semanas de trabajo si se descubre cuando el programa ya está en uso.

> **Moka:** Programar es solo una parte de hacer software. La otra parte es entender bien qué hay que programar y asegurarse de que funciona.
