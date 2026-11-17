Um programa que compila não está terminado: é preciso verificar se ele **faz o que deve**. Os testes não são uma formalidade final, e sim uma parte do desenvolvimento tão importante quanto escrever o código. Nesta unidade você vai aprender a projetá-los com método, a executá-los de forma automática e a procurar os erros quando eles aparecem.

## Para que servem os testes

Testar é **executar um programa com a intenção de encontrar erros**. Essa definição tem uma consequência importante: um teste que encontra um erro é um teste **bem-sucedido**. Os testes podem demonstrar que há erros, mas nunca que não há: um programa com milhões de entradas possíveis não pode ser testado com todas.

Por isso o objetivo é escolher **poucos casos de teste, bem escolhidos**, que tenham a máxima probabilidade de descobrir erros.

## Erro, defeito e falha

Três palavras que costumam ser confundidas:

- **Erro** (engano): a ação humana incorreta. O programador escreve `<` onde devia escrever `<=`.
- **Defeito** (*bug*): o resultado desse engano no código: a condição mal escrita.
- **Falha**: o que se observa ao executar quando o defeito é ativado: o programa diz que um 5 é uma reprovação.

Os testes detectam **falhas**; a depuração procura o **defeito** que as causa.

## Caso de teste

Um **caso de teste** especifica:

| Elemento | Exemplo |
| --- | --- |
| Identificador | CT-03 |
| O que se testa | Cálculo do conceito |
| Pré-condições | O aluno existe |
| Dados de entrada | nota = 5 |
| **Resultado esperado** | «Aprovado» |
| Resultado obtido | (preenchido ao executar) |

O resultado esperado é decidido **antes** de executar, a partir da especificação. Se ele é decidido olhando o que sai, não é um teste.

## Níveis de teste

Os testes são feitos em níveis diferentes, do menor ao maior. Lembre-se do modelo em V da UT1: cada nível verifica uma fase do desenvolvimento.

| Nível | O que testa | Quem | Exemplo |
| --- | --- | --- | --- |
| **Unitários** | Cada unidade (método, classe) separadamente | Programador | `calcularMedia` devolve 7,5 para {5, 10} |
| **De integração** | Se várias unidades funcionam juntas | Programadores | O serviço guarda a nota no banco de dados e ela pode ser lida |
| **De sistema** | O sistema completo em relação aos requisitos | Equipe de testes | Um professor consegue lançar e publicar as notas de uma turma |
| **De aceitação** | Se o sistema satisfaz o cliente | Cliente e usuários | A escola valida o aplicativo antes de usá-lo |

Os unitários são os mais numerosos, rápidos e baratos; os de sistema e de aceitação, os mais lentos e caros. Por isso se desenha a **pirâmide de testes**: muitos unitários na base, menos de integração e poucos de ponta a ponta no topo.

## Tipos de teste segundo o objetivo

- **Funcionais**: verificam o que o sistema faz (os requisitos funcionais).
- **Não funcionais**: verificam como ele faz:
  - **De desempenho** e **de carga**: tempos de resposta, comportamento com muitos usuários ao mesmo tempo.
  - **De segurança**: que não seja possível acessar o que não se deve.
  - **De usabilidade**: que seja fácil de usar.
  - **De compatibilidade**: navegadores, sistemas operacionais e dispositivos diferentes.
- **De regressão**: executar de novo os testes existentes depois de uma mudança, para verificar que nada que funcionava foi quebrado. São o principal motivo para **automatizar** os testes.
- **De fumaça** (*smoke tests*): alguns testes rápidos para verificar se o básico funciona antes de testar a fundo.

## Testes estáticos e dinâmicos

- **Estáticos**: revisa-se o código **sem executá-lo**: revisões entre colegas, inspeções, analisadores de código (UT4).
- **Dinâmicos**: **executa-se** o programa com dados de teste. Dividem-se em duas abordagens que você verá nas próximas lições:
  - **Caixa-preta**: os testes são projetados a partir da especificação, sem olhar o código.
  - **Caixa-branca**: são projetados olhando o código, para percorrer os seus caminhos.

## Testar um método à mão

Antes de automatizar, é assim que um teste se parece: chamar o código com dados escolhidos e comparar com o esperado.

```java-run
public class Main {
    public static void main(String[] args) {
        testar("CT-01", 9.5, "Excelente");
        testar("CT-02", 5.0, "Aprovado");      // valor-limite
        testar("CT-03", 4.99, "Reprovado");
        testar("CT-04", 7.0, "Bom");
    }

    static void testar(String id, double nota, String esperado) {
        String obtido = conceito(nota);
        String estado = obtido.equals(esperado) ? "OK" : "FALHA";
        System.out.println(id + " nota=" + nota + " esperado=" + esperado + " obtido=" + obtido + " → " + estado);
    }

    // Código que se testa: tem um defeito
    static String conceito(double nota) {
        if (nota > 9) return "Excelente";
        if (nota > 7) return "Bom";
        if (nota > 5) return "Aprovado";
        return "Reprovado";
    }
}
```

Os testes CT-02 e CT-04 descobrem o defeito: os limites usam `>` quando deviam usar `>=`. Repare que são justamente os valores **limite**: você verá isso na lição de caixa-preta.

> **Atenção:** Quem escreve o código tende a testar os casos em que já pensou ao programar, que são justamente os que funcionam. Projete os testes a partir da especificação e, se puder, peça para outra pessoa testar o seu código.

> **Moka:** Um teste que passa dá confiança a você; um que falha dá informação. Os dois são valiosos, mas o segundo evita que a falha seja encontrada pelo usuário.
