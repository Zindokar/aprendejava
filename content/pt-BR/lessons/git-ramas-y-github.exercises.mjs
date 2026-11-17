import { java } from '../../_helpers.mjs';

export default [
  {
    id: 'ramas-1',
    type: 'code',
    title: 'Avanço rápido ou merge?',
    prompt:
      'Cada branch é descrito pela lista dos seus commits, do mais antigo ao mais recente. Ao mesclar o branch `tema` em `main`:\n\n- Se o último commit de `main` está na história de `tema`, basta um **avanço rápido**: mostre `fast-forward`.\n- Se não, é preciso fazer uma **mesclagem de três vias**: mostre `merge` e o **ancestral comum** (o último commit que aparece nas duas histórias).\n- Se o último commit de `tema` já está em `main`, não há nada para mesclar: `já mesclado`.\n\nA primeira linha da entrada é a história de `main` e a segunda, a de `tema`.\n\nPara a entrada:\n\n```text\nC1 C2 C3 C6\nC1 C2 C3 C4 C5\n```\n\nA saída é:\n\n```text\nmerge (ancestral comum: C3)\n```',
    starter: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> main = List.of(teclado.nextLine().trim().split(" "));
        List<String> tema = List.of(teclado.nextLine().trim().split(" "));

    }
}
`,
    hint: 'Verifique primeiro `main.contains(último de tema)` (já mesclado) e depois `tema.contains(último de main)` (fast-forward). Para o ancestral, percorra `tema` a partir do final procurando o primeiro commit que esteja em `main`.',
    solution: java`
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        List<String> main = List.of(teclado.nextLine().trim().split(" "));
        List<String> tema = List.of(teclado.nextLine().trim().split(" "));

        String ultimoMain = main.get(main.size() - 1);
        String ultimoTema = tema.get(tema.size() - 1);

        if (main.contains(ultimoTema)) {
            System.out.println("já mesclado");
        } else if (tema.contains(ultimoMain)) {
            System.out.println("fast-forward");
        } else {
            String ancestral = null;
            for (int i = tema.size() - 1; i >= 0 && ancestral == null; i--) {
                if (main.contains(tema.get(i))) {
                    ancestral = tema.get(i);
                }
            }
            System.out.println("merge (ancestral comum: " + ancestral + ")");
        }
    }
}
`,
    tests: [
      { name: 'Mesclagem de três vias', stdin: 'C1 C2 C3 C6\nC1 C2 C3 C4 C5\n', expected: 'merge (ancestral comum: C3)\n' },
      { name: 'Avanço rápido', stdin: 'a1 a2\na1 a2 b1 b2\n', expected: 'fast-forward\n' },
      { name: 'Já mesclado', stdin: 'x1 x2 x3 x4\nx1 x2\n', expected: 'já mesclado\n' },
      { name: 'Ancestral distante', stdin: 'r m1 m2 m3\nr t1\n', expected: 'merge (ancestral comum: r)\n' },
    ],
  },
  {
    id: 'ramas-2',
    type: 'code',
    title: 'Resolver um conflito',
    prompt:
      'Leia um arquivo com **marcas de conflito** do Git e resolva-o segundo a estratégia indicada na primeira linha: `nossa` (ficar com a parte entre `<<<<<<<` e `=======`), `deles` (a parte entre `=======` e `>>>>>>>`) ou `ambas` (primeiro a nossa e depois a deles). As linhas fora dos conflitos são copiadas como estão e as marcas desaparecem. Pode haver vários conflitos.\n\nPara a entrada:\n\n```text\ndeles\nclass Nota {\n<<<<<<< HEAD\n    double imposto = 0.21;\n=======\n    double imposto = IMPOSTO_PADRAO;\n>>>>>>> nova-busca\n}\n```\n\nA saída é:\n\n```text\nclass Nota {\n    double imposto = IMPOSTO_PADRAO;\n}\n```',
    starter: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String estrategia = in.readLine().trim();

    }
}
`,
    hint: 'Use uma variável de estado: `0` fora do conflito, `1` na parte nossa, `2` na deles. As marcas mudam o estado; nas partes do conflito, guarde as linhas em duas listas e escreva-as ao chegar a `>>>>>>>`.',
    solution: java`
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String estrategia = in.readLine().trim();

        int estado = 0;
        List<String> nossa = new ArrayList<>();
        List<String> deles = new ArrayList<>();
        String linha;
        while ((linha = in.readLine()) != null) {
            if (linha.startsWith("<<<<<<<")) {
                estado = 1;
            } else if (linha.startsWith("=======") && estado == 1) {
                estado = 2;
            } else if (linha.startsWith(">>>>>>>") && estado == 2) {
                if (!estrategia.equals("deles")) nossa.forEach(System.out::println);
                if (!estrategia.equals("nossa")) deles.forEach(System.out::println);
                nossa.clear();
                deles.clear();
                estado = 0;
            } else if (estado == 1) {
                nossa.add(linha);
            } else if (estado == 2) {
                deles.add(linha);
            } else {
                System.out.println(linha);
            }
        }
    }
}
`,
    tests: [
      {
        name: 'Exemplo',
        stdin: 'deles\nclass Nota {\n<<<<<<< HEAD\n    double imposto = 0.21;\n=======\n    double imposto = IMPOSTO_PADRAO;\n>>>>>>> nova-busca\n}\n',
        expected: 'class Nota {\n    double imposto = IMPOSTO_PADRAO;\n}\n',
      },
      {
        name: 'Dois conflitos, ambas',
        stdin: 'ambas\nA\n<<<<<<< HEAD\nB1\n=======\nB2\n>>>>>>> outra\nC\n<<<<<<< HEAD\n=======\nD2\n>>>>>>> outra\n',
        expected: 'A\nB1\nB2\nC\nD2\n',
      },
      {
        name: 'Nossa',
        stdin: 'nossa\n<<<<<<< HEAD\nmeu\n=======\nteu\n>>>>>>> x\n',
        expected: 'meu\n',
      },
    ],
  },
  {
    id: 'ramas-3',
    type: 'quiz',
    title: 'Fast-forward',
    prompt: 'Quando o Git faz uma mesclagem por avanço rápido (*fast-forward*)?',
    options: [
      'Quando os dois branches mudaram os mesmos arquivos',
      'Quando o branch de destino não avançou desde que o outro branch foi criado',
      'Sempre que se usa `git merge`',
      'Quando há conflitos',
    ],
    answer: 1,
    explanation: 'Basta mover o ponteiro do branch; não é preciso commit de merge.',
  },
  {
    id: 'ramas-4',
    type: 'quiz',
    title: 'Push rejeitado',
    prompt: 'O `git push` é rejeitado porque um colega enviou commits antes de você. O que você faz?',
    options: [
      '`git push --force`',
      '`git pull`, resolver os conflitos se houver, e fazer `git push` de novo',
      'Apagar o repositório e cloná-lo de novo',
      'Esperar o seu colega desfazer as mudanças dele',
    ],
    answer: 1,
    explanation: 'Forçar o push apagaria do remoto o trabalho do seu colega.',
  },
  {
    id: 'ramas-5',
    type: 'quiz',
    title: 'Pull request',
    prompt: 'O que é uma *pull request* no GitHub?',
    options: [
      'Um comando para baixar um repositório',
      'Um pedido para mesclar um branch, que a equipe pode revisar e comentar antes de aceitar',
      'Um relatório de erro',
      'Uma cópia de segurança',
    ],
    answer: 1,
    explanation: 'É o ponto central da revisão de código e da integração contínua no GitHub.',
  },
  {
    id: 'ramas-6',
    type: 'quiz',
    title: 'Conflitos',
    prompt: 'Quando ocorre um conflito ao mesclar dois branches?',
    options: [
      'Sempre que os dois branches têm commits novos',
      'Quando os dois branches modificaram as mesmas linhas de um arquivo de forma diferente',
      'Quando um branch tem mais commits que o outro',
      'Quando as mensagens de commit são iguais',
    ],
    answer: 1,
    explanation: 'Se as mudanças estão em áreas diferentes, o Git as combina sozinho.',
  },
];
