Todos tus programas se han comunicado con el usuario por consola: escribir texto, leer texto. Las aplicaciones de escritorio usan en cambio una **interfaz gráfica de usuario** (GUI): ventanas, botones, campos de texto, menús. En esta lección verás cómo se construye una con **Swing**, la biblioteca gráfica incluida en el JDK, y el concepto que lo cambia todo: la **programación dirigida por eventos**.

> **En este playground no hay pantalla**, así que no puede abrir ventanas. Los ejemplos de Swing de esta lección están pensados para copiarlos en tu entorno de desarrollo (IntelliJ IDEA, Eclipse, VS Code) y ejecutarlos allí. Los ejercicios practican la parte que no necesita pantalla: los eventos y la separación entre lógica e interfaz.

## Swing y JavaFX

Java tiene dos bibliotecas gráficas principales:

| | Swing | JavaFX |
| --- | --- | --- |
| Paquete | `javax.swing` | `javafx.*` |
| Incluida en el JDK | Sí | No: se añade como dependencia (OpenJFX) |
| Diseño | Código Java | Código Java o ficheros FXML + CSS |
| Uso actual | Muy extendida en aplicaciones existentes | Más moderna, con animaciones y estilos |

Los conceptos (componentes, contenedores, layouts, eventos) son los mismos en ambas. Aquí se usa Swing porque funciona sin instalar nada.

## La primera ventana

```java
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.SwingUtilities;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame ventana = new JFrame("Mi primera ventana");
            ventana.add(new JLabel("¡Hola, Swing!", JLabel.CENTER));
            ventana.setSize(300, 150);
            ventana.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            ventana.setLocationRelativeTo(null);       // centrada en pantalla
            ventana.setVisible(true);
        });
    }
}
```

- **`JFrame`** es la ventana principal.
- `setDefaultCloseOperation(EXIT_ON_CLOSE)` hace que el programa termine al cerrarla. Sin esto, la ventana desaparece pero el programa sigue ejecutándose.
- `setVisible(true)` la muestra. Hasta entonces, no existe para el usuario.
- **`SwingUtilities.invokeLater`** ejecuta el código en el **hilo de eventos** de Swing. Todo lo que toca la interfaz debe hacerse en ese hilo; si no, pueden aparecer fallos difíciles de reproducir.

## Componentes

Los elementos de la interfaz son **componentes**, todos subclases de `JComponent`:

| Componente | Para |
| --- | --- |
| `JLabel` | Mostrar un texto o una imagen |
| `JButton` | Un botón |
| `JTextField` | Una línea de texto editable |
| `JTextArea` | Varias líneas de texto |
| `JCheckBox` / `JRadioButton` | Casillas y opciones |
| `JComboBox` | Lista desplegable |
| `JList`, `JTable` | Listas y tablas de datos |
| `JMenuBar`, `JMenu`, `JMenuItem` | Menús |
| `JOptionPane` | Diálogos de mensaje, confirmación o entrada |

Los componentes se colocan dentro de **contenedores**: la propia ventana o paneles (`JPanel`), que a su vez pueden contener otros paneles.

## Layouts: cómo se colocan

En lugar de posiciones fijas en píxeles, que se romperían al cambiar el tamaño de la ventana o el de la letra, cada contenedor usa un **gestor de distribución** (*layout manager*):

| Layout | Cómo coloca |
| --- | --- |
| `FlowLayout` | En fila, uno tras otro, saltando de línea si no caben (por defecto en `JPanel`) |
| `BorderLayout` | En cinco zonas: norte, sur, este, oeste y centro (por defecto en `JFrame`) |
| `GridLayout` | En una cuadrícula de celdas iguales |
| `BoxLayout` | En una sola fila o columna |
| `GridBagLayout` | Cuadrícula flexible, la más potente y la más compleja |

```java
JPanel teclado = new JPanel(new GridLayout(4, 3, 5, 5));   // 4 filas, 3 columnas, 5 px de separación
for (int i = 1; i <= 9; i++) {
    teclado.add(new JButton(String.valueOf(i)));
}

ventana.setLayout(new BorderLayout());
ventana.add(new JTextField(), BorderLayout.NORTH);
ventana.add(teclado, BorderLayout.CENTER);
```

## Eventos: el programa espera

Hasta ahora tus programas mandaban: pedían un dato, calculaban, mostraban y terminaban. Un programa gráfico funciona al revés: monta la interfaz y **espera** a que el usuario haga algo. Cada acción (pulsar un botón, escribir, mover el ratón, cerrar la ventana) genera un **evento**, y el programa reacciona ejecutando el código que se haya asociado a él.

Ese código se registra con un **oyente** (*listener*): un objeto que implementa una interfaz con el método que Swing llamará cuando ocurra el evento. Para los botones, la interfaz es **`ActionListener`**, con un único método, `actionPerformed`. Al ser una interfaz funcional, se escribe con una lambda de la UT7:

