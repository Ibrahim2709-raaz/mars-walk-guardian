# Architecture

Mars Rover Guardian separates planetary visualization from local, evidence-bounded terrain routing.

```mermaid
flowchart LR
    User[Mission operator] --> React[React + TypeScript interface]
    React --> Map2D[MapLibre tactical map]
    React --> Globe[ArcGIS Mars globe and surface view]
    React --> Replay[React Three Fiber rover replay]
    React --> API[FastAPI routing service]
    API --> Cache[Cached 201 x 201 terrain grid]
    Cache --> DTM[HiRISE measured elevation]
    Cache --> Derived[Derived roughness and slope proxy]
    Cache --> Sim[Simulated slip and blocked cells]
    API --> AStar[Weighted A-star search]
    AStar --> React
```

## Frontend

- `src/App.tsx` coordinates mission state, route requests, emergency simulation and view selection.
- `src/components/MarsMap.tsx` renders the verified local route and simulated hazard in 2D.
- `src/components/Mars3DScene.tsx` provides global orbital and first-person exploration.
- `src/components/rover/` renders the local terrain mesh, rover model and route playback.
- `src/services/bookmarkScope.ts` enforces the boundary between local routing and regional visualization.
- `src/services/routingApi.ts` contains the typed FastAPI client contract.

## Backend

- `backend/app/main.py` defines validation, liveness, readiness and routing endpoints.
- `backend/app/terrain_dataset.py` loads and caches the verified terrain crop and exposes provenance metadata.
- `backend/app/routing.py` performs constrained weighted A* over eight-neighbor terrain cells.

The browser sends grid positions, rover state, threshold overrides and simulated blocked cells. The measured terrain grid remains server-side.

## Route evaluation

A candidate edge is rejected when it violates validity, blockage, slip, along-slope, cross-slope or battery-reserve constraints. Traversable edges receive a weighted score based on distance, terrain risk and physical energy use. Physical energy and normalized route score remain separate outputs.

## Deployment

```mermaid
flowchart LR
    GitHub[GitHub main] --> CI[GitHub Actions verification]
    GitHub --> Pages[GitHub Pages frontend]
    GitHub --> Render[Render FastAPI service]
    Pages --> Render
```

- GitHub Pages serves the static Vite build.
- Render serves the FastAPI API and caches the terrain dataset in process memory.
- The frontend API origin is injected through `VITE_ROUTING_API_URL` during the Pages build.

## Trust boundary

Only coordinates inside the verified Gale crop can produce terrain safety, risk, energy and feasibility results. Other Mars bookmarks can reposition the camera but cannot produce local-routing claims.
