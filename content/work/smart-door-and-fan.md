---
title: Smart Door and Fan
summary: A team project on an ESP32: an RFID card opens a door through a relay and a servo, and a motion sensor runs a fan.
kind: embedded
status: prototype
year: 2026
stack: [ESP32, RFID, relay, servo, PIR sensor]
repo: https://github.com/proxy3775/Security-Door
draft: true
---
## What it is and why it exists

A team project of three people, built in 2026. [NEEDS: Who the other two were, if they agree to be named, and what the project was for: a course, a competition, or your own idea.] A card held to an RFID reader opens a door, and a motion sensor runs a fan while someone is in the room. One ESP32 board controls both. It worked as a prototype.

## How it works

The repository holds one Arduino sketch of 172 lines, committed on 13 March 2026. It uses three libraries: MFRC522 for the card reader, ESP32Servo for the servo, and the standard SPI library.

- **Reading the card.** The reader talks to the board over SPI. When a card is held to it, the sketch compares the card's ID with one stored ID. A match prints "Access Granted" on the serial monitor. Anything else prints "Access Denied".
- **Opening the door.** On a match, the relay switches on for five seconds, an indicator light comes on for two, and a servo turns to 180 degrees. When the five seconds are over, the relay switches off and the servo sweeps back to 0 degrees.
- **Running the fan.** A PIR sensor, which detects a person moving, is read about twice a second. When it sees motion, the sketch drives the fan's motor controller at full speed and lights a second indicator. With no motion, the fan stops.

## What the code does not do yet

These are limits of the sketch in the repository, listed so a reader can judge what the prototype proves.

- **No temperature reading.** The fan responds to motion only. A hot, empty room and a cool, occupied room are treated by the motion sensor alone. [NEEDS: Was a temperature sensor part of the build, in a later version or on the bench? If it was, send that version and I will describe it.]
- **One card.** The allowed card is a single ID written into the source file, which is public. Adding or removing a person means editing the code and loading it again. A card ID is also easy to copy, so the card alone is a weak key.
- **A four-byte ID is assumed.** The comparison works for cards whose ID has four bytes. A card with a longer ID would be compared past the end of the stored value.
- **Waiting blocks everything.** After a valid card the sketch pauses for seven seconds in total, and during that time it does not read the motion sensor or the card reader.

## My part

[NEEDS: What you did on the team: the design, the wiring, the code, the testing, the photos. The repository shows one commit from another team member, so your part is not visible there. Then two or three things you learned or would change.]

## The build

[NEEDS: Photos of the build, the exact ESP32 board (module or dev kit), and a wiring diagram if you have one. A short video of it working is welcome.]

## Status

Prototype. [NEEDS: Confirm the label.]
