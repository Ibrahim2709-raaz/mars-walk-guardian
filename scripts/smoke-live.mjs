const frontendUrl = process.env.MWG_FRONTEND_URL ?? 'https://ibrahim2709-raaz.github.io/mars-walk-guardian/';
const apiUrl = process.env.MWG_API_URL ?? 'https://mars-walk-guardian-api.onrender.com';

async function request(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 75_000);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
    return response;
  } finally {
    clearTimeout(timeout);
  }
}

const frontend = await request(frontendUrl);
const html = await frontend.text();
if (!html.includes('Mars Rover Guardian')) {
  throw new Error('Frontend response did not contain the application title.');
}

const health = await request(`${apiUrl}/health`);
const healthBody = await health.json();
if (healthBody.status !== 'ok') throw new Error('Routing API health check was not OK.');

const ready = await request(`${apiUrl}/ready`);
const readyBody = await ready.json();
if (readyBody.status !== 'ready' || readyBody.terrain?.width_cells !== 201) {
  throw new Error('Routing API readiness check did not load the verified terrain crop.');
}

const route = await request(`${apiUrl}/terrain/route`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    start: { row: 32, column: 139 },
    target: { row: 100, column: 100 },
    rover_state: {
      battery_wh: 100,
      battery_reserve_wh: 10,
      energy_per_meter_wh: 0.25
    }
  })
});
const routeBody = await route.json();
if (!routeBody.feasible || routeBody.path?.length < 2) {
  throw new Error('Live terrain route was not feasible.');
}

console.log(JSON.stringify({
  frontend: 'ok',
  api: healthBody,
  terrain: readyBody.terrain,
  route: {
    feasible: routeBody.feasible,
    distance_m: routeBody.distance_m,
    energy_wh: routeBody.energy_wh,
    risk_score: routeBody.risk_score
  }
}, null, 2));
