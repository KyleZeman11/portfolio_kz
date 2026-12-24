---
title: Adjustable-deadrise keel hinge
summary: Our team is designing a watertight, slam-resistant keel hinge that lets one 8 meter hull fold from a 35° deep V for rough water to a 10° nearly flat bottom for the beach.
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
coverAlt: Isometric drawing of the 8 meter hull above three cross sections showing the keel hinge at 10°, 22.5° and 35° deadrise
---

## Problem

A hull's V-shaped bottom, its deadrise, is fixed. A deep V cuts waves; a flat bottom reaches the beach. Coast Guard and military crews need both in one trip, so we are designing a keel hinge that lets one 8 meter hull change shape.

| Requirement | Target |
| --- | --- |
| Wave slamming | 20 g impact over 0.1 seconds |
| Leakage | Under 100 liters per hour |
| Fatigue life | More than 4,000 peak-load cycles |
| Hinge weight | No more than 5% of the boat |

## Approach

- **Customer needs:** 10 stakeholder interviews. Top worries were leaks and a hinge stuck in an unsafe position.
- **Concept selection:** 35 options, narrowed to 25 concepts, 8 feasible, 3 after Pugh analysis and 1 winner in a weighted decision matrix.
- **Design:** at our sponsor's direction we moved to a continuous rubber "living hinge": fabric-reinforced rubber bonded between fiberglass-covered plywood panels. Fewer parts, easier to seal, within budget.

![Drawing of the test section with a V-shaped profile, 100 inches across, 28.2 inches tall and 12 inches wide](/images/projects/adjustable-deadrise-keel/test-section-drawing.png)
*Our 12 inch wide test section of the hull, dimensions in inches.*

We ran nonlinear finite element analysis (FEA) in SolidWorks on that slice at 22.5° under 6 psi of water pressure, comparing two hinge widths.

![Stress plot of the hull slice with the highest stress where the rubber hinge meets the rigid panel](/images/projects/adjustable-deadrise-keel/fea-hinge-stress.png)
*Stress in the 3 inch hinge. It peaks where the rubber meets the panel.*

## Results so far

| Hinge width | Peak stress | Sag | Strain |
| --- | --- | --- | --- |
| 3 inch | 54.8 MPa | 29.4 millimeters | 2.9% |
| 12 inch | 61.0 MPa | 44.6 millimeters | 4.0% |

- **Narrower is stronger:** the 3 inch hinge cut peak stress 10% and sag 34%, but it must still fold through 10° to 35°.
- **The bond line is the weak spot,** so it is the focus of our testing.
- **On budget:** $535 of $1,000 spent.

![Plywood hull panel laid out on the workbench, ready for the fiberglass layup](/images/projects/adjustable-deadrise-keel/build-panel.jpg)
*Build underway: hull panel ready for the fiberglass and epoxy layup.*

## Industry poster

We presented the project to industry judges in December 2026. Sponsor, teammate and supplier names are removed from this copy.

<div class="figure-small">

[![Project poster with sections on the problem, customer needs, concept selection, current design, FEA results, cost and build progress](/images/projects/adjustable-deadrise-keel/poster.jpg)](/Keel_Hinge_Poster.pdf)
*Select the poster to open the full-size PDF.*

</div>

## Next steps (spring 2027)

- Bend and peel tests on hinge samples (ASTM D412)
- Pressure tests at 10°, 22.5° and 35°, compared against the FEA
- Repeated fold cycles with leak checks
