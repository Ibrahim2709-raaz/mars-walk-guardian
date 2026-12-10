# Case Study: Mars Rover Guardian

## Problem

The shortest path across Mars is not necessarily a feasible rover path. A useful mission planner must account for terrain, rover resources and uncertainty while clearly distinguishing real planetary data from simulated operational assumptions.

## Team outcome

Mars Rover Guardian was created for the NASA Space Apps Challenge as an end-to-end rover-routing demonstration. Ibrahim Salman led the team, coordinated integration, contributed the weighted A* routing system, ran the final demo and helped shape the pitch.

## Product decision

The project deliberately avoids claiming planet-wide safe routing. It uses global Mars services for exploration, but limits operational routing to a native-resolution HiRISE crop whose pixels, coordinates and provenance were validated.

## Solution

- A React interface presents tactical, orbital, first-person and rover-replay views.
- A Python FastAPI service owns the terrain dataset and route calculation.
- Weighted A* rejects unsafe cells and compares feasible paths using distance, terrain penalties and physical energy.
- An emergency control injects a simulated blockage and calculates a return route.
- Every important layer is labeled as measured, derived, assumed or simulated.

## Demonstration result

| Scenario | Distance | Energy | Normalized risk | Remaining battery |
| --- | ---: | ---: | ---: | ---: |
| Nominal outbound | 85.74 m | 21.43 Wh | 0.31 | 78.57 Wh |
| Simulated emergency return | 90.48 m | 22.62 Wh | 0.32 | 42.38 Wh |

The emergency route visibly detours around a simulated rectangular blockage while preserving the original route for comparison.

## Engineering lessons

1. Data provenance is part of the interface, not an appendix.
2. A small verified dataset is more credible than unsupported global coverage.
3. Physical energy and normalized route preference must remain separate calculations.
4. A visually convincing route is not enough; API, terrain and browser behavior require independent tests.
5. Explicit limitations increase trust when the system mixes measured and simulated inputs.

## Next product milestone

The next major milestone is a mission scenario editor with selectable in-crop targets, drawn hazards and comparable safest, shortest and lowest-energy routes.
