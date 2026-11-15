Los atributos de una clase no tienen por qué ser solo números y textos: pueden ser **objetos de otras clases**. Un pedido tiene un cliente, un coche tiene un motor, un equipo tiene jugadores. Construir clases a partir de otras se llama **composición**, y es la forma en que los programas reales modelan el mundo.

## Un objeto dentro de otro

Cuando entre dos clases se puede decir «**tiene un**», una es atributo de la otra:

```java-run
public class Main {
    public static void main(String[] args) {
        Direccion d = new Direccion("Calle Mayor 5", "Sevilla");
        Cliente c = new Cliente("Ada", d);

        System.out.println(c);
        System.out.println(c.getDireccion().getCiudad());
    }
}

class Direccion {
    private String calle;
    private String ciudad;

    public Direccion(String calle, String ciudad) {
        this.calle = calle;
        this.ciudad = ciudad;
    }

    public String getCiudad() {
        return ciudad;
    }

    @Override
    public String toString() {
        return calle + ", " + ciudad;
    }
}

class Cliente {
    private String nombre;
    private Direccion direccion;      // un Cliente TIENE UNA Direccion

    public Cliente(String nombre, Direccion direccion) {
        this.nombre = nombre;
        this.direccion = direccion;
    }

    public Direccion getDireccion() {
        return direccion;
    }

    @Override
    public String toString() {
        return nombre + " (" + direccion + ")";
    }
}
```

Fíjate en dos detalles:

- `c.getDireccion().getCiudad()` **encadena** llamadas: la primera devuelve una `Direccion` y sobre ella se llama a la segunda.
- El `toString` de `Cliente` aprovecha el de `Direccion`. Cada clase se ocupa de lo suyo.

## Delegar

Una clase compuesta no hace todo el trabajo: **delega** en sus partes. El coche no sabe cómo se arranca un motor; se lo pide al motor.

```java-run
public class Main {
    public static void main(String[] args) {
        Coche coche = new Coche("Seat", 110);

        coche.arrancar();
        System.out.println(coche.estaEnMarcha());
        System.out.println(coche);
    }
}

class Motor {
    private int caballos;
    private boolean encendido;

    public Motor(int caballos) {
        this.caballos = caballos;
    }

    public void encender() {
        encendido = true;
    }

    public boolean isEncendido() {
        return encendido;
    }

    public int getCaballos() {
        return caballos;
    }
}

class Coche {
    private String marca;
    private Motor motor;

    public Coche(String marca, int caballos) {
        this.marca = marca;
        this.motor = new Motor(caballos);   // el coche crea su propio motor
    }

    public void arrancar() {
        motor.encender();                    // delega en el motor
    }

    public boolean estaEnMarcha() {
        return motor.isEncendido();
    }

    @Override
    public String toString() {
        return marca + " de " + motor.getCaballos() + " CV";
    }
}
```

## Composición y agregación

Hay dos formas de «tener» otro objeto, y la diferencia está en **quién lo crea** y **de quién depende su vida**:

| | Composición | Agregación |
| --- | --- | --- |
| Relación | La parte no existe sin el todo | La parte existe por su cuenta |
| Quién crea la parte | El propio objeto, dentro | Viene de fuera, por parámetro |
| Ejemplo | Un `Coche` y su `Motor` | Un `Cliente` y su `Direccion`, un `Equipo` y sus `Jugador` |

En el primer ejemplo de la lección la dirección se crea fuera y se pasa al cliente: es agregación. En el segundo, el coche hace `new Motor(...)` dentro de su constructor: es composición. En los diagramas de clases UML, que verás en Entornos de Desarrollo, se dibujan con un rombo blanco (agregación) o negro (composición).

## Un objeto con muchos objetos

Lo más habitual es que una clase contenga **varios** objetos de otra. Con lo que sabes, se guardan en un array, junto a un contador de cuántos hay:

