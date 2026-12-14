---
title: Smart Door and Fan
summary: A team project on an ESP32: an RFID card opens a door through a relay and a servo, and a motion sensor runs a fan.
kind: embedded
status: prototype
year: 2026
stack: [ESP32, RFID, relay, servo, PIR sensor]
repo: https://github.com/proxy3775/Security-Door
order: 3
draft: false
---
## What it is and why it exists

A team project of three people, built in 2026 with Pukwani and Promise. A card held to an RFID reader opens a door, and a motion sensor runs a fan while someone is in the room. One ESP32 board controls both. It worked as a prototype.

## How it works

The repository holds one Arduino sketch of 172 lines, committed on 13 March 2026. It uses three libraries: MFRC522 for the card reader, ESP32Servo for the servo, and the standard SPI library.

- **Reading the card.** The reader talks to the board over SPI. When a card is held to it, the sketch compares the card's ID with one stored ID. A match prints "Access Granted" on the serial monitor. Anything else prints "Access Denied".
- **Opening the door.** On a match, the relay switches on for five seconds, an indicator light comes on for two, and a servo turns to 180 degrees. When the five seconds are over, the relay switches off and the servo sweeps back to 0 degrees.
- **Running the fan.** A PIR sensor, which detects a person moving, is read about twice a second. When it sees motion, the sketch drives the fan's motor controller at full speed and lights a second indicator. With no motion, the fan stops.

## What the code does not do yet

These are limits of the sketch in the repository, listed so a reader can judge what the prototype proves.

- **No temperature reading.** The fan responds to motion only. It runs in a cool room as readily as in a hot one, so it does not yet save the power a temperature check would.
- **One card.** The allowed card is a single ID written into the source file, which is public. Adding or removing a person means editing the code and loading it again. A card ID is also easy to copy, so the card alone is a weak key.
- **A four-byte ID is assumed.** The comparison works for cards whose ID has four bytes. A card with a longer ID would be compared past the end of the stored value.
- **Waiting blocks everything.** After a valid card the sketch pauses for seven seconds in total, and during that time it does not read the motion sensor or the card reader.

## My part

We did it all together: building the hardware and working out the code. The work was done offline, with one laptop holding the code, so the repository shows a single commit from one teammate and does not record the rest of the team.

## Status

Prototype. It worked on the bench.
