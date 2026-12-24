---
title: CoreXY 3D printer design
summary: Our team designed a complete desktop 3D printer in Autodesk Fusion 360, with a CoreXY motion system, a 200 by 200 by 155 millimeter build volume and a $584.55 bill of purchased parts.
date: 2026-10-01
timeframe: Fall 2026
status: complete
context: MAE 463/502 Additive Manufacturing, University at Buffalo
team: Five people
tools:
  - Autodesk Fusion 360
  - Fused deposition modeling (FDM)
  - Marlin firmware
  - Bill of materials
highlights:
  - value: 200 × 200 × 155
    label: Build volume in millimeters
  - value: 30 parts
    label: Purchased components
  - value: $584.55
    label: Purchased parts cost
  - value: 2 fixed motors
    label: CoreXY motion
cover: /images/projects/corexy-3d-printer/cover.png
coverAlt: CAD assembly of the 3D printer, a cube of aluminum extrusions with the gantry, heated bed and filament spool
---

## Problem

The course asked each team to design a complete 3D printer, ready to build: every part either a real purchased component with a specification and link, or a part we would make ourselves with a stated method and material. The design also had to cover the software and electronics needed to make it run.

We set a practical goal: upgrade an older printer into a lighter, quieter and more portable machine with a large build area, reusing its print head and some electronics.

## Approach

### Process and architecture

The printer uses material extrusion, also called fused deposition modeling (FDM): filament is melted in a heated nozzle and laid down one layer at a time. We started from the open-source HyperCube design and built our own full assembly around it in Autodesk Fusion 360.

We chose a CoreXY motion system. Both XY motors are fixed to the frame and drive the toolhead through two belts in two levels. Turning both motors the same way moves the toolhead along X; turning them in opposite directions moves it along Y. Since the motors do not ride on the gantry, the moving mass stays low, which allows faster motion. The bed moves only in Z.

![CoreXY schematic with two fixed motors, two belt planes and a table of motor directions and toolhead motion](/images/projects/corexy-3d-printer/corexy-schematic.png)
*How CoreXY turns two fixed motors into X and Y motion. Belt routing is simplified: the real machine uses two separate belts.*

### Mechanical design

- **Frame:** 15 aluminum extrusions (20 by 20 millimeter, cut to length), joined with corner brackets and 3D-printed joints
- **X axis:** two 10 millimeter aluminum tubes on self-lubricating bushings, chosen to cut moving mass. Aluminum bends more than steel, so sag still needs a check
- **Y axis:** two 8 millimeter hardened steel rods with linear bearings
- **Z axis:** a lead screw and two 12 millimeter rods lift the heated bed
- **Extruder:** a Bowden extruder mounted on the frame feeds the hot end through a tube, which keeps weight off the toolhead

<div class="figure-pair">

![Top view of the CAD assembly with the two belt paths shown in red](/images/projects/corexy-3d-printer/cad-top-belts.png)
*Top view with the CoreXY belt paths in red.*

![Close view of the gantry, toolhead, motors and printed brackets in the CAD assembly](/images/projects/corexy-3d-printer/cad-gantry-detail.jpg)
*Gantry and toolhead. The black parts are 3D printed.*

</div>

### Electronics and software

A 32-bit control board runs Marlin firmware and drives four stepper motors (the two CoreXY motors, Z and the extruder). Marlin converts each X and Y move into rotations of the two motors, holds the hot end and bed temperatures, and shuts the heaters off if a temperature sensor fails. An inductive probe sets the Z zero. A slicer such as PrusaSlicer turns a model into G-code, loaded from an SD card or over USB.

![Electronics block diagram with the power supply, control board, motors, heaters, sensors and display](/images/projects/corexy-3d-printer/electronics-diagram.png)
*Electronics system. Everything runs from a single 12 volt supply.*

## Results

- **A complete design on paper:** a full CAD assembly with a bill of materials of 30 purchased items and 34 fabricated items
- **Estimated purchased parts cost:** $584.55, with the print head and some electronics reused from an older printer
- **Printed parts:** 27 part types in PETG, at 0.25 millimeter layers and 50% infill, with no supports needed
- **Documentation:** a user manual, a software and electronics description, and the bill of materials

We set out to make the printer lighter, quieter and more portable, but this phase did not measure weight, noise or size against the older printer.

## What I learned

A design is only buildable when every part is real. Specifying each screw, rod and bracket showed how many small decisions sit behind a simple frame, and why keeping the CAD assembly and the bill of materials in step matters. CoreXY was also a lesson in trade-offs: less moving mass and faster motion, in exchange for longer belts that are harder to route and tension.
