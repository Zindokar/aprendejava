Ambientes de Desenvolvimento começa com uma pergunta que parece óbvia: o que é exatamente um programa e que relação ele tem com a máquina que o executa? Entender isso bem é a base para todo o resto do módulo: como o software é escrito, compilado, testado, documentado e mantido.

## Hardware e software

Um sistema computacional tem duas partes inseparáveis:

- **Hardware**: os componentes físicos. O processador, a memória, os discos, a placa de rede, o teclado, a tela.
- **Software**: os programas e os dados. Tudo o que não se pode tocar: o sistema operacional, o navegador, o seu aplicativo Java.

O hardware sem software não faz nada útil; o software sem hardware não tem onde ser executado.

## A arquitetura de Von Neumann

Quase todos os computadores atuais seguem o modelo que John von Neumann descreveu em 1945:

```plantuml
rectangle CPU [
  **CPU**
  ----
  Unidade de controle
  ULA
  Registradores
]
rectangle "Memória\n(programa + dados)" as MEM
rectangle "Entrada / saída" as ES
CPU <--> MEM : barramentos
CPU <--> ES : barramentos
```

- **CPU** (processador): executa as instruções. A **unidade de controle** as lê uma a uma e a **ULA** (unidade lógica e aritmética) faz os cálculos. Os **registradores** são pequenas memórias ultrarrápidas dentro da própria CPU.
- **Memória principal** (RAM): guarda **ao mesmo tempo** o programa que está sendo executado e os dados com que ele trabalha. Essa é a ideia-chave de Von Neumann: o programa também é um dado armazenado.
- **Entrada/saída**: os dispositivos com que o computador se comunica com o exterior.
- **Barramentos**: as conexões por onde viajam dados, endereços e sinais de controle.

## O ciclo de instrução

A CPU repete sem parar o mesmo ciclo, bilhões de vezes por segundo:

1. **Buscar** (*fetch*) a próxima instrução na memória.
2. **Decodificar** o que é preciso fazer.
3. **Executar**: somar, comparar, copiar um dado, saltar para outra instrução…

Cada processador entende um repertório fixo de instruções muito simples, o seu **conjunto de instruções** (x86-64 na maioria dos PCs, ARM em celulares e em muitos notebooks recentes). Um programa, no fim das contas, não passa de uma longa sequência dessas instruções.

## Tudo são bits

A memória só guarda **bits**, zeros e uns, agrupados em **bytes** (8 bits). Números, letras, imagens e instruções são representados com eles. Por isso os tipos do Java têm tamanhos fixos: um `int` tem 32 bits.

```java-run
public class Main {
    public static void main(String[] args) {
        int n = 42;
        char letra = 'A';

        System.out.println(n + " em binário: " + Integer.toBinaryString(n));
        System.out.println(n + " em hexadecimal: " + Integer.toHexString(n));
        System.out.println("'" + letra + "' é o código " + (int) letra + " = " + Integer.toBinaryString(letra));
        System.out.println("-1 em binário: " + Integer.toBinaryString(-1));
    }
}
```

## O que é um programa

Um **programa** é um conjunto ordenado de instruções que indica a um computador como realizar uma tarefa. Um **algoritmo** é a sequência de passos para resolver um problema, independente da linguagem; o programa é esse algoritmo escrito em uma linguagem concreta.

E o **software** é mais do que o programa: inclui também os dados de que ele precisa, a configuração e a **documentação**. Um programa sem documentação é software incompleto.

## Tipos de software

| Tipo | Para quê | Exemplos |
| --- | --- | --- |
| **De sistema** | Gerenciar o hardware e dar serviço a outros programas | Sistemas operacionais, drivers, firmware |
| **De aplicação** | Resolver tarefas do usuário | Navegador, processador de texto, um videogame, o app do banco |
| **De programação** (ou de desenvolvimento) | Criar outros programas | Compiladores, interpretadores, IDEs, depuradores, Git |

Este módulo trata justamente do software de programação: as ferramentas com que os demais são construídos.

## Software livre e licenças

Todo software é distribuído com uma **licença** que diz o que o usuário pode fazer com ele:

| Tipo | O que permite | Exemplos |
| --- | --- | --- |
| **Proprietário** | Usá-lo segundo as condições do fabricante; o código-fonte não é publicado | Windows, Microsoft Office |
| **Livre** | Usá-lo, estudá-lo, modificá-lo e redistribuí-lo; o código é público | Linux, Firefox, LibreOffice |
| **De código aberto** (*open source*) | Muito parecido com o livre, centrado no acesso ao código | OpenJDK, Visual Studio Code |
| **Freeware** | Usá-lo de graça, mas sem acesso ao código | Muitos utilitários |

Licenças livres conhecidas: **GPL** (as modificações devem continuar sendo livres), **MIT** e **Apache** (muito permissivas: o código pode ser usado até em produtos fechados).

Grátis não é o mesmo que livre: o *freeware* é gratuito mas não é livre, e software livre pode ser vendido.

> **Atenção:** Antes de copiar código da internet para um projeto, veja a licença dele. Um trecho com licença GPL dentro de um produto comercial fechado pode obrigar a publicar todo o código do produto.

> **Moka:** Debaixo de cada linha de Java que você escreve há milhões de instruções de CPU movendo bits. As ferramentas deste módulo existem para que você não precise pensar nelas.
