import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'binarios-1',
    type: 'code',
    title: 'Guardar números em binário',
    prompt:
      'Leia números inteiros da entrada e guarde-os no arquivo `numeros.dat` com um **`DataOutputStream`** (`writeInt`). Depois, o programa (já escrito) mostra o tamanho do arquivo e os lê.\n\nPara a entrada `5 1500 -3 2000000`:\n\n```text\n16 bytes\n5 1500 -3 2000000 \n```',
    starter: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);

        // Escreva os números em numeros.dat

        System.out.println(Files.size(Path.of("numeros.dat")) + " bytes");
        try (DataInputStream in = new DataInputStream(new FileInputStream("numeros.dat"))) {
            while (true) {
                System.out.print(in.readInt() + " ");
            }
        } catch (EOFException e) {
            System.out.println();
        }
    }
}
`,
    hint: '`try (DataOutputStream out = new DataOutputStream(new FileOutputStream("numeros.dat"))) { while (teclado.hasNextInt()) { out.writeInt(teclado.nextInt()); } }`',
    solution: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);

        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("numeros.dat"))) {
            while (teclado.hasNextInt()) {
                out.writeInt(teclado.nextInt());
            }
        }

        System.out.println(Files.size(Path.of("numeros.dat")) + " bytes");
        try (DataInputStream in = new DataInputStream(new FileInputStream("numeros.dat"))) {
            while (true) {
                System.out.print(in.readInt() + " ");
            }
        } catch (EOFException e) {
            System.out.println();
        }
    }
}
`,
    require: [{ pattern: '\\.\\s*writeInt\\s*\\(', message: 'Escreva os números com `writeInt`.' }],
    tests: [
      { name: 'Exemplo', stdin: '5 1500 -3 2000000\n', expected: '16 bytes\n5 1500 -3 2000000 \n' },
      { name: 'Um', stdin: '42\n', expected: '4 bytes\n42 \n' },
    ],
  },
  {
    id: 'binarios-2',
    type: 'code',
    title: 'Ler registros binários',
    prompt:
      'O programa cria o arquivo `produtos.dat` com registros formados por um texto (`writeUTF`), um `int` (unidades) e um `double` (preço). Leia-o com um **`DataInputStream`** até o final (`EOFException`) e mostre cada produto com o seu valor, e o total.\n\nPara a entrada `teclado 2 30 cabo 10 4,5`:\n\n```text\nteclado: 60,00\ncabo: 45,00\nTotal: 105,00\n```',
    starter: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("produtos.dat"))) {
            while (teclado.hasNext()) {
                out.writeUTF(teclado.next());
                out.writeInt(teclado.nextInt());
                out.writeDouble(teclado.nextDouble());
            }
        }

        // Leia produtos.dat

    }
}
`,
    hint: 'Dentro de um `try` com o `DataInputStream`, um `while (true)` que lê `readUTF`, `readInt` e `readDouble` nessa ordem. No `catch (EOFException e)` mostre o total.',
    solution: java`
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.EOFException;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        try (DataOutputStream out = new DataOutputStream(new FileOutputStream("produtos.dat"))) {
            while (teclado.hasNext()) {
                out.writeUTF(teclado.next());
                out.writeInt(teclado.nextInt());
                out.writeDouble(teclado.nextDouble());
            }
        }

        double total = 0;
        try (DataInputStream in = new DataInputStream(new FileInputStream("produtos.dat"))) {
            while (true) {
                String nome = in.readUTF();
                int unidades = in.readInt();
                double preco = in.readDouble();
                double valor = unidades * preco;
                System.out.printf("%s: %.2f%n", nome, valor);
                total += valor;
            }
        } catch (EOFException e) {
            System.out.printf("Total: %.2f%n", total);
        }
    }
}
`,
    require: [
      { pattern: '\\.\\s*readUTF\\s*\\(', message: 'Leia o nome com `readUTF`.' },
      { pattern: 'catch\\s*\\(\\s*EOFException\\b', message: 'Detecte o final com `EOFException`.' },
    ],
    tests: [
      { name: 'Exemplo', stdin: 'teclado 2 30 cabo 10 4,5\n', expected: 'teclado: 60,00\ncabo: 45,00\nTotal: 105,00\n' },
      { name: 'Vazio', stdin: '\n', expected: 'Total: 0,00\n' },
    ],
  },
  {
    id: 'binarios-3',
    type: 'code',
    title: 'Saltar para o registro',
    prompt:
      'O programa guarda em `notas.dat` as notas de uma turma como inteiros (4 bytes cada uma), com **`RandomAccessFile`**. Complete o método `lerNota(f, posicao)`, que usa `seek` para ir **diretamente** à nota dessa posição (começando em 0) e devolvê-la; se a posição não existir, devolva `-1`.\n\nA entrada tem as notas em uma linha e, na seguinte, as posições a consultar.\n\nPara a entrada:\n\n```text\n7 4 9 5 10\n2 0 8\n```\n\nA saída é:\n\n```text\n9\n7\n-1\n```',
    starter: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] notas = teclado.nextLine().split(" ");
        String[] consultas = teclado.nextLine().split(" ");

        try (RandomAccessFile f = new RandomAccessFile("notas.dat", "rw")) {
            for (String n : notas) {
                f.writeInt(Integer.parseInt(n));
            }
            for (String c : consultas) {
                System.out.println(lerNota(f, Integer.parseInt(c)));
            }
        }
    }

    static int lerNota(RandomAccessFile f, int posicao) throws IOException {
        // Complete
        return 0;
    }
}
`,
    hint: 'O registro começa no byte `posicao * 4`. Ele existe se `posicao >= 0` e `posicao * 4 < f.length()`. Depois: `f.seek(posicao * 4L); return f.readInt();`',
    solution: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] notas = teclado.nextLine().split(" ");
        String[] consultas = teclado.nextLine().split(" ");

        try (RandomAccessFile f = new RandomAccessFile("notas.dat", "rw")) {
            for (String n : notas) {
                f.writeInt(Integer.parseInt(n));
            }
            for (String c : consultas) {
                System.out.println(lerNota(f, Integer.parseInt(c)));
            }
        }
    }

    static int lerNota(RandomAccessFile f, int posicao) throws IOException {
        long inicio = posicao * 4L;
        if (posicao < 0 || inicio >= f.length()) {
            return -1;
        }
        f.seek(inicio);
        return f.readInt();
    }
}
`,
    require: [{ pattern: '\\.\\s*seek\\s*\\(', message: 'Use `seek` para ir até a posição.' }],
    tests: [
      { name: 'Exemplo', stdin: '7 4 9 5 10\n2 0 8\n', expected: '9\n7\n-1\n' },
      { name: 'Última e negativa', stdin: '1 2 3\n2 -1 3\n', expected: '3\n-1\n-1\n' },
    ],
  },
  {
    id: 'binarios-4',
    type: 'code',
    title: 'Modificar sem reescrever',
    prompt:
      'Complete o método `subirNota(f, posicao, pontos)`: ele deve ler a nota guardada nessa posição, somar-lhe os pontos (sem passar de 10) e **escrevê-la no mesmo lugar**, sem mexer no resto do arquivo. Cada nota é um `int` de 4 bytes.\n\nA entrada tem as notas e, depois, pares `posição pontos`.\n\nPara a entrada:\n\n```text\n5 8 3\n0 2 1 5\n```\n\nA saída é:\n\n```text\n7 10 3\n```',
    starter: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] notas = teclado.nextLine().split(" ");
        Scanner mudancas = new Scanner(teclado.nextLine());

        try (RandomAccessFile f = new RandomAccessFile("notas.dat", "rw")) {
            for (String n : notas) {
                f.writeInt(Integer.parseInt(n));
            }
            while (mudancas.hasNextInt()) {
                subirNota(f, mudancas.nextInt(), mudancas.nextInt());
            }
            f.seek(0);
            StringBuilder sb = new StringBuilder();
            while (f.getFilePointer() < f.length()) {
                sb.append(f.readInt()).append(' ');
            }
            System.out.println(sb.toString().trim());
        }
    }

    static void subirNota(RandomAccessFile f, int posicao, int pontos) throws IOException {
        // Complete
    }
}
`,
    hint: '`f.seek(posicao * 4L); int nota = f.readInt(); nota = Math.min(10, nota + pontos); f.seek(posicao * 4L); f.writeInt(nota);` (depois de ler, o ponteiro avançou: volte antes de escrever).',
    solution: java`
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) throws IOException {
        Scanner teclado = new Scanner(System.in);
        String[] notas = teclado.nextLine().split(" ");
        Scanner mudancas = new Scanner(teclado.nextLine());

        try (RandomAccessFile f = new RandomAccessFile("notas.dat", "rw")) {
            for (String n : notas) {
                f.writeInt(Integer.parseInt(n));
            }
            while (mudancas.hasNextInt()) {
                subirNota(f, mudancas.nextInt(), mudancas.nextInt());
            }
            f.seek(0);
            StringBuilder sb = new StringBuilder();
            while (f.getFilePointer() < f.length()) {
                sb.append(f.readInt()).append(' ');
            }
            System.out.println(sb.toString().trim());
        }
    }

    static void subirNota(RandomAccessFile f, int posicao, int pontos) throws IOException {
        f.seek(posicao * 4L);
        int nota = f.readInt();
        nota = Math.min(10, nota + pontos);
        f.seek(posicao * 4L);
        f.writeInt(nota);
    }
}
`,
    require: [{ pattern: '\\.\\s*seek\\s*\\(', message: 'Use `seek` para se posicionar no registro.' }],
    tests: [
      { name: 'Exemplo', stdin: '5 8 3\n0 2 1 5\n', expected: '7 10 3\n' },
      { name: 'Duas vezes a mesma', stdin: '1 1\n1 3 1 4\n', expected: '1 8\n' },
    ],
  },
  {
    id: 'binarios-5',
    type: 'quiz',
    title: 'Tamanho em binário',
    prompt: 'Com `DataOutputStream` escrevem-se três `int` e dois `double`. Quantos bytes o arquivo ocupa?',
    options: ['5', '20', '28', 'Depende dos valores'],
    answer: 2,
    explanation: '3 × 4 + 2 × 8 = 28 bytes. Em binário, o tamanho depende do tipo, não do valor.',
  },
  {
    id: 'binarios-6',
    type: 'quiz',
    title: 'Ler em outra ordem',
    prompt: 'Um programa escreve `writeInt(5)` e depois `writeDouble(2.5)`, e outro o lê com `readDouble()` e depois `readInt()`. O que acontece?',
    options: [
      'Lê 2.5 e 5: Java detecta a ordem',
      'Lança uma exceção indicando que os tipos não coincidem',
      'Lê valores sem sentido, ou chega ao final antes da hora: o arquivo não guarda os tipos',
      'Não compila',
    ],
    answer: 2,
    explanation: 'Um arquivo binário são só bytes. Interpretá-los corretamente depende de lê-los na mesma ordem e com os mesmos tipos.',
  },
];
