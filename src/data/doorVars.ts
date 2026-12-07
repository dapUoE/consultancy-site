import art from './doorArt';

// Positions for the game's sprites, as percentages of the 480x270 scene.
const pc = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
const [cx0, cy0, cx1, cy1] = art.bouncerCrop;
const T = 26; // size of an arrival, in scene pixels

export const doorVars = [
  `--man-l:${pc(cx0, art.w)}`, `--man-t:${pc(cy0, art.h)}`, `--man-w:${pc(cx1 - cx0, art.w)}`, `--man-h:${pc(cy1 - cy0, art.h)}`,
  `--tok-w:${pc(T, art.w)}`, `--tok-t:${pc(art.ground - T + 1, art.h)}`,
  `--tok-stand:${pc(art.stand[0] - T / 2, art.w)}`, `--tok-door:${pc(art.doorBase[0] - T / 2, art.w)}`,
  ...Object.entries(art.frames).map(([k, v]) => `--f-${k}:${v}`),
].join(';');
