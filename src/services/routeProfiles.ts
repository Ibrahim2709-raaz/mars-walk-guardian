import type { RouteProfile } from './routingApi';

export interface RouteProfileDefinition {
  id: RouteProfile;
  label: string;
  description: string;
}

export const ROUTE_PROFILES: RouteProfileDefinition[] = [
  {
    id: 'balanced',
    label: 'Balanced',
    description: 'Balances distance, terrain risk and energy.'
  },
  {
    id: 'safest',
    label: 'Safest',
    description: 'Accepts a longer traverse to reduce terrain risk.'
  },
  {
    id: 'energy_saver',
    label: 'Energy saver',
    description: 'Prioritizes physical driving energy and distance.'
  }
];

export const EMERGENCY_ROUTE_PROFILE: RouteProfile = 'safest';

export function getRouteProfileDefinition(profile: RouteProfile): RouteProfileDefinition {
  return ROUTE_PROFILES.find((candidate) => candidate.id === profile) ?? ROUTE_PROFILES[0];
}
