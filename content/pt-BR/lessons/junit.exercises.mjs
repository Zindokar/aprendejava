import { java } from '../../_helpers.mjs';

// ---------- Exercício 1: Desconto ----------
const DESCONTO_MAIN = java`
import static org.junit.jupiter.api.Assertions.*;
import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.jupiter.api.Test;
import org.junit.platform.launcher.Launcher;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;
import org.junit.platform.launcher.listeners.SummaryGeneratingListener;

// Main executa os seus testes com JUnit 5, como a IDE faria, contra o código correto
// e contra três versões com erros (mutantes). Não é preciso modificá-lo.
public class Main {
    public static void main(String[] args) {
        Desconto.mutante = 0;
        long falhas = executar(DescontoTest.class, true);
        System.out.println(falhas == 0 ? "Com o código correto: todos passaram" : "Com o código correto: " + falhas + " falham");

        int detectados = 0;
        for (int m = 1; m <= 3; m++) {
            Desconto.mutante = m;
            if (executar(DescontoTest.class, false) > 0) {
                detectados++;
            }
        }
        System.out.println("Mutantes detectados: " + detectados + " de 3");
    }

    static final Launcher JUNIT = LauncherFactory.create();

    // Executa os testes da classe com JUnit e devolve quantos falham.
    static long executar(Class<?> classe, boolean mostrar) {
        SummaryGeneratingListener resumo = new SummaryGeneratingListener();
        JUNIT.execute(LauncherDiscoveryRequestBuilder.request().selectors(selectClass(classe)).build(), resumo);
        if (mostrar) {
            resumo.getSummary().getFailures().forEach(f -> System.out.println("  ✘ " + f.getTestIdentifier().getDisplayName() + ": " + f.getException().getMessage()));
        }
        return resumo.getSummary().getTotalFailureCount();
    }
}

// Classe que se testa. NÃO A MODIFIQUE: o número "mutante" ativa versões
// com erros introduzidos de propósito para verificar se os seus testes os detectam.
class Desconto {
    static int mutante = 0;

    // Devolve o preço depois de aplicar a porcentagem de desconto (de 0 a 100).
    // Se a porcentagem estiver fora desse intervalo, lança IllegalArgumentException.
    static double aplicar(double preco, int porcentagem) {
        if (porcentagem < 0 && mutante != 1) {
            throw new IllegalArgumentException("Porcentagem negativa");
        }
        if (mutante == 2 ? porcentagem >= 100 : porcentagem > 100) {
            throw new IllegalArgumentException("Porcentagem maior que 100");
        }
        if (mutante == 3) {
            return preco * porcentagem / 100;
        }
        return preco * (100 - porcentagem) / 100;
    }
}
`;

// ---------- Exercício 2: Pilha ----------
const PILHA_MAIN = java`
import static org.junit.jupiter.api.Assertions.*;
import static org.junit.platform.engine.discovery.DiscoverySelectors.selectClass;

import org.junit.jupiter.api.Test;
import org.junit.platform.launcher.Launcher;
import org.junit.platform.launcher.core.LauncherDiscoveryRequestBuilder;
import org.junit.platform.launcher.core.LauncherFactory;
import org.junit.platform.launcher.listeners.SummaryGeneratingListener;

// Main executa os seus testes com JUnit 5, como a IDE faria, contra o código correto
// e contra três versões com erros (mutantes). Não é preciso modificá-lo.
public class Main {
    public static void main(String[] args) {
        Pilha.mutante = 0;
        long falhas = executar(PilhaTest.class, true);
        System.out.println(falhas == 0 ? "Com o código correto: todos passaram" : "Com o código correto: " + falhas + " falham");

        int detectados = 0;
        for (int m = 1; m <= 3; m++) {
            Pilha.mutante = m;
            if (executar(PilhaTest.class, false) > 0) {
                detectados++;
            }
        }
        System.out.println("Mutantes detectados: " + detectados + " de 3");
    }

    static final Launcher JUNIT = LauncherFactory.create();

    // Executa os testes da classe com JUnit e devolve quantos falham.
    static long executar(Class<?> classe, boolean mostrar) {
        SummaryGeneratingListener resumo = new SummaryGeneratingListener();
        JUNIT.execute(LauncherDiscoveryRequestBuilder.request().selectors(selectClass(classe)).build(), resumo);
        if (mostrar) {
            resumo.getSummary().getFailures().forEach(f -> System.out.println("  ✘ " + f.getTestIdentifier().getDisplayName() + ": " + f.getException().getMessage()));
        }
        return resumo.getSummary().getTotalFailureCount();
    }
}

// Classe que se testa. NÃO A MODIFIQUE: o número "mutante" ativa versões com erros.
// Uma pilha de textos: empilhar() coloca em cima, desempilhar() tira e devolve o de cima,
// estaVazia() diz se ela não tem elementos. Desempilhar uma pilha vazia lança IllegalStateException.
class Pilha {
    static int mutante = 0;
    private final java.util.ArrayList<String> dados = new java.util.ArrayList<>();

    void empilhar(String s) {
        dados.add(s);
    }

    String desempilhar() {
        if (dados.isEmpty()) {
            if (mutante == 3) return null;
            throw new IllegalStateException("Pilha vazia");
        }
        return mutante == 2 ? dados.remove(0) : dados.remove(dados.size() - 1);
    }

    boolean estaVazia() {
        return mutante == 1 ? dados.size() <= 1 : dados.isEmpty();
    }
}
`;

