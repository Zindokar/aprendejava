Um dicionário relaciona cada palavra com sua definição; uma agenda, cada nome com um telefone; um boletim, cada aluno com sua nota. Em todos os casos procura-se **por uma chave** para obter **um valor**. Essa estrutura é um **mapa** (`Map`), e provavelmente é a coleção mais útil de todas.

## Chave → valor

Um `Map<K, V>` guarda pares **chave → valor**. As chaves não se repetem; os valores podem se repetir.

```java-run
import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> idades = new HashMap<>();

        idades.put("Ada", 36);
        idades.put("Alan", 41);
        idades.put("Grace", 85);

        System.out.println(idades.get("Alan"));       // 41
        System.out.println(idades.get("Linus"));      // null: não existe
        System.out.println(idades.size());

        idades.put("Ada", 37);                         // mesma chave: substitui
        System.out.println(idades.get("Ada"));
    }
}
```

- `put(chave, valor)` acrescenta o par. Se a chave já existia, **substitui** o valor anterior.
- `get(chave)` devolve o valor, ou **`null`** se a chave não estiver lá.

## Operações principais

| Método | O que faz |
| --- | --- |
| `put(k, v)` | Guarda o par (ou substitui o valor) |
| `get(k)` | Valor associado a `k`, ou `null` |
| `getOrDefault(k, d)` | Valor associado a `k`, ou `d` se não estiver |
| `containsKey(k)` | A chave existe? |
| `containsValue(v)` | Algum par tem esse valor? |
| `remove(k)` | Apaga o par com essa chave |
| `size()`, `isEmpty()`, `clear()` | Como no resto das coleções |
| `putIfAbsent(k, v)` | Só guarda se a chave não existia |

## Percorrer um mapa

Um mapa não é uma `Collection`, então não é percorrido diretamente. Ele oferece três «visões»:

```java-run
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Double> notas = new TreeMap<>();
        notas.put("Grace", 9.5);
        notas.put("Ada", 8.0);
        notas.put("Alan", 7.25);

        // Só as chaves
        for (String nome : notas.keySet()) {
            System.out.println(nome);
        }

        // Só os valores
        double soma = 0;
        for (double n : notas.values()) {
            soma += n;
        }
        System.out.println("Soma: " + soma);

        // Os pares completos
        for (Map.Entry<String, Double> e : notas.entrySet()) {
            System.out.println(e.getKey() + " -> " + e.getValue());
        }
    }
}
```

Cada `Map.Entry` é um par com `getKey()` e `getValue()`. Percorrer `entrySet()` é a forma mais eficiente quando você precisa das duas coisas.

## HashMap, TreeMap e LinkedHashMap

As três implementações correspondem às dos conjuntos (aliás, um `HashSet` é por dentro um `HashMap` que só usa as chaves):

| Implementação | Ordem das chaves ao percorrer | Velocidade |
| --- | --- | --- |
| `HashMap` | Nenhuma garantida | A mais rápida |
| `LinkedHashMap` | Ordem de inserção | Quase igual |
| `TreeMap` | Ordenadas | Um pouco mais lenta |

`TreeMap` oferece ainda `firstKey()`, `lastKey()`, `headMap(k)`, `tailMap(k)`… como `TreeSet`.

## O padrão contador

O uso estrela dos mapas: **contar** quantas vezes cada coisa aparece.

```java-run
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String texto = "o cachorro e o gato e o papagaio";
        Map<String, Integer> contagem = new TreeMap<>();

        for (String palavra : texto.split(" ")) {
            int anterior = contagem.getOrDefault(palavra, 0);
            contagem.put(palavra, anterior + 1);
        }
        System.out.println(contagem);
    }
}
```

`getOrDefault(palavra, 0)` evita o `null` na primeira vez que uma palavra aparece. Há uma forma ainda mais curta: `contagem.merge(palavra, 1, Integer::sum);`, que significa «se não estiver, ponha 1; se estiver, some 1».

## Mapas com listas como valor

O valor pode ser qualquer coisa, inclusive uma coleção. Assim se **agrupa**:

```java-run
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        String[] alunos = { "Ada:DAM", "Alan:ASIR", "Grace:DAM", "Linus:ASIR", "Margaret:DAW" };
        Map<String, List<String>> porCurso = new TreeMap<>();

        for (String a : alunos) {
            String[] partes = a.split(":");
            porCurso.computeIfAbsent(partes[1], c -> new ArrayList<>()).add(partes[0]);
        }

        for (Map.Entry<String, List<String>> e : porCurso.entrySet()) {
            System.out.println(e.getKey() + ": " + e.getValue());
        }
    }
}
```

`computeIfAbsent(chave, função)` devolve a lista dessa chave e, se ela ainda não existir, cria-a primeiro. Sem ele seria preciso escrever:

```java
if (!porCurso.containsKey(curso)) {
    porCurso.put(curso, new ArrayList<>());
}
porCurso.get(curso).add(nome);
```

## Chaves de classes próprias

Como no `HashSet`, um `HashMap` usa `hashCode` e `equals` das **chaves**. Se você usar objetos seus como chave, eles devem redefinir os dois métodos (ou ser records, que já os trazem). O mais comum é usar como chave uma `String`, um número ou um `enum`.

> **Atenção:** `get` devolve `null` se a chave não estiver lá, e desempacotar esse `null` em um `int` lança `NullPointerException`: `int n = mapa.get("x");` falha se `"x"` não existir. Use `getOrDefault` ou verifique antes com `containsKey`.

> **Moka:** Quando um problema diz «para cada X, Y», pense em um mapa de X para Y. Para cada palavra, quantas vezes; para cada curso, seus alunos; para cada produto, seu preço.
