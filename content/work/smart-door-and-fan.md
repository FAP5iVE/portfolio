---
title: Smart Door and Fan
summary: A group project on an ESP32-C3. An RFID card opens a door, a motion sensor runs a fan, and a phone dashboard logs entries and controls both.
kind: embedded
status: prototype
year: 2026
stack: [ESP32-C3, RFID, Blynk, relay, PIR sensor, Arduino]
repo: https://github.com/proxy3775/Security-Door
order: 3
draft: false
---
## What it is and why it exists

A card held to an RFID reader opens a door. A motion sensor switches a fan on while someone is in the room. A phone dashboard shows who was let in and when, and can lock the door or run the fan from anywhere with Wi-Fi. One ESP32-C3 board controls all of it.

We built it as Group 10 in the Microprocessor Technology module (ELE-MIT-411) in the Department of Electrical Engineering at the Malawi University of Business and Applied Sciences, in a group of four with Pukwani, Promise and Tabitha. The report was due on 19 March 2026. The brief was a working system, a simulation, and a written report.

![A cardboard model house on a bench. A small RFID card reader is fixed beside the door opening, and wires run from it into the house.](door-house.jpg)

## How it works

- **Reading the card.** The reader is an MFRC522 and talks to the board over SPI. When a card is held to it, the program compares the card's ID with a list of allowed IDs. A match sets the buzzer off and switches a relay. A mismatch does neither, and the attempt is logged.
- **The lock.** The relay switches a 12 V electromagnetic lock. The model house is cardboard.
- **The fan.** A PIR sensor, which detects a person moving, is read in the main loop. On motion the board enables an L298N motor driver and a 12 V fan runs. With no motion it stops.
- **Power.** A 12 V supply feeds the lock relay and the motor driver. An LM2596 buck converter steps it down to 5 V for the board and sensors, with a decoupling capacitor across its output.
- **The dashboard.** The board connects over Wi-Fi to the Blynk IoT platform. Each access event is written to an event log, and two switches on the phone control the lock and the fan.

![The bench behind the model house: an electromagnetic lock, a 12 V fan, a breadboard with an ESP32-C3 board and two relays, a buck converter, the RFID reader, and a laptop showing the Arduino IDE.](door-bench.jpg)

## Simulation first

Before anything was wired, we simulated the whole circuit in Wokwi, an online simulator that runs ESP32 firmware. It has no electromagnetic lock or fan, so a green LED stood in for the lock and a white one for the fan, and a red one showed that motion was seen. Testing the logic that way meant a wiring mistake could not damage a part.

## What we tested

We tested on the bench, with the board powered from the 12 V supply.

- An authorised card opened the door and sounded the buzzer. An unauthorised card did neither.
- A hand passed over the PIR sensor turned the fan on, and it turned off again once the hand was gone.
- With the board on Wi-Fi, the lock and fan could be switched from the Blynk dashboard, and the event log recorded each card that was scanned.

![A phone screen showing a Blynk dashboard called Smart Door. The lock controller reads Opened, the fan reads Off, and the log shows Access Granted. The model house with its door window is behind the phone.](door-app.jpg)

These were checks of each behaviour, run by hand. We did not run a long test, a count of repeated attempts, or any measurement of timing or power.

## Where it falls short

The group report lists the first four of these as recommendations. The last two come from my reading of the code in the repository.

- **The fan does not read temperature.** It responds to motion only, so it runs in a cool room as readily as in a hot one. The report suggests a temperature sensor to set the fan speed. We did not build it.
- **No battery.** If the power goes off, the lock and the dashboard go with it.
- **The door does not move itself.** The lock releases and a person pushes. The report suggests a motor and pulley to make that automatic.
- **Little history.** The event log lives in the Blynk app. The report suggests cloud storage for longer records.
- **One card, written into the code.** The allowed ID sits in the source file, so adding or removing a person means editing the code and loading it again. A card ID is also easy to copy, so the card alone is a weak key.
- **Waiting blocks everything.** The trial sketch pauses for seven seconds after a valid card, and during that time it does not read the motion sensor or the card reader.

## The repository

The repository holds one Arduino sketch of 172 lines, `TRAIL4.ino`, committed on 13 March 2026 by Promise. It is an earlier trial of the firmware. It reads the card, drives a relay and a servo, and runs the fan from the motion sensor. It has no Blynk code and no temperature reading. The version with the dashboard, which the report and the photos describe, is not in the repository.

## My part

We did the work together, from building the hardware to working out the code. It was done offline, so the repository's one commit does not show who did what, and I make no claim beyond that.

## Status

Prototype. It worked on the bench and was handed in with the report.
