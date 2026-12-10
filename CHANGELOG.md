# Changelog

All notable project changes are recorded here. The project follows semantic versioning from v1.0.0 onward.

## [2.0.0-alpha.2] - 2026-12-10

### Added

- Interactive target selection inside the verified Gale terrain crop.
- A server-side route-comparison endpoint that evaluates all three V2 strategies against one mission state.
- Side-by-side distance, energy and normalized-risk outputs for the selected target.
- A snapped target indicator on the tactical map.

### Safety boundary

- Out-of-crop target clicks are rejected before routing.
- Regional Mars bookmarks remain visualization-only.

## [2.0.0-alpha.1] - 2026-12-10

### Added

- Backend-owned Balanced, Safest and Energy Saver route profiles.
- A V2 mission-strategy selector in the route decision panel.
- Explicit route-profile metadata in routing results and explanations.
- A staged V2 roadmap covering interactive local planning, route comparison, export and resilience.

### Changed

- Emergency return routing now explicitly uses the Safest profile.
- Frontend and API prerelease versions are synchronized at `2.0.0-alpha.1`.

## [1.0.0] - 2026-12-09

### Added

- Four mission views: tactical map, rover replay, Mars globe and first-person surface exploration.
- Python weighted A* terrain routing over a verified 201 × 201 HiRISE DTM crop.
- Nominal outbound planning and simulated emergency return routing.
- Scoped Mars bookmarks that restrict safety and feasibility calculations to the verified Gale crop.
- 3D rover replay using the project rover model, terrain mesh and HiRISE orthophoto.
- API liveness and terrain-readiness endpoints with release version metadata.
- Frontend tests for terrain coordinate conversion and bookmark routing scope.
- Continuous integration for frontend tests, production build, dependency audit and Python tests.
- Repeatable public deployment smoke test.

### Data boundaries

- HiRISE elevation and orthophoto inputs are measured products.
- Roughness and local slope proxies are derived.
- Slip risk, blockage, rover telemetry and rover energy parameters are simulated project assumptions.
- Global bookmarks outside the verified crop are visualization-only.

### Known limitations

- The target is linked to a supplied Sol 4621 waypoint; exact boxwork geology is unconfirmed.
- The local slope field is a conservative magnitude proxy rather than directional cross-slope.
- CRISM overlap at the target remains unverified.
- This educational system is not flight software or a certified rover-safety product.
