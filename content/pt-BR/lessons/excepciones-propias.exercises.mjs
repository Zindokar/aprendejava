import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'propias-1',
    type: 'code',
    title: 'Sua primeira exceção',
    prompt:
      'Crie a exceção **checked** `LotacaoEsgotadaException`, com um construtor que receba a mensagem. O resto do programa já a usa.\n\nO `main` lê quantas pessoas tentam entrar em uma sala com lotação 3.\n\nPara a entrada `5`:\n\n```text\nEntra a pessoa 1\nEntra a pessoa 2\nEntra a pessoa 3\nLotação esgotada (3 pessoas)\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Sala sala = new Sala(3);

        try {
            for (int i = 1; i <= n; i++) {
                sala.entrar();
                System.out.println("Entra a pessoa " + i);
            }
        } catch (LotacaoEsgotadaException e) {
            System.out.println(e.getMessage());
        }
    }
}

// Escreva aqui LotacaoEsgotadaException

class Sala {
    private int lotacao;
    private int dentro;

    Sala(int lotacao) {
        this.lotacao = lotacao;
    }

    void entrar() throws LotacaoEsgotadaException {
        if (dentro == lotacao) {
            throw new LotacaoEsgotadaException("Lotação esgotada (" + lotacao + " pessoas)");
        }
        dentro++;
    }
}
`,
    hint: '`class LotacaoEsgotadaException extends Exception { LotacaoEsgotadaException(String mensagem) { super(mensagem); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();
        Sala sala = new Sala(3);

        try {
            for (int i = 1; i <= n; i++) {
                sala.entrar();
                System.out.println("Entra a pessoa " + i);
            }
        } catch (LotacaoEsgotadaException e) {
            System.out.println(e.getMessage());
        }
    }
}

class LotacaoEsgotadaException extends Exception {
    LotacaoEsgotadaException(String mensagem) {
        super(mensagem);
    }
}

class Sala {
    private int lotacao;
    private int dentro;

    Sala(int lotacao) {
        this.lotacao = lotacao;
    }

    void entrar() throws LotacaoEsgotadaException {
        if (dentro == lotacao) {
            throw new LotacaoEsgotadaException("Lotação esgotada (" + lotacao + " pessoas)");
        }
        dentro++;
    }
}
`,
    require: [{ pattern: 'class\\s+LotacaoEsgotadaException\\s+extends\\s+Exception\\b', message: '`LotacaoEsgotadaException` deve herdar de `Exception` (checked).' }],
    tests: [
      { name: 'Enche', stdin: '5\n', expected: 'Entra a pessoa 1\nEntra a pessoa 2\nEntra a pessoa 3\nLotação esgotada (3 pessoas)\n' },
      { name: 'Todos cabem', stdin: '2\n', expected: 'Entra a pessoa 1\nEntra a pessoa 2\n' },
      { name: 'Exatamente a lotação', stdin: '3\n', expected: 'Entra a pessoa 1\nEntra a pessoa 2\nEntra a pessoa 3\n' },
    ],
  },
  {
    id: 'propias-2',
    type: 'code',
    title: 'Lançar a sua',
    prompt:
      'A exceção `PinIncorretoException` já existe. Complete o método `validar(int pin)` de `Cartao`: se o pin não coincidir com o do cartão, ele deve **lançá-la** com a mensagem `PIN incorreto`; se coincidir, imprime `Acesso permitido`.\n\nO `main` lê até 3 tentativas e para assim que uma estiver correta. O cartão tem o pin `1234`.\n\nPara a entrada `1111 1234 9999`:\n\n```text\nPIN incorreto\nAcesso permitido\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cartao c = new Cartao(1234);

        for (int i = 0; i < 3; i++) {
            try {
                c.validar(teclado.nextInt());
                break;
            } catch (PinIncorretoException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class PinIncorretoException extends Exception {
    PinIncorretoException(String mensagem) {
        super(mensagem);
    }
}

class Cartao {
    private int pin;

    Cartao(int pin) {
        this.pin = pin;
    }

    void validar(int tentativa) throws PinIncorretoException {
        // Complete
    }
}
`,
    hint: '`if (tentativa != pin) { throw new PinIncorretoException("PIN incorreto"); }` e depois a mensagem de sucesso.',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Cartao c = new Cartao(1234);

        for (int i = 0; i < 3; i++) {
            try {
                c.validar(teclado.nextInt());
                break;
            } catch (PinIncorretoException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}

class PinIncorretoException extends Exception {
    PinIncorretoException(String mensagem) {
        super(mensagem);
    }
}

class Cartao {
    private int pin;

    Cartao(int pin) {
        this.pin = pin;
    }

    void validar(int tentativa) throws PinIncorretoException {
        if (tentativa != pin) {
            throw new PinIncorretoException("PIN incorreto");
        }
        System.out.println("Acesso permitido");
    }
}
`,
    require: [{ pattern: 'throw\\s+new\\s+PinIncorretoException', message: 'Lance `PinIncorretoException` com `throw new`.' }],
    tests: [
      { name: 'Na segunda tentativa', stdin: '1111 1234 9999\n', expected: 'PIN incorreto\nAcesso permitido\n' },
      { name: 'Três falhas', stdin: '1 2 3\n', expected: 'PIN incorreto\nPIN incorreto\nPIN incorreto\n' },
      { name: 'De primeira', stdin: '1234 0 0\n', expected: 'Acesso permitido\n' },
    ],
  },
  {
    id: 'propias-3',
    type: 'code',
    title: 'Uma exceção com dados',
    prompt:
      'Complete a exceção `NotaInvalidaException`: além da mensagem (`Nota inválida`), ela deve guardar a **nota** que causou o erro em um atributo privado e oferecê-la com `double getNota()`.\n\nO `main` lê várias notas e, para as inválidas, usa `getNota()`.\n\nPara a entrada `3 7 12,5 -1`:\n\n```text\nGuardada: 7,0\nNota inválida: 12,5\nNota inválida: -1,0\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                double nota = verificar(teclado.nextDouble());
                System.out.printf("Guardada: %.1f%n", nota);
            } catch (NotaInvalidaException e) {
                System.out.printf("%s: %.1f%n", e.getMessage(), e.getNota());
            }
        }
    }

    static double verificar(double nota) throws NotaInvalidaException {
        if (nota < 0 || nota > 10) {
            throw new NotaInvalidaException(nota);
        }
        return nota;
    }
}

