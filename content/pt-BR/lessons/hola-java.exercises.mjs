import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'hola-java-1',
    type: 'code',
    title: 'Cumprimente o Java',
    prompt: 'Complete o programa para que ele escreva na tela exatamente:\n\n```text\nOlá, Java!\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        // Escreva aqui a sua instrução

    }
}
`,
    hint: 'Use `System.out.println("...")` com o texto entre aspas duplas e termine com ponto e vírgula.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, Java!");
    }
}
`,
    tests: [{ name: 'Imprime a saudação', expected: 'Olá, Java!\n' }],
  },
  {
    id: 'hola-java-2',
    type: 'code',
    title: 'Sua ficha de aluno',
    prompt:
      'Escreva um programa que mostre esta ficha em **três linhas**, usando três instruções `println`:\n\n```text\nNome: Ada Lovelace\nCurso: DAM\nAno: 1\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {

    }
}
`,
    hint: 'As instruções são executadas em ordem. Cada `println` escreve uma linha.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Nome: Ada Lovelace");
        System.out.println("Curso: DAM");
        System.out.println("Ano: 1");
    }
}
`,
    tests: [{ name: 'Mostra as três linhas', expected: 'Nome: Ada Lovelace\nCurso: DAM\nAno: 1\n' }],
  },
  {
    id: 'hola-java-3',
    type: 'code',
    title: 'Cace os erros',
    prompt:
      'Este programa tem **três erros de compilação**. Execute, leia as mensagens do compilador e corrija até que ele imprima:\n\n```text\nCompila de primeira\n```',
    starter: java`
public class Main {
    public static void main(String[] args) {
        system.out.Println("Compila de primeira)
    }
}
`,
    hint: 'Confira as maiúsculas de `System` e `println`, as aspas de fechamento e o ponto e vírgula final.',
    solution: java`
public class Main {
    public static void main(String[] args) {
        System.out.println("Compila de primeira");
    }
}
`,
    tests: [{ name: 'Compila e imprime a frase', expected: 'Compila de primeira\n' }],
  },
  {
    id: 'hola-java-4',
    type: 'quiz',
    title: 'Do fonte ao bytecode',
    prompt: 'O que o compilador `javac` gera a partir de `Main.java`?',
    options: [
      'Um executável `Main.exe` específico do Windows',
      'Um arquivo `Main.class` com bytecode que a JVM executa',
      'Nada: Java é uma linguagem interpretada linha a linha',
      'Código de máquina do processador em que é compilado',
    ],
    answer: 1,
    explanation: 'O bytecode é independente de plataforma; cada sistema tem a sua JVM, que é quem o executa.',
  },
];
