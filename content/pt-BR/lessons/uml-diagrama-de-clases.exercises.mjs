import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'uml-1',
    type: 'code',
    title: 'Desenhar uma classe',
    prompt:
      'Escreva um programa que desenhe em texto a caixa UML de uma classe. A entrada tem o nome da classe na primeira linha, depois os atributos, uma linha `--` e depois as operações. A caixa tem a **largura** da linha mais longa mais 4 (duas de borda e um espaço de cada lado); o nome fica **centralizado** (se sobrar um espaço, à direita) e o resto alinhado à esquerda. Use `+`, `-` e `|` para as bordas.\n\nPara a entrada:\n\n```text\nConta\n- saldo: double\n--\n+ getSaldo(): double\n```\n\nA saída é:\n\n```text\n+----------------------+\n|        Conta         |\n+----------------------+\n| - saldo: double      |\n+----------------------+\n| + getSaldo(): double |\n+----------------------+\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String nome = in.readLine().trim();
        List<String> atributos = new ArrayList<>();
        List<String> operacoes = new ArrayList<>();
        List<String> atual = atributos;
        String linha;
        while ((linha = in.readLine()) != null) {
            if (linha.trim().equals("--")) {
                atual = operacoes;
            } else if (!linha.isBlank()) {
                atual.add(linha.trim());
            }
        }

        // Desenhe a caixa

    }
}
`,
    hint: 'Calcule `largura` como o comprimento máximo de todas as linhas (incluindo o nome). A borda é `"+" + "-".repeat(largura + 2) + "+"`. Para centralizar: `esquerda = (largura - nome.length()) / 2` espaços e o resto à direita. Para alinhar à esquerda: `String.format("| %-" + largura + "s |", texto)`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String nome = in.readLine().trim();
        List<String> atributos = new ArrayList<>();
        List<String> operacoes = new ArrayList<>();
        List<String> atual = atributos;
        String linha;
        while ((linha = in.readLine()) != null) {
            if (linha.trim().equals("--")) {
                atual = operacoes;
            } else if (!linha.isBlank()) {
                atual.add(linha.trim());
            }
        }

        int largura = nome.length();
        for (String s : atributos) largura = Math.max(largura, s.length());
        for (String s : operacoes) largura = Math.max(largura, s.length());

        String borda = "+" + "-".repeat(largura + 2) + "+";
        int esquerda = (largura - nome.length()) / 2;
        int direita = largura - nome.length() - esquerda;

        System.out.println(borda);
        System.out.println("| " + " ".repeat(esquerda) + nome + " ".repeat(direita) + " |");
        System.out.println(borda);
        for (String s : atributos) System.out.println(String.format("| %-" + largura + "s |", s));
        System.out.println(borda);
        for (String s : operacoes) System.out.println(String.format("| %-" + largura + "s |", s));
        System.out.println(borda);
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: 'Conta\n- saldo: double\n--\n+ getSaldo(): double\n',
        expected: '+----------------------+\n|        Conta         |\n+----------------------+\n| - saldo: double      |\n+----------------------+\n| + getSaldo(): double |\n+----------------------+\n',
      },
      {
        name: 'Nome mais longo',
        stdin: 'ContaBancaria\n- x: int\n--\n',
        expected: '+---------------+\n| ContaBancaria |\n+---------------+\n| - x: int      |\n+---------------+\n+---------------+\n',
      },
    ],
  },
  {
    id: 'uml-2',
    type: 'quiz',
    title: 'Compartimentos',
    prompt: 'O que contêm, em ordem, os três compartimentos de uma classe na UML?',
    options: ['Atributos, nome, operações', 'Nome, atributos, operações', 'Nome, operações, relacionamentos', 'Pacote, nome, atributos'],
    answer: 1,
    explanation: 'Só o nome é obrigatório; os outros dois podem ser omitidos conforme o nível de detalhe.',
  },
  {
    id: 'uml-3',
    type: 'quiz',
    title: 'Tipos na UML',
    prompt: 'Como se escreve na UML um atributo privado `idade` do tipo inteiro?',
    options: ['`private int idade`', '`- idade: int`', '`+ int: idade`', '`idade(int)`'],
    answer: 1,
    explanation: 'Visibilidade, nome, dois-pontos e tipo: o tipo vem depois.',
  },
  {
    id: 'uml-4',
    type: 'quiz',
    title: 'Estrutural ou de comportamento',
    prompt: 'Qual destes é um diagrama **estrutural**?',
    options: ['De casos de uso', 'De sequência', 'De classes', 'De estados'],
    answer: 2,
    explanation: 'Os estruturais mostram que elementos existem; os de comportamento, o que acontece com o tempo.',
  },
  {
    id: 'uml-5',
    type: 'quiz',
    title: 'Interfaces',
    prompt: 'Como se indica na UML que um elemento é uma interface?',
    options: ['Com o nome em itálico', 'Com o estereótipo «interface» sobre o nome', 'Com o nome sublinhado', 'Com uma borda dupla'],
    answer: 1,
    explanation: 'O itálico indica uma classe ou um método abstrato; o sublinhado, um membro estático.',
  },
  {
    id: 'uml-6',
    type: 'quiz',
    title: 'Encontrar as classes',
    prompt: 'Na frase «O cliente faz pedidos que contêm produtos», que elementos são candidatos a classes?',
    options: ['Faz, contêm', 'Cliente, pedido, produto', 'Só cliente', 'O, que'],
    answer: 1,
    explanation: 'Os substantivos costumam ser classes; os verbos, operações ou relacionamentos.',
  },
];
