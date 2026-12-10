import { describe, expect, it } from 'vitest';
import {
  EMERGENCY_ROUTE_PROFILE,
  getRouteProfileDefinition,
  ROUTE_PROFILES
} from './routeProfiles';

describe('V2 route profiles', () => {
  it('exposes each supported backend profile exactly once', () => {
    expect(ROUTE_PROFILES.map((profile) => profile.id)).toEqual([
      'balanced',
      'safest',
      'energy_saver'
    ]);
  });

  it('forces emergency routing to the safest profile', () => {
    expect(EMERGENCY_ROUTE_PROFILE).toBe('safest');
    expect(getRouteProfileDefinition(EMERGENCY_ROUTE_PROFILE).label).toBe('Safest');
  });
});
