import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'paradigmas-1',
    type: 'code',
    title: 'De imperativo a funcional',
    prompt:
      'O método `palavrasLongas` está escrito em estilo **imperativo**: cria uma lista vazia e a vai preenchendo em um laço. Reescreva-o em estilo **funcional**, com um único stream e sem modificar variáveis: as palavras com mais de 4 letras, em maiúsculas.\n\nPara a entrada `o sol brilha sobre a montanha`:\n\n```text\n[BRILHA, SOBRE, MONTANHA]\n```',
    starter: java`
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palavras = List.of(teclado.nextLine().split(" "));
        System.out.println(palavrasLongas(palavras));
    }

    static List<String> palavrasLongas(List<String> palavras) {
        List<String> resultado = new ArrayList<>();
        for (String p : palavras) {
            if (p.length() > 4) {
                resultado.add(p.toUpperCase());
            }
        }
        return resultado;
    }
}
`,
    hint: '`return palavras.stream().filter(p -> p.length() > 4).map(String::toUpperCase).toList();`',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> palavras = List.of(teclado.nextLine().split(" "));
        System.out.println(palavrasLongas(palavras));
    }

    static List<String> palavrasLongas(List<String> palavras) {
        return palavras.stream()
                .filter(p -> p.length() > 4)
                .map(String::toUpperCase)
                .toList();
    }
}
`,
    require: [{ pattern: '\\.\\s*stream\\s*\\(\\s*\\)', message: 'Use um stream.' }],
    forbid: [{ pattern: '\\.\\s*add\\s*\\(', message: 'No estilo funcional não se modifica uma lista com `add`.' }],
    tests: [
      { name: 'Exemplo', stdin: 'o sol brilha sobre a montanha\n', expected: '[BRILHA, SOBRE, MONTANHA]\n' },
      { name: 'Nenhuma', stdin: 'eu e tu\n', expected: '[]\n' },
    ],
  },
  {
    id: 'paradigmas-2',
    type: 'quiz',
    title: 'Sintaxe e semântica',
    prompt: 'Um programa compila sem erros, mas calcula mal a média porque divide pelo número errado. Que tipo de erro é?',
    options: ['Léxico', 'Sintático', 'Semântico (de lógica)', 'De compilação'],
    answer: 2,
    explanation: 'A sintaxe está correta (compila), mas o significado não é o que se queria. Esses erros são detectados com testes.',
  },
  {
    id: 'paradigmas-3',
    type: 'quiz',
    title: 'Níveis',
    prompt: 'Qual afirmação sobre a linguagem assembly está correta?',
    options: [
      'É uma linguagem de alto nível independente do processador',
      'Representa as instruções de máquina com mnemônicos e depende do processador',
      'É a linguagem que a JVM executa diretamente',
      'É uma linguagem declarativa',
    ],
    answer: 1,
    explanation: 'Cada instrução de assembly corresponde a uma instrução de máquina de um processador concreto.',
  },
  {
    id: 'paradigmas-4',
    type: 'quiz',
    title: 'Declarativo',
    prompt: 'Qual destas linguagens é **declarativa**?',
    options: ['C', 'Assembly', 'SQL', 'Java em estilo imperativo'],
    answer: 2,
    explanation: 'Em SQL descreve-se quais dados se quer; o gerenciador de banco de dados decide como obtê-los.',
  },
  {
    id: 'paradigmas-5',
    type: 'quiz',
    title: 'Pilares da POO',
    prompt: 'Qual destes **não** é um pilar da programação orientada a objetos?',
    options: ['Encapsulamento', 'Herança', 'Polimorfismo', 'Recursividade'],
    answer: 3,
    explanation: 'A recursividade é uma técnica usada em qualquer paradigma; os pilares da POO são encapsulamento, herança, polimorfismo e abstração.',
  },
  {
    id: 'paradigmas-6',
    type: 'quiz',
    title: 'Tipagem',
    prompt: 'Em Java, `int x = "olá";` não compila. Que característica da linguagem explica isso?',
    options: ['Que ela é interpretada', 'Que ela tem tipagem estática: os tipos são verificados ao compilar', 'Que ela é funcional', 'Que ela é de baixo nível'],
    answer: 1,
    explanation: 'Em uma linguagem de tipagem dinâmica, como Python, o erro apareceria ao executar essa linha.',
  },
];