```java-run
public class Main {
    public static void main(String[] args) {
        Equipo equipo = new Equipo("Los Compiladores", 5);

        equipo.fichar(new Jugador("Ada", 12));
        equipo.fichar(new Jugador("Alan", 7));
        equipo.fichar(new Jugador("Grace", 20));

        System.out.println(equipo.totalGoles());
        System.out.println(equipo.maximoGoleador());
    }
}

class Jugador {
    private String nombre;
    private int goles;

    public Jugador(String nombre, int goles) {
        this.nombre = nombre;
        this.goles = goles;
    }

    public int getGoles() {
        return goles;
    }

    @Override
    public String toString() {
        return nombre + " (" + goles + ")";
    }
}

class Equipo {
    private String nombre;
    private Jugador[] jugadores;     // un Equipo TIENE VARIOS Jugador
    private int cuantos;             // posiciones ocupadas

    public Equipo(String nombre, int capacidad) {
        this.nombre = nombre;
        this.jugadores = new Jugador[capacidad];
    }

    public boolean fichar(Jugador j) {
        if (cuantos == jugadores.length) {
            return false;                    // plantilla completa
        }
        jugadores[cuantos] = j;
        cuantos++;
        return true;
    }

    public int totalGoles() {
        int total = 0;
        for (int i = 0; i < cuantos; i++) {
            total += jugadores[i].getGoles();
        }
        return total;
    }

    public Jugador maximoGoleador() {
        Jugador mejor = jugadores[0];
        for (int i = 1; i < cuantos; i++) {
            if (jugadores[i].getGoles() > mejor.getGoles()) {
                mejor = jugadores[i];
            }
        }
        return mejor;
    }
}
```

Los bucles recorren hasta `cuantos`, no hasta `jugadores.length`: las posiciones que aún no se han ocupado valen `null`, y usarlas provocaría un `NullPointerException`.

En la unidad de colecciones sustituirás el array y el contador por un `ArrayList`, que crece solo. La idea de fondo es la misma.

## Cuidado con las referencias compartidas

Un atributo de tipo objeto guarda una **referencia**. Si el mismo objeto se entrega a dos dueños, los dos comparten uno solo:

```java-run
public class Main {
    public static void main(String[] args) {
        Direccion d = new Direccion("Sevilla");
        Cliente ada = new Cliente("Ada", d);
        Cliente alan = new Cliente("Alan", d);     // la misma dirección

        ada.getDireccion().setCiudad("Cádiz");

        System.out.println(alan.getDireccion().getCiudad());
    }
}

class Direccion {
    private String ciudad;

    public Direccion(String ciudad) {
        this.ciudad = ciudad;
    }

    public String getCiudad() {
        return ciudad;
    }

    public void setCiudad(String ciudad) {
        this.ciudad = ciudad;
    }
}

class Cliente {
    private String nombre;
    private Direccion direccion;

    public Cliente(String nombre, Direccion direccion) {
        this.nombre = nombre;
        this.direccion = direccion;
    }

    public Direccion getDireccion() {
        return direccion;
    }
}
```

Alan se ha mudado a Cádiz sin enterarse. A veces compartir es justo lo que se quiere (dos alumnos del mismo grupo deben ver el mismo `Grupo`); otras veces es un error. Cuando cada objeto necesita su propia copia, se crea una nueva en el constructor:

```java
this.direccion = new Direccion(direccion.getCiudad());   // copia defensiva
```

Las clases **inmutables**, como `String` o `LocalDate`, no tienen este problema: como no pueden cambiar, da igual compartirlas.

## Resumen

- Si A **tiene un** B, B es un atributo de A.
- Una clase compuesta **delega** en sus partes en lugar de hacerlo todo ella.
- **Composición**: la parte la crea el todo. **Agregación**: la parte viene de fuera.
- Para «tiene varios», de momento, un array y un contador.

> **Ojo:** Un atributo de tipo objeto vale `null` hasta que se le asigna uno. Si el constructor de `Coche` olvida crear el motor, `coche.arrancar()` falla con un `NullPointerException`.

> **Moka:** Las clases grandes se hacen juntando clases pequeñas. Si una clase tiene diez atributos, mira si tres de ellos son en realidad una `Direccion` esperando a que la saques.
