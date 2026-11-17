Todos os seus programas se comunicaram com o usuário pelo console: escrever texto, ler texto. As aplicações de desktop, ao contrário, usam uma **interface gráfica de usuário** (GUI): janelas, botões, campos de texto, menus. Nesta lição você verá como construir uma com o **Swing**, a biblioteca gráfica incluída no JDK, e o conceito que muda tudo: a **programação orientada a eventos**.

> **Neste playground não há tela**, então ele não pode abrir janelas. Os exemplos de Swing desta lição foram pensados para você copiá-los no seu ambiente de desenvolvimento (IntelliJ IDEA, Eclipse, VS Code) e executá-los lá. Os exercícios praticam a parte que não precisa de tela: os eventos e a separação entre lógica e interface.

## Swing e JavaFX

Java tem duas bibliotecas gráficas principais:

| | Swing | JavaFX |
| --- | --- | --- |
| Pacote | `javax.swing` | `javafx.*` |
| Incluída no JDK | Sim | Não: é acrescentada como dependência (OpenJFX) |
| Design | Código Java | Código Java ou arquivos FXML + CSS |
| Uso atual | Muito difundida em aplicações existentes | Mais moderna, com animações e estilos |

Os conceitos (componentes, contêineres, layouts, eventos) são os mesmos nas duas. Aqui se usa o Swing porque funciona sem instalar nada.

## A primeira janela

```java
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.SwingUtilities;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame janela = new JFrame("Minha primeira janela");
            janela.add(new JLabel("Olá, Swing!", JLabel.CENTER));
            janela.setSize(300, 150);
            janela.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            janela.setLocationRelativeTo(null);       // centralizada na tela
            janela.setVisible(true);
        });
    }
}
```

- **`JFrame`** é a janela principal.
- `setDefaultCloseOperation(EXIT_ON_CLOSE)` faz o programa terminar ao fechá-la. Sem isso, a janela desaparece mas o programa continua executando.
- `setVisible(true)` a mostra. Até então, ela não existe para o usuário.
- **`SwingUtilities.invokeLater`** executa o código na **thread de eventos** do Swing. Tudo o que mexe na interface deve ser feito nessa thread; caso contrário, podem aparecer falhas difíceis de reproduzir.

## Componentes

Os elementos da interface são **componentes**, todos subclasses de `JComponent`:

| Componente | Para |
| --- | --- |
| `JLabel` | Mostrar um texto ou uma imagem |
| `JButton` | Um botão |
| `JTextField` | Uma linha de texto editável |
| `JTextArea` | Várias linhas de texto |
| `JCheckBox` / `JRadioButton` | Caixas de seleção e opções |
| `JComboBox` | Lista suspensa |
| `JList`, `JTable` | Listas e tabelas de dados |
| `JMenuBar`, `JMenu`, `JMenuItem` | Menus |
| `JOptionPane` | Diálogos de mensagem, confirmação ou entrada |

Os componentes são colocados dentro de **contêineres**: a própria janela ou painéis (`JPanel`), que por sua vez podem conter outros painéis.

## Layouts: como são posicionados

Em vez de posições fixas em pixels, que quebrariam ao mudar o tamanho da janela ou o da fonte, cada contêiner usa um **gerenciador de layout** (*layout manager*):

| Layout | Como posiciona |
| --- | --- |
| `FlowLayout` | Em fila, um após o outro, quebrando a linha se não couberem (padrão no `JPanel`) |
| `BorderLayout` | Em cinco zonas: norte, sul, leste, oeste e centro (padrão no `JFrame`) |
| `GridLayout` | Em uma grade de células iguais |
| `BoxLayout` | Em uma única linha ou coluna |
| `GridBagLayout` | Grade flexível, a mais poderosa e a mais complexa |

```java
JPanel teclado = new JPanel(new GridLayout(4, 3, 5, 5));   // 4 linhas, 3 colunas, 5 px de separação
for (int i = 1; i <= 9; i++) {
    teclado.add(new JButton(String.valueOf(i)));
}

janela.setLayout(new BorderLayout());
janela.add(new JTextField(), BorderLayout.NORTH);
janela.add(teclado, BorderLayout.CENTER);
```

## Eventos: o programa espera

Até agora os seus programas mandavam: pediam um dado, calculavam, mostravam e terminavam. Um programa gráfico funciona ao contrário: monta a interface e **espera** que o usuário faça algo. Cada ação (clicar em um botão, digitar, mover o mouse, fechar a janela) gera um **evento**, e o programa reage executando o código associado a ele.

Esse código é registrado com um **ouvinte** (*listener*): um objeto que implementa uma interface com o método que o Swing vai chamar quando o evento ocorrer. Para os botões, a interface é **`ActionListener`**, com um único método, `actionPerformed`. Por ser uma interface funcional, ela é escrita com uma lambda da UT7:

