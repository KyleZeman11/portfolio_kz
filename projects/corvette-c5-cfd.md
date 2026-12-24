---
title: Corvette C5 exterior surface model
summary: A surfaced SolidWorks model of the Corvette C5 exterior, nearly complete. The next phase is a computational fluid dynamics (CFD) study of its drag.
date: 2026-06-01
timeframe: Summer 2026, ongoing
status: in-progress
context: Personal project
role: Sole author
tools:
  - SolidWorks surfacing
  - Reference drawings
cover: /images/projects/corvette-c5-cfd/cover.png
coverAlt: Red SolidWorks model of the Corvette C5 body with wheels, seen from the front quarter
---

## Problem

I want to see how air moves around a Corvette C5 and estimate its drag. That needs a closed, accurate model of the whole exterior, and the C5 body is almost all compound curves, so it has to be built with surfacing instead of simple extrusions.

## Approach

I am building the body in SolidWorks from side, top, front and rear reference drawings of the car, checking the profile in each view as I go. I have not yet measured how closely it matches the real car.

![Red surfaced model of the Corvette C5 seen from the rear quarter, with tail lights and exhaust tips](/images/projects/corvette-c5-cfd/model-rear.png)
*Surfaced body model, nearly complete, rear quarter view.*

## Next steps

**Finish the model**

- Complete the last body details and close the body into a solid
- Compare length, width, height and wheelbase with the published car
- Check surface quality with zebra stripes and curvature plots

**Then run the airflow study in SolidWorks Flow Simulation**

- Test my setup first on a simple shape with published drag data
- Run half the car at one speed, with a moving ground, on three meshes
- Report the drag coefficient and frontal area, and explain any gap from the published value of about 0.29
