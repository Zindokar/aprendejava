Development Environments starts with a question that seems obvious: what exactly is a program and how does it relate to the machine that runs it? Understanding this well is the basis for everything else in the module: how software is written, compiled, tested, documented and maintained.

## Hardware and software

A computer system has two inseparable parts:

- **Hardware**: the physical components. The processor, the memory, the disks, the network card, the keyboard, the screen.
- **Software**: the programs and the data. Everything you can't touch: the operating system, the browser, your Java application.

Hardware without software does nothing useful; software without hardware has nowhere to run.

## The Von Neumann architecture

Almost all current computers follow the model John von Neumann described in 1945:

```plantuml
rectangle CPU [
  **CPU**
  ----
  Control unit
  ALU
  Registers
]
rectangle "Memory\n(program + data)" as MEM
rectangle "Input / output" as ES
CPU <--> MEM : buses
CPU <--> ES : buses
```

- **CPU** (processor): runs the instructions. The **control unit** reads them one by one and the **ALU** (arithmetic logic unit) does the calculations. The **registers** are small ultra-fast memories inside the CPU itself.
- **Main memory** (RAM): stores **at the same time** the program being run and the data it works with. That's Von Neumann's key idea: the program is also stored data.
- **Input/output**: the devices the computer uses to communicate with the outside world.
- **Buses**: the connections that carry data, addresses and control signals.

## The instruction cycle

The CPU repeats the same cycle non-stop, billions of times per second:

1. **Fetch** the next instruction from memory.
2. **Decode** what has to be done.
3. **Execute**: add, compare, copy a piece of data, jump to another instruction…

Each processor understands a fixed repertoire of very simple instructions, its **instruction set** (x86-64 in most PCs, ARM in phones and in many recent laptops). A program, in the end, is nothing more than a long sequence of those instructions.

## It's all bits

Memory only stores **bits**, zeros and ones, grouped into **bytes** (8 bits). Numbers, letters, images and instructions are represented with them. That's why Java types have fixed sizes: an `int` is 32 bits.

```java-run
public class Main {
    public static void main(String[] args) {
        int n = 42;
        char letter = 'A';

        System.out.println(n + " in binary: " + Integer.toBinaryString(n));
        System.out.println(n + " in hexadecimal: " + Integer.toHexString(n));
        System.out.println("'" + letter + "' is code " + (int) letter + " = " + Integer.toBinaryString(letter));
        System.out.println("-1 in binary: " + Integer.toBinaryString(-1));
    }
}
```

## What a program is

A **program** is an ordered set of instructions that tells a computer how to carry out a task. An **algorithm** is the sequence of steps to solve a problem, independent of the language; the program is that algorithm written in a particular language.

And **software** is more than the program: it also includes the data it needs, the configuration and the **documentation**. A program without documentation is incomplete software.

## Types of software

| Type | What for | Examples |
| --- | --- | --- |
| **System** | Managing the hardware and serving other programs | Operating systems, drivers, firmware |
| **Application** | Solving user tasks | Browser, word processor, a video game, the bank's app |
| **Programming** (or development) | Creating other programs | Compilers, interpreters, IDEs, debuggers, Git |

This module is precisely about programming software: the tools used to build all the others.

## Free software and licences

All software is distributed with a **licence** that says what the user can do with it:

| Type | What it allows | Examples |
| --- | --- | --- |
| **Proprietary** | Using it according to the manufacturer's conditions; the source code isn't published | Windows, Microsoft Office |
| **Free** | Using, studying, modifying and redistributing it; the code is public | Linux, Firefox, LibreOffice |
| **Open source** | Very similar to free, focused on access to the code | OpenJDK, Visual Studio Code |
| **Freeware** | Using it at no cost, but without access to the code | Many utilities |

Well-known free licences: **GPL** (modifications must remain free), **MIT** and **Apache** (very permissive: the code can be used even in closed products).

Free of charge isn't the same as free as in freedom: *freeware* costs nothing but isn't free software, and free software can be sold.

> **Watch out:** Before copying code from the internet into a project, check its licence. A GPL-licensed fragment inside a closed commercial product may force you to publish all the product's code.

> **Moka:** Under every line of Java you write there are millions of CPU instructions moving bits. The tools in this module exist so that you don't have to think about them.
