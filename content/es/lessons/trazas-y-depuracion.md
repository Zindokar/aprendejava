Con condicionales y bucles tus programas ya pueden equivocarse de formas interesantes: compilan, se ejecutan... y dan un resultado que no es el esperado. Encontrar y corregir esos fallos se llama **depurar** (*debugging*), y es una habilidad que se entrena igual que la de programar.

## Tres clases de errores

| Tipo | Cuándo aparece | Quién lo detecta | Ejemplo |
| --- | --- | --- | --- |
| **De compilación** | Al compilar | El compilador | Falta un `;`, una variable sin declarar |
| **De ejecución** | Mientras se ejecuta | La JVM, con una excepción | Dividir entre cero |
| **Lógico** | Nunca «aparece» | **Tú**, al comprobar los resultados | Sumar donde había que restar |

Los dos primeros avisan. El error lógico es el peligroso: el programa termina sin quejarse y entrega un resultado equivocado. Para encontrarlo hay que saber qué hace **realmente** el programa, que no siempre coincide con lo que creías haber escrito.

## La traza: ejecutar el programa a mano

Hacer una **traza** es seguir el programa paso a paso, apuntando en una tabla el valor de cada variable. Hazlo con este código antes de ejecutarlo:

```java-run
public class Main {
    public static void main(String[] args) {
        int a = 3;
        int b = 10;

        while (a < b) {
            a += 2;
            b--;
        }

        System.out.println(a + " " + b);
    }
}
```

| Paso | `a` | `b` | `a < b` |
| --- | --- | --- | --- |
| Inicio | 3 | 10 | cierto → entra |
| 1.ª vuelta | 5 | 9 | cierto → repite |
| 2.ª vuelta | 7 | 8 | cierto → repite |
| 3.ª vuelta | 9 | 7 | falso → sale |

La salida es `9 7`. La regla de oro de la traza: **no pienses lo que «debería» hacer el programa; haz lo que dice cada línea**, como lo haría la máquina.

## Trazas con println

Cuando el programa es largo, deja que sea él quien te cuente lo que hace: añade `println` temporales que muestren las variables en los puntos clave. Este programa debería sumar los números del 1 al 5 (15), pero imprime otra cosa:

```java-run
public class Main {
    public static void main(String[] args) {
        int suma = 0;

        for (int i = 1; i < 5; i++) {
            suma += i;
            System.out.println("[traza] i=" + i + " suma=" + suma);
        }

        System.out.println("Total: " + suma);
    }
}
```

La traza lo deja a la vista: el bucle nunca llega a `i=5`. El fallo está en la condición (`i < 5` en lugar de `i <= 5`). Corrígelo y, cuando funcione, **borra las líneas de traza**: no forman parte del programa.

## Un método para depurar

1. **Reproduce el fallo.** Encuentra una entrada concreta con la que falle siempre.
2. **Compara** lo que esperabas con lo que obtienes. ¿En qué se diferencian exactamente?
3. **Acota.** Con una traza, localiza el primer momento en que una variable tiene un valor inesperado. El error está justo antes.
4. **Formula una hipótesis** («el bucle da una vuelta de menos») y compruébala.
5. **Corrige una sola cosa** y vuelve a probar. Cambiar tres cosas a la vez hace imposible saber cuál era la buena.
6. **Prueba otros casos**, sobre todo los límites: el cero, un solo dato, el valor máximo, los números negativos.

## El depurador

Los entornos de desarrollo (IntelliJ IDEA, Eclipse, VS Code...) incluyen un **depurador** (*debugger*), una herramienta que hace las trazas por ti:

- Un **punto de ruptura** (*breakpoint*) detiene el programa en la línea que marques.
- Con el programa detenido puedes **inspeccionar** el valor de todas las variables.
- Puedes avanzar **paso a paso**: una línea cada vez (*step over*) o entrando en los métodos (*step into*).
- También puedes **reanudar** la ejecución hasta el siguiente punto de ruptura.

Es exactamente la misma idea que la tabla de trazas, pero automática. Lo usarás a fondo en el módulo de Entornos de Desarrollo; aquí en la web, tu depurador son las trazas a mano y los `println`.

## Fallos típicos de esta unidad

Cuando algo no funcione, revisa primero esta lista:

- `=` donde querías `==`, o `&&` donde querías `||`.
- Un punto y coma suelto tras `if (...)`, `while (...)` o `for (...)`.
- Llaves que faltan: el `if` o el bucle solo controla la primera sentencia.
- **Error por uno**: `<` donde iba `<=`, o empezar en 1 en lugar de 0.
- Contadores o acumuladores sin inicializar, o **inicializados dentro del bucle**.
- La variable de control que nunca cambia: bucle infinito.
- División entera donde hacían falta decimales.
- En el `switch` clásico, un `break` olvidado.

> **Ojo:** Cuando un programa falla, la tentación es cambiar cosas al azar hasta que funcione. Aunque acabe funcionando, no sabrás por qué, y el fallo volverá. Primero entiende; después corrige.

> **Moka:** Un consejo de veterano: explícale el código línea a línea a alguien, aunque sea a un patito de goma. A mitad de la explicación sueles encontrar el fallo tú solo. Los programadores lo llaman, muy en serio, *depuración del patito de goma*.
