import type { MarsBookmark } from '../data/mars3DData';
import { isInsideTerrainCrop } from '../data/terrainSites';

export type BookmarkScope = 'terrain' | 'base' | 'regional';

/**
 * Keep routing claims inside the verified HiRISE crop. The base is a reset
 * action rather than a target, and every other Mars location is view-only.
 */
export function getBookmarkScope(bookmark: MarsBookmark): BookmarkScope {
  if (bookmark.id === 'gale-base') return 'base';
  return isInsideTerrainCrop(bookmark.coordinates) ? 'terrain' : 'regional';
}
