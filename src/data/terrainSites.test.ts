import { describe, expect, it } from 'vitest';
import {
  BASE_POSITION,
  cellToLngLat,
  isInsideTerrainCrop,
  lngLatToCell,
  SCIENCE_TARGET_POSITION,
  TERRAIN_BASE_COORDINATES,
  TERRAIN_TARGET_COORDINATES
} from './terrainSites';

describe('verified Gale terrain coordinates', () => {
  it('round-trips the base and science target anchors', () => {
    expect(lngLatToCell(...TERRAIN_BASE_COORDINATES)).toEqual(BASE_POSITION);
    expect(lngLatToCell(...TERRAIN_TARGET_COORDINATES)).toEqual(SCIENCE_TARGET_POSITION);
    expect(cellToLngLat(BASE_POSITION.row, BASE_POSITION.column)).toEqual(TERRAIN_BASE_COORDINATES);
  });

  it('accepts local coordinates and rejects distant Mars landmarks', () => {
    expect(isInsideTerrainCrop(TERRAIN_TARGET_COORDINATES)).toBe(true);
    expect(isInsideTerrainCrop([-133.8, 18.65])).toBe(false);
    expect(isInsideTerrainCrop([77.45, 18.38])).toBe(false);
  });
});
