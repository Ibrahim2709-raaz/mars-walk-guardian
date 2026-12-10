# Mars Rover Guardian V2 roadmap

V2 turns the hackathon demonstration into an evidence-bounded mission-planning tool. It preserves the verified Gale Crater crop and never implies planet-wide rover safety coverage.

## Milestone 1 — Mission strategy planning

- Add backend-owned route profiles: Balanced, Safest and Energy Saver.
- Keep physical energy and normalized route score separate.
- Force emergency return planning to use the Safest profile.
- Show the active objective and updated route metrics in the interface.
- Verify profile behavior with backend and frontend tests.

Acceptance criteria:

- The same valid start and target can be recalculated under all three profiles.
- The API returns the applied profile with every feasible or infeasible result.
- A controlled test proves the Safest profile accepts a longer path to reduce aggregate terrain risk.
- Existing nominal and emergency routes remain feasible.

## Milestone 2 — Interactive local mission planning

- Allow operators to select start and target cells inside the verified 201 × 201 crop.
- Validate unsafe or out-of-scope selections before routing.
- Display selected coordinates, elevation and data classification.
- Preserve the regional visualization-only boundary for the rest of Mars.

## Milestone 3 — Route comparison and mission plan

- Calculate all three strategies as an explicit comparison.
- Explain distance, energy and risk tradeoffs without declaring one universally best.
- Save a mission plan locally and export a concise JSON or printable report.
- Include dataset provenance, assumptions, warnings and software version.

## Milestone 4 — Operational resilience

- Add a deployment compatibility check between frontend and API versions.
- Improve Render cold-start status and retry behavior.
- Add end-to-end tests for nominal planning, profile switching and emergency return.
- Publish V2 only after the backend and frontend pass the live smoke test together.

## Non-goals

- No safety or feasibility claims outside the verified Gale terrain crop.
- No invented CRISM coverage, obstacle clearance or measured slip data.
- No claim that the educational rover model is flight-qualified.
