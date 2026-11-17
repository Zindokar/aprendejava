O processador só entende instruções binárias do seu conjunto de instruções; as pessoas escrevem `if`, `for` e `System.out.println`. Entre o que o programador escreve e o que a máquina executa há um caminho com várias etapas, e em cada uma o programa tem uma forma diferente: **código-fonte**, **código objeto** e **código executável**.

## Código-fonte

O **código-fonte** é o programa tal como o programador o escreve, em uma linguagem de programação, em arquivos de texto: `Main.java`, `app.py`, `programa.c`. É legível por pessoas, é editado com qualquer editor e é o que se guarda no controle de versões.

```java
public class Main {
    public static void main(String[] args) {
        int total = 2 + 3;
        System.out.println(total);
    }
}
```

## Código objeto

O **código objeto** é o resultado de **traduzir** o código-fonte com um compilador. Já não é texto: é código binário próximo ao da máquina (ou ao de uma máquina virtual), mas ainda **não pode ser executado** sozinho, porque faltam peças: as funções das bibliotecas que ele usa, o código de inicialização do sistema operacional…

Em linguagens como C, compilar `programa.c` produz `programa.o` (código objeto).

## Código executável

O **código executável** é obtido **ligando** (*linking*) o código objeto com as bibliotecas de que ele precisa. O **ligador** (*linker*) junta todas as peças e resolve as referências entre elas. O resultado é um arquivo que o sistema operacional pode carregar na memória e executar diretamente: um `.exe` no Windows, um binário ELF no Linux.

```text
  programa.c ──[compilador]──► programa.o ──┐
                                            ├──[ligador]──► programa.exe
  bibliotecas (.lib, .a, .so) ──────────────┘
   (código-fonte)           (código objeto)         (código executável)
```

A ligação pode ser:

- **Estática**: o código das bibliotecas é copiado para dentro do executável. O arquivo é maior, mas não depende de nada externo.
- **Dinâmica**: o executável só guarda referências às bibliotecas (`.dll` no Windows, `.so` no Linux), que são carregadas ao executar. Ocupa menos espaço e vários aplicativos compartilham a mesma biblioteca.

## O caso do Java

O Java acrescenta uma etapa intermediária. O compilador `javac` não gera código para um processador concreto, e sim **bytecode**: o código objeto de uma máquina imaginária, a **máquina virtual Java** (JVM).

```text
  Main.java ──[javac]──► Main.class ──[java (JVM)]──► execução neste processador
  (fonte)               (bytecode)
```

- `Main.java` é o código-fonte.
- `Main.class` contém **bytecode**: parece código objeto, mas não é de nenhum processador real.
- Não há um executável nativo: a JVM carrega os `.class`, liga-os com as bibliotecas do Java **ao executar** e os traduz para o código do processador em que estiver.

Graças a isso, o mesmo `.class` funciona no Windows, no Linux ou no macOS, em Intel ou em ARM: *«write once, run anywhere»*. Vários `.class` são empacotados em um arquivo **JAR** para distribuí-los, como você verá na próxima unidade.

## Verificar a partir do Java

Um programa Java pode consultar onde e como está sendo executado:

```java-run
public class Main {
    public static void main(String[] args) {
        System.out.println("Sistema operacional: " + System.getProperty("os.name"));
        System.out.println("Arquitetura: " + System.getProperty("os.arch"));
        System.out.println("Versão do Java: " + System.getProperty("java.version"));
        System.out.println("Máquina virtual: " + System.getProperty("java.vm.name"));
        System.out.println("Processadores: " + Runtime.getRuntime().availableProcessors());
    }
}
```

Esse mesmo bytecode, executado no seu computador, daria outros valores sem recompilar nada.

## Resumo

| | Código-fonte | Código objeto | Código executável |
| --- | --- | --- | --- |
| Quem produz | O programador | O compilador | O ligador |
| Formato | Texto | Binário | Binário |
| Uma pessoa lê? | Sim | Não | Não |
| É executado? | Não | Não (faltam peças) | Sim |
| Em C | `programa.c` | `programa.o` | `programa.exe` |
| Em Java | `Main.java` | `Main.class` (bytecode) | A JVM o «executa» |

> **Atenção:** O que se guarda no repositório Git é o **código-fonte**. Os `.class`, `.o`, `.exe` e `.jar` são gerados a partir dele e são excluídos com `.gitignore`: se podem ser reconstruídos, não são versionados.

> **Moka:** O código-fonte é escrito para pessoas que, de quebra, podem traduzi-lo para a máquina. Se você só pensasse na máquina, escreveria em binário.
