---
title: Baremetal OS
summary: A small ARM64 kernel for QEMU with a timer-driven round-robin scheduler, a serial driver and four system calls, written as a pair project for the OPS411 university course.
kind: software
status: archived
year: 2026
stack: [C, ARM64 assembly, QEMU]
repo: https://github.com/FAP5iVE/Baremetal-os-ops411
draft: true
---
## What it is and why it exists

A kernel is the part of an operating system that runs first, owns the hardware and lets other programs share it. This one was written from nothing, with no operating system underneath, as a pair project with Pukwani Banda for the university course OPS411, from February to April 2026. It targets 64-bit ARM and runs on QEMU's `virt` machine, a virtual computer, with a Cortex-A53 core and 128 MB of memory. It has only been written for QEMU, not for a real board.

## What the kernel does today

When started it prints over the serial port, takes over from the firmware, and runs three small programs side by side.

- **Process A** counts to five, then ends itself.
- **Process B** prints a heartbeat, reads whatever you type on the serial console and echoes it back. After its fourth heartbeat it starts **Process C**, which did not exist when the kernel booted.
- **Process C** prints its own heartbeat from then on.

The repository holds a recorded run of this, so you can read what the kernel prints without installing anything. To run it yourself you need an ARM64 cross-compiler and QEMU; the README lists the packages for macOS, Fedora and Ubuntu, and `make clean && make && make run` builds and starts it.

## How it works

The code is under 1,000 lines of C and assembly in six small modules.

- **Boot.** Core 0 starts and the other cores are parked. The CPU is dropped from exception level 2 to level 1, the uninitialised data section is zeroed, a stack is set up, and `kernel_main` is called. The linker script places the kernel at `0x40000000` and aligns the interrupt vector table, which the hardware requires.
- **Interrupts.** The generic interrupt controller (GIC) delivers two interrupts: the ARM generic timer, which fires once a second, and the serial port's receive line.
- **Serial.** A driver for the PL011 serial port. Output waits until the port has room, one character at a time. Input arrives by interrupt into a 256-byte ring buffer, and a character is dropped if the buffer is full.
- **Scheduler.** A process table of four slots, each with a saved copy of the CPU registers, a state and a 4 KB stack. On every timer tick the scheduler picks the next ready process in turn and switches to it.
- **Context switch.** About 60 lines of assembly save the registers of the running process and load those of the next one.
- **System calls.** A program asks the kernel for something with the `svc` instruction, passing a number in register `x8`. There are four: write text, read typed input, exit, and spawn a new process.

One detail shows how these parts depend on each other. The switch between processes happens inside the timer interrupt handler. So the handler has to tell the interrupt controller that it has taken the interrupt before it switches: the next process may run for a second before this handler is resumed.

## What the history shows

The Git history records the design changing and the bugs that cost time.

- The project began aimed at x86_64. On 9 March the boot code was rewritten for ARM64 and the x86_64 assembly was removed the next day. The repository description on GitHub still reads "x86_64 (optionally ARM)".
- A fix on 27 March made the interrupt vector save the return address and the processor state, which a handler needs in order to resume the program it interrupted.
- The same day, the acknowledgement of the timer interrupt was moved to before the scheduler runs, for the reason above. The commit message says the old order corrupted the controller's state.
- A fix on 24 April, titled "x0 corrupts old context", reworked how the context switch keeps hold of the two saved contexts after the first version damaged the one it was saving.

## What it does not do

These are limits of the code as submitted.

- **No protection.** Every process runs at the same privilege level as the kernel, in one shared address space, and nothing uses the memory management unit. The `svc` interface gives programs a way to ask for services, but not a boundary that keeps a faulty program from damaging the kernel.
- **No waiting.** The "blocked" state exists in the code but is never set. Reading input returns at once with nothing if nothing was typed, so a process that wants input must keep asking.
- **Four slots, never recycled.** A finished process is marked free, but new processes are always placed after the last one started, so the table is full once four processes have ever been started, and later spawns are refused. The demonstration uses three.
- **The write call ignores its length argument.** It prints until it reaches the end of the text.
- **One core, one-second slices.** A process that never ends keeps the processor for up to a second before the next one runs.

## My part and what I learned

[NEEDS: Which parts you wrote or worked on. The Git history shows most commits under Pukwani Banda's name, and yours as the repository owner and the person who merged the pull requests. If you wrote or debugged parts together on one machine, say which parts. Then two or three specific things you learned.]

## Status

Archived. It was submitted as coursework in April 2026 and is not being developed further. [NEEDS: Confirm "archived", or say if you plan a next step, for example memory protection. Also confirm the full name of OPS411 and the university.]
