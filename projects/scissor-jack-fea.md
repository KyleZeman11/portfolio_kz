---
title: Scissor jack reverse engineering and stress analysis
summary: I measured a scissor car jack, rebuilt it as a nine-part SolidWorks assembly with toleranced drawings, and used finite element analysis to compare three of the load-bearing parts.
date: 2025-09-01
timeframe: Fall 2025
status: complete
context: MAE 377 course project, University at Buffalo
role: Sole author
tools:
  - SolidWorks
  - Finite element analysis (SolidWorks Simulation)
  - Geometric dimensioning and tolerancing (GD&T)
  - Engineering drawings
highlights:
  - value: 9 parts
    label: Modeled and assembled
  - value: 3,500 N
    label: Design load
  - value: 3 parts
    label: Analyzed in the load path
  - value: 8 drawings
    label: With geometric tolerances
cover: /images/projects/scissor-jack-fea/cover.png
coverAlt: Stress plot of the jack's base plate in SolidWorks, mostly blue with green bands where the load concentrates
---

## Problem

A scissor jack lifts a car with a lead screw: turning the crank pulls the arms together and raises the top platform. I took one apart to answer three questions.

1. Could I rebuild it as a fully constrained SolidWorks assembly from my own measurements?
2. How do the main load-carrying parts compare under the same load?
3. How should the parts be toleranced so they always assemble?

![The scissor jack used for the project, folded, on a dark countertop](/images/projects/scissor-jack-fea/jack-photo.jpg)
*The jack I measured.*

## Approach

### Modeling and drawings

I measured every component I had and modeled the jack as nine unique parts (15 pieces in total), all in AISI 1020 steel. I then built the assembly, an exploded view with a bill of materials, and a dimensioned drawing for each part. The drive key was missing from my jack, so I modeled it from the crank handle it fits into.

<div class="figure-pair">

![Exploded assembly drawing of the scissor jack with a nine-item bill of materials](/images/projects/scissor-jack-fea/exploded-view.png)
*Exploded view with the bill of materials.*

![Photo of the real arm interface on the jack beside its SolidWorks model](/images/projects/scissor-jack-fea/real-vs-cad.jpg)
*The arm interface on the jack (left) and my SolidWorks model of it (right).*

</div>

### Finite element analysis

I analyzed three of the parts in the main load path. The arms, lead screw and threaded connectors also carry load and are not covered here.

- **Arm interface**, the saddle the car rests on
- **Base plate**, which takes the full load into the ground
- **Pivot pin**, which joins the arms to both of the above

The load was 3,500 N, a quarter of the weight of a car of about 1,430 kilograms. The arm interface was fixed at its pin holes with the load on the lowered saddle surface. The pin and base plate took the same load split into 875 N bearing loads, which covers only the vertical force.

H-adaptive meshing would not run, so I refined each mesh by hand and repeated the study until stress and displacement changed by less than 1% between the last two runs.

<div class="figure-pair">

![Meshed arm interface with the load on the saddle and fixtures at the four pin holes](/images/projects/scissor-jack-fea/arm-interface-mesh.jpg)
*Arm interface mesh, with the load on the saddle and fixtures at the pin holes.*

![Line graph of pivot pin peak stress falling from 28.98 to 25.61 MPa over five mesh refinements](/images/projects/scissor-jack-fea/pivot-pin-convergence.png)
*Pivot pin peak stress over five mesh refinements.*

</div>

### Geometric dimensioning and tolerancing (GD&T)

I redrew eight parts to ASME Y14.5-2018, choosing datums from how each part locates in the assembly. On the arm interface, flatness and parallelism keep the two side walls flat and parallel, and a position tolerance at maximum material condition on the pin holes is there to keep the pins fitting. On the base plate, flatness on the bottom face keeps the jack from rocking.

<div class="figure-pair">

![GD&T drawing of the arm interface showing datums A, B and C, flatness, parallelism and position tolerances](/images/projects/scissor-jack-fea/arm-interface-gdt.png)
*Arm interface drawing with datums A, B and C.*

![GD&T drawing of the base plate with flatness, perpendicularity and position tolerances](/images/projects/scissor-jack-fea/base-plate-gdt.png)
*Base plate drawing.*

</div>

## Results

| Part | Peak von Mises stress | Factor of safety | Change in last mesh step |
| --- | --- | --- | --- |
| Arm interface (AISI 1020) | 313.7 MPa | 1.12 | 0.97% |
| Base plate | 74.7 MPa | 4.71 | 0.84% |
| Pivot pin | 29.0 MPa | 12.1 | 0.97% |

These are first-pass numbers. Each factor of safety is yield strength (351.6 MPa) divided by the highest peak stress from any mesh run.

- **The arm interface has the lowest margin of the three,** but its peak sits at a fixed pin hole, so 1.12 is not a value I would design to.
- **The base plate and pivot pin margins are overstated,** because the arms also push sideways on the pins and my loads left that out.

<div class="figure-pair">

![Von Mises stress plot of the arm interface with the peak at a pin hole](/images/projects/scissor-jack-fea/arm-interface-stress.png)
*Arm interface: peak stress of 313.7 MPa at a pin hole, against a 351.6 MPa yield strength.*

![Von Mises stress plot of the base plate under four bearing loads](/images/projects/scissor-jack-fea/base-plate-stress.png)
*Base plate: peak stress of 74.7 MPa, well below yield.*

</div>

### Load check by hand

For a symmetric jack with its arms at an angle to the ground, statics gives the forces my first study missed. The lower the jack sits, the larger they get.

| Arm angle | Force in each arm pair | Tension in the lead screw | Force at each pin hole |
| --- | --- | --- | --- |
| 45° | 2,475 N | 3,500 N | 1,237 N |
| 30° | 3,500 N | 6,062 N | 1,750 N |
| 15° | 6,761 N | 13,062 N | 3,381 N |

The study used 875 N at each hole, so the worst case is the jack near its lowest loaded height.

## What I learned

A factor of safety of 1.12 on a part that works every day told me to question my setup before the part. The peak sits at the fixed pin holes, which points to boundary conditions that are too stiff, and possibly a stress singularity.

A second study added to the doubt. I changed the arm interface to AISI 4340 steel and the reported peak rose from 313.7 to 512.9 MPa. In a linear study with the same shape and load, a stronger steel should not change the stress, so I do not count that run as a result.

## Next steps

- Rerun both materials on an identical mesh, load and set of fixtures
- Model the arm interface in the assembly with pin connections, and read the saddle stress separately from the hole edges
- Apply the full pin forces at the lowest loaded height
- Check the arms and lead screw by hand
