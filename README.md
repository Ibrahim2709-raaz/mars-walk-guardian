# Mars Rover Guardian

[![Verify v1](https://github.com/Ibrahim2709-raaz/mars-walk-guardian/actions/workflows/ci.yml/badge.svg)](https://github.com/Ibrahim2709-raaz/mars-walk-guardian/actions/workflows/ci.yml)
[![Deploy frontend](https://github.com/Ibrahim2709-raaz/mars-walk-guardian/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/Ibrahim2709-raaz/mars-walk-guardian/actions/workflows/deploy-pages.yml)
[![Version](https://img.shields.io/badge/version-2.0.0--alpha.2-orange.svg)](CHANGELOG.md)

Mars Rover Guardian is a four-view Mars exploration and rover-mission planning application built for the NASA Space Apps Challenge. It combines:
1. **Interactive 3D Mars Globe & Surface Explorer** built with the ArcGIS Maps SDK for JavaScript (`SceneView` in global mode, Mars 2000 spatial reference), referencing the architecture of [Esri Explore Mars](https://github.com/Esri/explore-mars).
2. **Tactical Rover Traverse & Emergency Rerouting System** in Gale Crater, driven by a Python FastAPI weighted A* routing backend with real HiRISE DTM elevation.
3. **3D Rover Replay** that animates a fictional rover over the measured local terrain and calculated route.

**Live application:** [ibrahim2709-raaz.github.io/mars-walk-guardian](https://ibrahim2709-raaz.github.io/mars-walk-guardian/)

**Routing API:** [mars-walk-guardian-api.onrender.com/health](https://mars-walk-guardian-api.onrender.com/health)

> This is an educational planning demonstration, not flight software or a certified rover-safety system.

**Project documentation:** [Architecture](docs/ARCHITECTURE.md) · [V2 roadmap](docs/V2_ROADMAP.md) · [Case study](docs/CASE_STUDY.md) · [Changelog](CHANGELOG.md) · [Release checklist](docs/RELEASE_CHECKLIST.md) · [Contributing](CONTRIBUTING.md)

> **V2 alpha:** The V2 branch adds backend-owned Balanced, Safest and Energy Saver mission strategies, interactive local target selection and side-by-side tradeoff comparison. The live public deployment remains the stable V1 release until the V2 backend and frontend pass coordinated deployment checks.

---

## Mission Scope and Data Boundary

The operational routing demonstration is intentionally limited to a verified **201 × 201-cell HiRISE terrain crop in Gale Crater**. Each cell represents approximately 1.012 m. The simulated base is at grid cell `(32, 139)`, and the Sol 4621 waypoint-linked science-target candidate is at `(100, 100)`.

- Bookmarks inside the verified crop may use the Python weighted A* terrain router.
- **Gale Rover Base — Simulated Operations Point** is the fictional routing origin, not a real NASA facility.
- Bookmarks elsewhere on Mars provide camera and regional context only. The application does **not** invent terrain safety, energy, risk, or route feasibility outside the verified crop.
- The science target is a waypoint-linked candidate. Exact boxwork geology at that coordinate is not confirmed.

| Input | Classification | Use in the project |
| --- | --- | --- |
| HiRISE DTM elevation | Measured NASA/USGS-derived product | Local elevation and terrain routing |
| HiRISE red-band orthophoto | Measured NASA/JPL-Caltech/UArizona product | 3D local terrain texture |
| Roughness | Derived from a 5 × 5 elevation window | Weighted routing penalty |
| Global Mars imagery and elevation | NASA/USGS-derived services | Planet-scale visual context |
| CRISM/mineral layer | Illustrative mock layer; local overlap unverified | Science-story context only |
| Slip risk and blocked cells | Simulated | Emergency demonstration |
| Battery, temperature, communications and rover telemetry | Simulated fictional rover state | Mission constraints and interface feedback |

The approved fictional rover energy model uses **100 Wh capacity**, a **10 Wh reserve**, and **0.25 Wh/m** driving energy. The emergency demonstration begins with 65 Wh and injects a simulated rectangular blockage at rows 62–72 and columns 115–135.

---

## Viewing Modes

### Mode 1: Orbital 3D Globe
- **True Planetary Scale**: Uses `GCS_Mars_2000` (`wkid: 104971`) with a physical semi-major radius of 3,396,190 meters.
- **Deep Space Environment**: Atmospheric Rayleigh scattering is disabled (`atmosphereEnabled: false`), revealing an authentic cosmic starfield and direct solar lighting.
- **Global Elevation & Color Imagery**: Blends USGS/NASA Astrogeology Mars DEM (200m/px) and high-resolution viking/global imagery tiles.
- **Interactive Bookmarks**: Seamless animated fly-to transitions (`view.goTo`) to major geological wonders:
  - *Olympus Mons* (tallest planetary shield volcano in the Solar System)
  - *Valles Marineris* (the Grand Canyon of Mars)
  - *Gale Crater* (Curiosity rover site & mission base)
  - *Jezero Crater* (Perseverance rover & Ingenuity site)
  - *North & South Polar Caps* (Planum Boreum & Planum Australe)
- **Historic Landing Sites & Traverse Trajectory**: 3D markers for Curiosity, Perseverance, Opportunity, the simulated Gale operations point, the science-target candidate, and the emergency obstacle zone.
- **Scoped Bookmark Actions**: `VIEW` moves the camera without changing the mission. `SET TARGET` is available for verified local terrain; distant landmarks open in clearly labeled regional-visualization mode.

### Mode 2: First-Person Surface View ("Drop Me Here")
- **Ground Dropping**: Click the **"DROP ME ANYWHERE ON MARS"** button and click any point on the Martian surface. The camera smoothly descends from orbit down to surface level (~1.7 m above terrain).
- **Ground-Hugging Elevation Tracking**: Continuously queries elevation (`view.map.ground.queryElevation(point)`) along the movement vector to lock the camera to eye-level (1.7 m AGL) across slopes and craters.
- **Full Locomotion & Mouselook Controls**:
  - `W` / `A` / `S` / `D` or Arrow Keys: Walk forward, backward, strafe left/right
  - `Shift`: Sprint (3.2× speed multiplier)
  - `Q` / `E`: Adjust observer eye height (0.5 m to 25.0 m)
  - Mouse Click & Drag: 360° heading rotation and clamped tilt (-60° to +75°)
  - Mobile Virtual D-Pad: On-screen touch directional pad for touchscreens
  - `Esc`: Return to orbital view
- **Tactical Surface HUD**: Real-time Martian coordinates (Latitude/Longitude in degrees), absolute datum elevation (meters), camera heading (degrees), current eye height, nearest landmark distance, and active locomotion status.

### Mode 3: 2D Tactical Traverse View
- Focused high-resolution (1.012 m/cell) local routing interface in Gale Crater.
- Live outbound traverse planning (cyan) and emergency detour calculation (bold red around simulated rectangular hazard zone rows 62–72, cols 115–135).

### Mode 4: 3D Rover Replay
- Animates the fictional AER-1 rover along the route returned by the Python service.
- Drapes the HiRISE orthophoto over the measured local elevation mesh.
- Supports nominal and emergency route playback with selectable camera views.
- Uses visual time acceleration; the displayed rover state, wheel slip, blockage, and telemetry are simulated.

---

### 3D Rover terrain imagery

The 3D Rover view drapes a contrast-adjusted crop of the HiRISE red-band orthophoto `PSP_009149_1750_RED_A_01_ORTHO` (NASA/JPL-Caltech/UArizona) over the measured HiRISE elevation mesh. The 804 × 804 crop starts at zero-based pixel column 5728 and row 29879 in the orthoimage. The imagery has approximately 0.25 m pixels and covers the same area as the 201 × 201 elevation grid. Surface tint and lighting are illustrative.

[HiRISE terrain and orthophoto products](https://www.uahirise.org/dtm/dtm.php?ID=PSP_009149_1750)

## First-Person Camera Controller Architecture

The first-person camera controller (`src/components/Mars3DScene.tsx`) operates via an asynchronous, requestAnimationFrame-backed update loop:

1. **Planetary Displacement Math**:
   Movement vectors are projected onto the Mars sphere (`R = 3,396,190 m`):
   $$\Delta \text{lat} = \frac{\Delta y}{R} \times \frac{180}{\pi}$$
   $$\Delta \text{lon} = \frac{\Delta x}{R \cdot \cos(\text{lat}_{\text{rad}})} \times \frac{180}{\pi}$$
   This accounts for longitudinal convergence towards the Martian poles.

2. **Real-Time Surface Clamping (`queryElevation`)**:
   As the user moves, the target geographic coordinate is sampled against the active 3D elevation service:
   ```typescript
   const elevationResult = await view.map.ground.queryElevation(testPoint);
   const surfaceZ = elevationResult.geometry.z;
   camera.position.z = surfaceZ + eyeHeight; // Clamped at 1.7 m above Martian soil
   ```

3. **Gimbal & Look Clamping**:
   Pitch (tilt) is strictly clamped between $15^\circ$ (looking up) and $150^\circ$ (looking down), preventing camera inversion or disorientation while maintaining full $360^\circ$ heading control.

---

## ArcGIS Layers and APIs Used

| Component / Layer | Specification / Endpoint | Purpose |
| --- | --- | --- |
| **Spatial Reference** | `SpatialReference({ wkid: 104971 })` | GCS_Mars_2000 spheroid definition |
| **SceneView** | `@arcgis/core/views/SceneView` | 3D WebGL global globe renderer |
| **Mars Global Elevation** | `https://astro.arcgis.com/arcgis/rest/services/OnMars/MDEM200M/ImageServer` | USGS/NASA 200m global Mars DTM |
| **Mars Global Imagery** | `https://astro.arcgis.com/arcgis/rest/services/OnMars/MDIM21/ImageServer` | Mars Viking MDIM 2.1 color mosaic |
| **Gale Crater HiRISE** | `https://astro.arcgis.com/arcgis/rest/services/OnMars/Gale_HiRISE/ImageServer` | High-resolution local Gale orbital imagery |
| **GraphicsLayer** | `@arcgis/core/layers/GraphicsLayer` | 3D landing site pins, route polylines, and hazard envelopes |
| **Elevation Query API** | `ground.queryElevation(geometry)` | Dynamic raycasting for ground-level camera anchoring |

---

## Technical Limitations & Terrain Resolution

- **Global DEM Resolution**: The global Mars elevation layer operates at approximately 200 meters per pixel. When walking at 1.7 meters eye-level in first-person mode, micro-relief (small rocks, pebbles, sand dunes under 200 meters across) is smoothly interpolated between ground postings rather than presenting photogrammetric sub-meter roughness.
- **Local HiRISE Overlay**: Local sub-meter terrain crops (such as the 1.012 m/cell Gale Crater crop used by the Python routing service) provide high-resolution feature recognition, while the global layer ensures planet-wide navigation.
- **No planet-wide safety routing**: Global bookmarks are visual exploration aids. Route feasibility is calculated only for coordinates inside the verified local crop.
- **Derived and simulated hazards**: Roughness is derived from elevation. Slip risk, blocked cells, rover telemetry, and emergency conditions are project simulations rather than measured obstacle-clearance evidence.
- **Provisional science interpretation**: The target is associated with a supplied Sol 4621 waypoint, but exact boxwork geology and local CRISM coverage remain unverified.

---

## Quickstart Setup & Run

### Prerequisites
- Node.js 22.12+ & npm 10+
- Python (v3.10+)

### 1. Start Python Routing Backend
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt
python -m uvicorn backend.app.main:app --reload --port 8000
```
API health endpoint: `http://127.0.0.1:8000/health`

Additional API endpoints:

- `GET /` — service name, version and documentation link.
- `GET /ready` — verifies that the 201 × 201 terrain crop can be loaded.
- `GET /terrain/info` — dataset dimensions, sites, provenance and assumptions.
- `POST /terrain/route` — calculates a route over the cached terrain crop.
- `GET /docs` — interactive OpenAPI documentation.

### 2. Start Frontend
```powershell
npm ci
npm run dev
```
Open `http://localhost:5173`. Use the top navigation bar to toggle between:
- **3D GLOBE** (Mode 1: Orbital exploration & bookmarks)
- **1ST-PERSON** (Mode 2: Surface walking & telemetry HUD)
- **2D TACTICAL** (Mode 3: Local Gale Crater mission grid)
- **ROVER** (Mode 4: 3D route replay)

### 3. Verify
```powershell
npm run build
npm test
python -m unittest discover -s backend/tests -v
```

Run every frontend release gate with `npm run verify`. After deployment, run `npm run smoke:live` to check the public frontend, API readiness and a real nominal route.

## GitHub Pages

Every push to `main` runs `.github/workflows/deploy-pages.yml`. The workflow builds the React interface with Node.js 22 and publishes it at `/mars-walk-guardian/`.

GitHub Pages hosts the static frontend. The Python FastAPI backend is deployed separately on Render using `render.yaml`. During the Pages build, `VITE_ROUTING_API_URL` is set to `https://mars-walk-guardian-api.onrender.com`, enabling the public site to request live weighted A* routes.

Render's free service may sleep while inactive, so the first routing request can take longer while the service wakes up.

## Verified Demonstration Baseline

For the committed base and target using the approved fictional rover assumptions:

| Scenario | Distance | Energy | Normalized risk | Battery after traverse |
| --- | ---: | ---: | ---: | ---: |
| Nominal outbound route | 85.74 m | 21.43 Wh | 0.31 | 78.57 Wh |
| Simulated emergency return | 90.48 m | 22.62 Wh | 0.32 | 42.38 Wh from a 65 Wh emergency state |

Values are outputs of the current demonstration dataset and assumptions, not guarantees for a physical Mars rover.
