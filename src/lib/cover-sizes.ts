import type { Photo } from '@/types/project';

/**
 * Width for the `sizes` attribute of a photo that covers a box of another
 * shape. A landscape file in an upright box is scaled to the box height, so it
 * needs more pixels than the box is wide.
 */
export function coverWidth(photo: Photo, boxRatio: number, boxVw: number) {
  const scale = Math.max(1, photo.width / photo.height / boxRatio);
  return `${Math.ceil(boxVw * scale)}vw`;
}