```java
import java.awt.BorderLayout;
import java.awt.FlowLayout;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame janela = new JFrame("Saudador");
            JTextField nome = new JTextField(12);
            JButton botao = new JButton("Saudar");
            JLabel resultado = new JLabel(" ");

            botao.addActionListener(e -> {                    // o ouvinte
                String texto = nome.getText().trim();
                if (texto.isEmpty()) {
                    JOptionPane.showMessageDialog(janela, "Escreva um nome");
                } else {
                    resultado.setText("Olá, " + texto + "!");
                }
            });

            JPanel topo = new JPanel(new FlowLayout());
            topo.add(new JLabel("Nome:"));
            topo.add(nome);
            topo.add(botao);

            janela.add(topo, BorderLayout.NORTH);
            janela.add(resultado, BorderLayout.CENTER);
            janela.setSize(380, 120);
            janela.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            janela.setVisible(true);
        });
    }
}
```

O `main` termina logo, mas o programa continua vivo: a thread de eventos do Swing fica esperando ações do usuário e chamando os ouvintes.

## Os ouvintes mais comuns

| Interface | Método | Evento |
| --- | --- | --- |
| `ActionListener` | `actionPerformed(ActionEvent e)` | Clicar em um botão, Enter em um campo, escolher um menu |
| `ItemListener` | `itemStateChanged(ItemEvent e)` | Marcar uma caixa, escolher em uma lista suspensa |
| `KeyListener` | `keyPressed`, `keyReleased`, `keyTyped` | Teclado |
| `MouseListener` | `mouseClicked`, `mousePressed`… | Mouse |
| `WindowListener` | `windowClosing`… | Abrir, fechar, minimizar a janela |

As interfaces com vários métodos têm classes **adaptadoras** (`KeyAdapter`, `MouseAdapter`, `WindowAdapter`) com todos os métodos vazios, para sobrescrever só o que interessa.

## Diálogos rápidos

`JOptionPane` mostra janelas de diálogo com uma linha:

```java
JOptionPane.showMessageDialog(null, "Arquivo salvo");
int r = JOptionPane.showConfirmDialog(null, "Sair sem salvar?");        // YES_OPTION, NO_OPTION...
String idade = JOptionPane.showInputDialog("Quantos anos você tem?");   // null se cancelar
```

## Separar a lógica da interface

O erro mais comum no começo é colocar **todo** o programa dentro dos ouvintes: cálculos, validações, acesso a arquivos. O resultado é um código impossível de testar sem clicar, e que precisa ser reescrito inteiro se a interface mudar.

A prática correta é separar em camadas, ideia que você verá desenvolvida como o padrão **Modelo-Visão-Controlador** (MVC):

- **Modelo**: as classes com os dados e as regras (uma `Calculadora`, uma `ContaBancaria`). Não sabem nada de janelas.
- **Visão**: a janela e os seus componentes. Só mostra e recolhe dados.
- **Controlador**: os ouvintes, que conectam uma com a outra: leem o que há na visão, chamam o modelo e mostram o resultado.

```java
class Conversor {                                   // MODELO: pode ser testado sem tela
    double paraFahrenheit(double c) { return c * 9 / 5 + 32; }
}

// VISÃO e CONTROLADOR
Conversor modelo = new Conversor();
botao.addActionListener(e -> {
    try {
        double c = Double.parseDouble(campo.getText());
        resultado.setText(String.format("%.1f °F", modelo.paraFahrenheit(c)));
    } catch (NumberFormatException ex) {
        resultado.setText("Número inválido");
    }
});
```

Assim, o modelo é testado com testes automáticos (você verá isso com JUnit em Ambientes de Desenvolvimento) e a interface pode ser trocada, até por uma web ou um app de celular, sem mexer nele.

## Designers visuais

Os ambientes de desenvolvimento incluem **editores visuais** que geram o código da interface arrastando componentes: WindowBuilder no Eclipse, o designer de formulários do IntelliJ, NetBeans GUI Builder, ou Scene Builder para JavaFX. São muito úteis para interfaces complexas, mas convém entender o código que eles geram, porque você vai ter de conectá-lo à sua lógica à mão.

> **Atenção:** Não faça tarefas longas (ler um arquivo enorme, esperar a rede) dentro de um ouvinte: enquanto ele executa, a thread de eventos fica ocupada e a janela congela. Para isso existe o `SwingWorker`, que faz o trabalho em outra thread.

> **Moka:** Em um programa de console, você decide quando cada coisa acontece. Em um gráfico, quem decide é o usuário: o seu trabalho é estar preparado para cada evento.
