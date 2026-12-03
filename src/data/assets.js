// Folders for images whose file names stay the same when the artwork changes.
// Browsers and Hostinger can keep old copies of a file for a while, so when the artwork in one of
// these folders is replaced, the folder gets a new name. That makes every visitor download the new
// version right away. (Dec 2, 2026: the vest-character set in /mascots was still showing for the
// owner after the hoodie set replaced it, so the folder moved to /mascot-styles.)
export const MASCOT_DIR = '/mascot-styles';
// Interface themes have no drawing of their own and show one of the drawn styles (Dec 3, 2026).
const MASCOT_FOR = { glass: 'flat' };
export const mascotImg = (id, size = 'full') =>
  `${MASCOT_DIR}/${MASCOT_FOR[id] || id}${size === 'thumb' ? '.thumb' : ''}.webp`;