export default [
  {
    id: 'junit-1',
    type: 'code',
    title: 'Testes que detectam erros',
    prompt:
      'Escreva em `DescontoTest` os testes unitários do método `Desconto.aplicar(preco, porcentagem)`, que devolve o preço com o desconto aplicado e lança `IllegalArgumentException` se a porcentagem não estiver entre **0 e 100** (ambos válidos).\n\nO programa executa os seus testes com o código correto (todos devem passar) e depois contra **três versões com erros** escondidos (devem falhar com cada uma). Pense nas classes de equivalência e nos **valores-limite**. Use `assertEquals(esperado, obtido, 0.001)` para comparar decimais e `assertThrows` para as exceções.\n\nSe algum teste falhar com o código correto, mostra-se qual e por quê. Quando tudo estiver certo, a saída será:\n\n```text\nCom o código correto: todos passaram\nMutantes detectados: 3 de 3\n```',
    starter:
      DESCONTO_MAIN +
      java`
class DescontoTest {

    @Test
    void dezPorCentoDeCem() {
        assertEquals(90.0, Desconto.aplicar(100, 10), 0.001);
    }

    // Acrescente aqui mais testes

}
`,
    hint: 'São necessários, pelo menos: um caso normal (já está aí), uma porcentagem negativa que lance a exceção, o limite 100 (é válido e deixa o preço em 0) e um caso que distinga «desconto» de «o que se paga» com uma porcentagem diferente de 50.',
    solution:
      DESCONTO_MAIN +
      java`
class DescontoTest {

    @Test
    void dezPorCentoDeCem() {
        assertEquals(90.0, Desconto.aplicar(100, 10), 0.001);
    }

    @Test
    void porcentagemNegativaLancaExcecao() {
        assertThrows(IllegalArgumentException.class, () -> Desconto.aplicar(100, -1));
    }

    @Test
    void cemPorCentoDeixaOPrecoEmZero() {
        assertEquals(0.0, Desconto.aplicar(80, 100), 0.001);
    }

    @Test
    void maisDeCemLancaExcecao() {
        assertThrows(IllegalArgumentException.class, () -> Desconto.aplicar(80, 101));
    }

    @Test
    void zeroPorCentoNaoMudaOPreco() {
        assertEquals(80.0, Desconto.aplicar(80, 0), 0.001);
    }
}
`,
    require: [{ pattern: 'assertThrows\\s*\\(', message: 'Teste também os casos em que uma exceção deve ser lançada, com `assertThrows`.' }],
    forbid: [{ pattern: 'class\\s+DescontoTest[\\s\\S]*?\\bmutante\\b', message: 'Os testes não devem consultar a variável `mutante`: eles precisam detectar os erros pelo resultado.' }],
    tests: [{ name: 'Testes e mutantes', expected: 'Com o código correto: todos passaram\nMutantes detectados: 3 de 3\n' }],
  },
  {
    id: 'junit-2',
    type: 'code',
    title: 'Testar uma pilha',
    prompt:
      'Escreva os testes da classe `Pilha` em `PilhaTest`. Segundo a sua especificação:\n\n- Uma pilha nova está vazia; depois de empilhar algo, não está mais.\n- `desempilhar()` devolve o **último** elemento empilhado.\n- Desempilhar uma pilha vazia lança `IllegalStateException`.\n\nComo no exercício anterior, os seus testes devem passar com a classe correta e detectar as **três versões com erros**. Atenção: um dos erros só aparece quando a pilha tem **um único** elemento.\n\nQuando tudo estiver certo, a saída será:\n\n```text\nCom o código correto: todos passaram\nMutantes detectados: 3 de 3\n```',
    starter:
      PILHA_MAIN +
      java`
class PilhaTest {

    @Test
    void pilhaNovaEstaVazia() {
        Pilha p = new Pilha();
        assertTrue(p.estaVazia());
    }

    // Acrescente aqui mais testes

}
`,
    hint: 'Teste que depois de empilhar um único elemento a pilha não está vazia; que ao empilhar «a» e «b» desempilha-se primeiro «b»; e que desempilhar uma pilha vazia lança `IllegalStateException`.',
    solution:
      PILHA_MAIN +
      java`
class PilhaTest {

    @Test
    void pilhaNovaEstaVazia() {
        Pilha p = new Pilha();
        assertTrue(p.estaVazia());
    }

    @Test
    void comUmElementoNaoEstaVazia() {
        Pilha p = new Pilha();
        p.empilhar("a");
        assertFalse(p.estaVazia());
    }

    @Test
    void desempilhaOUltimoEmpilhado() {
        Pilha p = new Pilha();
        p.empilhar("a");
        p.empilhar("b");
        assertEquals("b", p.desempilhar());
        assertEquals("a", p.desempilhar());
    }

    @Test
    void desempilharVaziaLancaExcecao() {
        Pilha p = new Pilha();
        assertThrows(IllegalStateException.class, () -> p.desempilhar());
    }
}
`,
    forbid: [{ pattern: 'class\\s+PilhaTest[\\s\\S]*?\\bmutante\\b', message: 'Os testes não devem consultar a variável `mutante`.' }],
    tests: [{ name: 'Testes e mutantes', expected: 'Com o código correto: todos passaram\nMutantes detectados: 3 de 3\n' }],
  },
  {
    id: 'junit-3',
    type: 'quiz',
    title: 'A ordem dos argumentos',
    prompt: 'Em `assertEquals(a, b)` do JUnit, o que vai em cada posição?',
    options: ['Primeiro o obtido, depois o esperado', 'Primeiro o esperado, depois o obtido', 'A ordem tanto faz', 'Os dois são o valor esperado'],
    answer: 1,
    explanation: 'Se forem invertidos, a mensagem de erro diz o contrário do que acontece.',
  },
  {
    id: 'junit-4',
    type: 'quiz',
    title: 'BeforeEach',
    prompt: 'Quando é executado um método anotado com `@BeforeEach`?',
    options: ['Uma vez antes de todos os testes', 'Antes de cada um dos testes', 'Depois de cada teste', 'Só se um teste falhar'],
    answer: 1,
    explanation: 'Serve para preparar um estado limpo para cada teste; `@BeforeAll` é executado uma única vez.',
  },
  {
    id: 'junit-5',
    type: 'quiz',
    title: 'Comparar decimais',
    prompt: 'Por que se usa `assertEquals(0.3, resultado, 0.0001)` em vez de `assertEquals(0.3, resultado)` com números decimais?',
    options: [
      'Porque é mais rápido',
      'Porque os `double` têm erros de arredondamento e podem não ser exatamente iguais',
      'Porque o JUnit não aceita `double`',
      'Porque o terceiro argumento é o número de tentativas',
    ],
    answer: 1,
    explanation: '`0.1 + 0.2` vale `0.30000000000000004`; o *delta* admite essa pequena diferença.',
  },
  {
    id: 'junit-6',
    type: 'quiz',
    title: 'TDD',
    prompt: 'Qual é a ordem do ciclo do TDD?',
    options: [
      'Código, teste, documentação',
      'Teste que falha (vermelho), código mínimo que o faz passar (verde), refatoração',
      'Projeto, código, testes de aceitação',
      'Refatorar, testar, programar',
    ],
    answer: 1,
    explanation: 'Vermelho, verde, refatorar: um ciclo curto que se repete para cada pequena funcionalidade.',
  },
];
