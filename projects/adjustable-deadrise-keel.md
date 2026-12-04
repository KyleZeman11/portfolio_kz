---
title: Adjustable-deadrise keel hinge
summary: A watertight, slam-resistant keel hinge that lets one 8 meter hull fold from a 35° deep V for rough water to a 10° nearly flat bottom for the beach.
date: 2026-09-01
timeframe: Fall 2026 to Spring 2027
status: in-progress
context: Senior design capstone, MAE 451 / 494, industry sponsored and judged by industry reviewers
team: Six people
tools:
  - SolidWorks
  - Nonlinear finite element analysis (SolidWorks Simulation)
  - Customer interviews and House of Quality
  - Pugh and weighted decision matrices
highlights:
  - value: 10° to 35°
    label: Deadrise range
  - value: 20 g
    label: Wave slam design load
  - value: 54.8 MPa
    label: Peak hinge stress, 3 inch hinge
  - value: $535 of $1,000
    label: Budget used
cover: /images/projects/adjustable-deadrise-keel/cover.png
coverAlt: SolidWorks drawing of the 8 meter hull in top, side, end and isometric views, with hull panels, living hinge, thwarts and supports numbered
---

## Problem

**One boat, any coastline.** A hull's V-shaped bottom, its deadrise, is fixed when it is built. A deep V cuts through waves; a flat bottom reaches the beach. Coast Guard, military and rescue crews need both in the same trip.

![Three hull cross sections at 10°, 22.5° and 35° deadrise, from flat for shallow water to a deep V for rough water](/images/projects/adjustable-deadrise-keel/deadrise-angles.png)
*One hull, three keel angles.*

Our objective was to design, prototype and test a watertight, slam-proof keel joint for an 8 meter hull. The actuation system was outside our scope; we own the hinge and how it joins the rest of the hull.

| Requirement | Target |
| --- | --- |
| Deadrise range | 10° to 35°, tested at 10°, 22.5° and 35° |
| Wave slamming | 20 g impact over 0.1 seconds |
| Leakage | Under 100 liters per hour |
| Fatigue life | More than 4,000 peak-load cycles |
| Hinge weight | No more than 5% of the boat's weight |

## Approach

### Customer needs and benchmarking

We interviewed 10 stakeholders. Their top worries were leaks and a hinge stuck in an unsafe position; our sponsor's first concern was crack growth and fatigue. The top four priorities, 64% of the total weight in our House of Quality, all depend on the hinge structure.

We benchmarked catamaran landing craft and active trim systems and reviewed the patents. No production boat changes its deadrise with a keel joint today.

### Concept selection

We broke the hinge into five functions: take the actuator force, rotate the panels, lock the angle, carry hull and slam loads, and keep water out. Then we narrowed the options step by step:

- **35** options in the morphological matrix
- **25** concepts generated
- **8** passed feasibility screening
- **3** remained after two rounds of Pugh analysis
- **1** won the weighted decision matrix: pinned segments with a reinforced rubber seal, 8.21 against 7.86

When our sponsor narrowed the scope to a flexible keel, we kept the winner's membrane seal and dropped the pins in favor of a continuous rubber "living hinge". It has fewer parts, is simpler to seal and fits the budget.

### Current design

The hinge is a strip of fabric-reinforced rubber about 0.4 inch thick: the woven fabric carries the load while the rubber bends. It is bonded between plywood panels laminated with fiberglass and epoxy. Our test section is a 12 inch wide slice of the hull, 100 inches across the V, held at each angle by wooden frames.

![Drawing of the test section with a V-shaped profile, 100 inches wide and 12 inches deep](/images/projects/adjustable-deadrise-keel/test-section-drawing.png)
*Test section drawing, dimensions in inches.*

### Finite element analysis

We ran nonlinear finite element analysis (FEA) in SolidWorks Simulation on a 12 inch slice of the hull at 22.5°, with 6 psi (41.4 kPa) of water pressure on the outer surface, and compared two hinge widths.

![Stress plot of the hull slice with the highest stress where the rubber hinge meets the rigid panel](/images/projects/adjustable-deadrise-keel/fea-hinge-stress.png)
*Stress, 3 inch hinge. Red marks the highest stress, where the rubber meets the rigid panel.*

![Displacement plot of the hull slice with the largest sag along the middle of the hinge](/images/projects/adjustable-deadrise-keel/fea-hinge-sag.png)
*Sag, 3 inch hinge. The hinge deflects most along its middle.*

## Results so far

| Hinge width | Peak stress | Sag | Strain |
| --- | --- | --- | --- |
| 3 inch | 54.8 MPa | 29.4 millimeters | 2.9% |
| 12 inch | 61.0 MPa | 44.6 millimeters | 4.0% |

- **A narrower hinge is stronger and stiffer.** Going from 12 inch to 3 inch cut peak stress by 10%, sag by 34% and strain by 28%.
- **But it cannot be too narrow.** The hinge still has to fold through the full 10° to 35° range, so width is a trade-off between stiffness and range of motion.
- **Stress peaks where rubber meets panel.** That bond line is where we expect fatigue cracks to start, and it is the focus of our testing.
- **On budget:** $535 of the $1,000 budget is spent, leaving $465 for rework and next semester's testing.

### Build progress

Materials are in, the layup plan is set and the build was reviewed with the university machine shop. That review changed one decision: we will reinforce the 110° joint at the bow with wood instead of aluminum.

![Plywood hull panel cut and laid out on the workbench, ready for the fiberglass layup](/images/projects/adjustable-deadrise-keel/build-panel.jpg)
*Hull panel plywood, ready for the fiberglass and epoxy layup.*

## Next steps (spring 2027)

- Bend and peel tests on hinge coupons (ASTM D412)
- Pressure tests at 10°, 22.5° and 35°, compared against the FEA
- Repeated fold cycles with a leak check against the 100 liters per hour limit
- Evaluate a second, higher-strength hinge fabric with our sponsor
- Finish the build (frames, clamps and mounts) and move the panels with an actuator

Testing follows ASTM D412, D430 and D471 for rubber, ISO 283 for reinforced belting and ASME Y14.5 for the drawings.