```java
import java.awt.BorderLayout;
import java.awt.FlowLayout;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame ventana = new JFrame("Saludador");
            JTextField nombre = new JTextField(12);
            JButton boton = new JButton("Saludar");
            JLabel resultado = new JLabel(" ");

            boton.addActionListener(e -> {                    // el oyente
                String texto = nombre.getText().trim();
                if (texto.isEmpty()) {
                    JOptionPane.showMessageDialog(ventana, "Escribe un nombre");
                } else {
                    resultado.setText("¡Hola, " + texto + "!");
                }
            });

            JPanel arriba = new JPanel(new FlowLayout());
            arriba.add(new JLabel("Nombre:"));
            arriba.add(nombre);
            arriba.add(boton);

            ventana.add(arriba, BorderLayout.NORTH);
            ventana.add(resultado, BorderLayout.CENTER);
            ventana.setSize(380, 120);
            ventana.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            ventana.setVisible(true);
        });
    }
}
```

El `main` termina enseguida, pero el programa sigue vivo: el hilo de eventos de Swing queda esperando acciones del usuario y llamando a los oyentes.

## Los oyentes más comunes

| Interfaz | Método | Evento |
| --- | --- | --- |
| `ActionListener` | `actionPerformed(ActionEvent e)` | Pulsar un botón, Intro en un campo, elegir un menú |
| `ItemListener` | `itemStateChanged(ItemEvent e)` | Marcar una casilla, elegir en un desplegable |
| `KeyListener` | `keyPressed`, `keyReleased`, `keyTyped` | Teclado |
| `MouseListener` | `mouseClicked`, `mousePressed`… | Ratón |
| `WindowListener` | `windowClosing`… | Abrir, cerrar, minimizar la ventana |

Las interfaces con varios métodos tienen clases **adaptadoras** (`KeyAdapter`, `MouseAdapter`, `WindowAdapter`) con todos los métodos vacíos, para sobrescribir solo el que interesa.

## Diálogos rápidos

`JOptionPane` muestra ventanas de diálogo con una línea:

```java
JOptionPane.showMessageDialog(null, "Fichero guardado");
int r = JOptionPane.showConfirmDialog(null, "¿Salir sin guardar?");    // YES_OPTION, NO_OPTION...
String edad = JOptionPane.showInputDialog("¿Cuántos años tienes?");     // null si cancela
```

## Separar la lógica de la interfaz

El error más común al empezar es meter **todo** el programa dentro de los oyentes: cálculos, validaciones, acceso a ficheros. El resultado es un código imposible de probar sin hacer clic, y que hay que reescribir entero si cambia la interfaz.

La práctica correcta es separar en capas, idea que verás desarrollada como el patrón **Modelo-Vista-Controlador** (MVC):

- **Modelo**: las clases con los datos y las reglas (una `Calculadora`, una `CuentaBancaria`). No saben nada de ventanas.
- **Vista**: la ventana y sus componentes. Solo muestra y recoge datos.
- **Controlador**: los oyentes, que conectan una con otra: leen lo que hay en la vista, llaman al modelo y muestran el resultado.

```java
class Conversor {                                   // MODELO: se puede probar sin pantalla
    double aFahrenheit(double c) { return c * 9 / 5 + 32; }
}

// VISTA y CONTROLADOR
Conversor modelo = new Conversor();
boton.addActionListener(e -> {
    try {
        double c = Double.parseDouble(campo.getText());
        resultado.setText(String.format("%.1f °F", modelo.aFahrenheit(c)));
    } catch (NumberFormatException ex) {
        resultado.setText("Número no válido");
    }
});
```

Así, el modelo se prueba con pruebas automáticas (lo verás con JUnit en Entornos de Desarrollo) y la interfaz se puede cambiar, incluso por una web o una app móvil, sin tocarlo.

## Diseñadores visuales

Los entornos de desarrollo incluyen **editores visuales** que generan el código de la interfaz arrastrando componentes: WindowBuilder en Eclipse, el diseñador de formularios de IntelliJ, NetBeans GUI Builder, o Scene Builder para JavaFX. Son muy útiles para interfaces complejas, pero conviene entender el código que generan, porque tendrás que conectarlo a tu lógica a mano.

> **Ojo:** No hagas tareas largas (leer un fichero enorme, esperar a la red) dentro de un oyente: mientras se ejecuta, el hilo de eventos está ocupado y la ventana se congela. Para eso existe `SwingWorker`, que hace el trabajo en otro hilo.

> **Moka:** En un programa de consola, tú decides cuándo pasa cada cosa. En uno gráfico, decide el usuario: tu trabajo es estar preparado para cada evento.
