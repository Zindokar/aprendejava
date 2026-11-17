Um diagrama de classes de projeto contém quase toda a informação necessária para escrever o esqueleto do código: classes, atributos com o seu tipo e visibilidade, cabeçalhos dos métodos, heranças e relacionamentos. Passar do diagrama ao código se chama **engenharia direta** (*forward engineering*), e pode ser feito à mão ou com ferramentas que o **geram** automaticamente.

## Regras de tradução

| No diagrama | Em Java |
| --- | --- |
| Classe | `class Nome { }` no seu próprio arquivo `Nome.java` |
| Classe abstrata (itálico) | `abstract class` |
| «interface» | `interface` |
| «enumeration» | `enum` |
| Atributo `- x : int` | `private int x;` |
| Atributo `{readOnly}` | `final` |
| Membro sublinhado | `static` |
| Operação `+ f(a : int) : double` | `public double f(int a) { ... }` |
| Operação em itálico | `abstract` (sem corpo) |
| Generalização `A <\|-- B` | `class B extends A` |
| Realização `I <\|.. C` | `class C implements I` |
| Associação navegável com multiplicidade `1` ou `0..1` | Atributo do tipo da outra classe |
| Associação navegável com multiplicidade `*` | Atributo `List<Outra>` (ou `Set`) |
| Composição | A classe cria as suas partes (`new` dentro) |
| Agregação | A classe recebe as suas partes (pelo construtor ou por um método) |
| Dependência | Parâmetro ou variável local, sem atributo |
| Pacote | `package` e pasta |

## Um exemplo completo

```plantuml codigo
@startuml
enum Estado {
  PENDENTE
  ENVIADO
  ENTREGUE
}

class Cliente {
  - nome : String
  + Cliente(nome : String)
  + getNome() : String
}

class Pedido {
  - {static} proximo : int = 1
  - numero : int {readOnly}
  - estado : Estado
  + Pedido(cliente : Cliente)
  + adicionar(produto : String, preco : double)
  + enviar()
  + total() : double
}

class Item {
  - produto : String
  - preco : double
}

Pedido "0..*" --> "1" Cliente
Pedido "1" *-- "1..*" Item
Pedido --> "1" Estado
@enduml
```

Aplicando as regras, o esqueleto é:

```java
enum Estado { PENDENTE, ENVIADO, ENTREGUE }

public class Pedido {
    private static int proximo = 1;
    private final int numero;
    private Estado estado;
    private Cliente cliente;                        // associação 1 → atributo
    private List<Item> itens = new ArrayList<>();   // composição 1..* → lista, criados dentro

    public Pedido(Cliente cliente) { }
    public void adicionar(String produto, double preco) { }
    public void enviar() { }
    public double total() { return 0; }
}
```

O diagrama dá a **estrutura**; o **corpo** dos métodos é escrito pelo programador a partir dos requisitos (ou dos diagramas de comportamento da próxima unidade).

## Geração automática

As ferramentas de modelagem (StarUML, Visual Paradigm, Modelio, Enterprise Architect) podem **gerar o código** a partir do diagrama: criam um arquivo por classe com os atributos, os cabeçalhos dos métodos (vazios ou com um `TODO`), as heranças e os atributos das associações.

Vantagens:

- Economiza o trabalho repetitivo e evita erros de transcrição.
- Garante que o código comece fiel ao projeto.

Limitações:

- Só gera o esqueleto: a lógica precisa ser escrita.
- Se depois o código for mudado à mão, o diagrama fica **desatualizado**. Algumas ferramentas permitem a **engenharia de ida e volta** (*round-trip*): regenerar o código sem perder o que foi escrito e atualizar o diagrama com as mudanças do código.

## Desenvolvimento dirigido por modelos

Levando a ideia ao extremo, o **desenvolvimento dirigido por modelos** (MDD, *Model-Driven Development*) propõe que o modelo seja o produto principal e que o código seja gerado quase por completo a partir dele. É usado em alguns domínios (sistemas embarcados, aplicações de gestão muito padronizadas), mas na maioria dos projetos o diagrama é uma ferramenta de projeto e de comunicação, e o código é escrito à mão.

> **Atenção:** Um diagrama de projeto diz **que** classes existem e **que** métodos elas têm, mas não **como** funcionam. Gerar o código não é programar: é preparar o terreno para programar.

> **Moka:** Pratique a tradução nas duas direções até ela ficar automática: ao ler um diagrama, ver o código; ao ler código, ver o diagrama.