class NotaInvalidaException extends Exception {
    // Complete: atributo, construtor e getNota()

}
`,
    hint: '`private final double nota;` e um construtor `NotaInvalidaException(double nota) { super("Nota inválida"); this.nota = nota; }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            try {
                double nota = verificar(teclado.nextDouble());
                System.out.printf("Guardada: %.1f%n", nota);
            } catch (NotaInvalidaException e) {
                System.out.printf("%s: %.1f%n", e.getMessage(), e.getNota());
            }
        }
    }

    static double verificar(double nota) throws NotaInvalidaException {
        if (nota < 0 || nota > 10) {
            throw new NotaInvalidaException(nota);
        }
        return nota;
    }
}

class NotaInvalidaException extends Exception {
    private final double nota;

    NotaInvalidaException(double nota) {
        super("Nota inválida");
        this.nota = nota;
    }

    double getNota() {
        return nota;
    }
}
`,
    require: [{ pattern: 'super\\s*\\(\\s*"Nota inválida"\\s*\\)', message: 'Passe a mensagem `"Nota inválida"` para a superclasse com `super(...)`.' }],
    tests: [
      { name: 'Exemplo', stdin: '3 7 12,5 -1\n', expected: 'Guardada: 7,0\nNota inválida: 12,5\nNota inválida: -1,0\n' },
      { name: 'Todas válidas', stdin: '2 0 10\n', expected: 'Guardada: 0,0\nGuardada: 10,0\n' },
    ],
  },
  {
    id: 'propias-4',
    type: 'code',
    title: 'Uma família de exceções',
    prompt:
      'Crie uma hierarquia de exceções **checked** para um sistema de reservas:\n\n- `ReservaException`, que herda de `Exception` e recebe a mensagem.\n- `DataPassadaException` e `QuartoOcupadoException`, que herdam de `ReservaException`. Seus construtores **não** recebem nada: passam para a superclasse as mensagens `A data já passou` e `Quarto ocupado`, respectivamente.\n\nO `main` lê vários dias e quartos; hoje é o dia 10 e o quarto 101 está ocupado.\n\nPara a entrada `3 5 102 12 101 15 103`:\n\n```text\nData: A data já passou\nOutro problema: Quarto ocupado\nReserva feita: dia 15, quarto 103\n```',
    starter: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            int dia = teclado.nextInt();
            int quarto = teclado.nextInt();
            try {
                reservar(dia, quarto);
                System.out.println("Reserva feita: dia " + dia + ", quarto " + quarto);
            } catch (DataPassadaException e) {
                System.out.println("Data: " + e.getMessage());
            } catch (ReservaException e) {
                System.out.println("Outro problema: " + e.getMessage());
            }
        }
    }

    static void reservar(int dia, int quarto) throws ReservaException {
        if (dia < 10) {
            throw new DataPassadaException();
        }
        if (quarto == 101) {
            throw new QuartoOcupadoException();
        }
    }
}

// Escreva aqui as três exceções
`,
    hint: '`class DataPassadaException extends ReservaException { DataPassadaException() { super("A data já passou"); } }`',
    solution: java`
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int n = teclado.nextInt();

        for (int i = 0; i < n; i++) {
            int dia = teclado.nextInt();
            int quarto = teclado.nextInt();
            try {
                reservar(dia, quarto);
                System.out.println("Reserva feita: dia " + dia + ", quarto " + quarto);
            } catch (DataPassadaException e) {
                System.out.println("Data: " + e.getMessage());
            } catch (ReservaException e) {
                System.out.println("Outro problema: " + e.getMessage());
            }
        }
    }

    static void reservar(int dia, int quarto) throws ReservaException {
        if (dia < 10) {
            throw new DataPassadaException();
        }
        if (quarto == 101) {
            throw new QuartoOcupadoException();
        }
    }
}

class ReservaException extends Exception {
    ReservaException(String mensagem) {
        super(mensagem);
    }
}

class DataPassadaException extends ReservaException {
    DataPassadaException() {
        super("A data já passou");
    }
}

class QuartoOcupadoException extends ReservaException {
    QuartoOcupadoException() {
        super("Quarto ocupado");
    }
}
`,
    require: [
      { pattern: 'class\\s+ReservaException\\s+extends\\s+Exception\\b', message: '`ReservaException` deve herdar de `Exception`.' },
      { pattern: 'class\\s+DataPassadaException\\s+extends\\s+ReservaException\\b', message: '`DataPassadaException` deve herdar de `ReservaException`.' },
      { pattern: 'class\\s+QuartoOcupadoException\\s+extends\\s+ReservaException\\b', message: '`QuartoOcupadoException` deve herdar de `ReservaException`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: '3 5 102 12 101 15 103\n', expected: 'Data: A data já passou\nOutro problema: Quarto ocupado\nReserva feita: dia 15, quarto 103\n' },
      { name: 'As duas causas: ganha a data', stdin: '1 3 101\n', expected: 'Data: A data já passou\n' },
      { name: 'Hoje mesmo', stdin: '1 10 200\n', expected: 'Reserva feita: dia 10, quarto 200\n' },
    ],
  },
  {
    id: 'propias-5',
    type: 'quiz',
    title: 'Checked ou unchecked',
    prompt: 'Você declara `class ProdutoEsgotadoException extends RuntimeException`. O que isso implica?',
    options: [
      'Que os métodos que a lançam devem declará-la com `throws`',
      'Que ela é unchecked: o compilador não obriga a capturá-la nem a declará-la',
      'Que ela não pode ser capturada com `catch`',
      'Que ela não pode ter mensagem',
    ],
    answer: 1,
    explanation: 'Tudo o que herda de `RuntimeException` é unchecked. Ela pode ser capturada como qualquer outra.',
  },
  {
    id: 'propias-6',
    type: 'quiz',
    title: 'A mensagem',
    prompt: 'Por que o construtor de uma exceção própria costuma chamar `super(mensagem)`?',
    options: [
      'Porque é obrigatório para compilar',
      'Para que `getMessage()`, herdado de `Throwable`, devolva esse texto',
      'Para que a exceção seja checked',
      'Para que ela seja impressa automaticamente na tela',
    ],
    answer: 1,
    explanation: 'A mensagem é guardada na superclasse; sem passá-la, `getMessage()` devolveria `null`.',
  },
];
