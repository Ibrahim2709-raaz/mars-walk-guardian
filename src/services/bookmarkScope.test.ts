import { describe, expect, it } from 'vitest';
import type { MarsBookmark } from '../data/mars3DData';
import { getBookmarkScope } from './bookmarkScope';

function bookmark(id: string, coordinates: [number, number]): MarsBookmark {
  return {
    id,
    name: id,
    category: id === 'gale-base' ? 'base' : 'feature',
    description: 'Test bookmark',
    coordinates,
    camera: {
      position: { x: coordinates[0], y: coordinates[1], z: 0 },
      heading: 0,
      tilt: 0
    }
  };
}

describe('bookmark routing scope', () => {
  it('treats Gale Base as the routing origin', () => {
    expect(getBookmarkScope(bookmark('gale-base', [137.38017, -4.80426]))).toBe('base');
  });

  it('allows terrain routing for the verified local science target', () => {
    expect(getBookmarkScope(bookmark('science-candidate', [137.37951, -4.80542]))).toBe('terrain');
  });

  it('keeps distant landmarks visualization-only', () => {
    expect(getBookmarkScope(bookmark('olympus-mons', [-133.8, 18.65]))).toBe('regional');
    expect(getBookmarkScope(bookmark('jezero-crater', [77.45, 18.38]))).toBe('regional');
  });
});
