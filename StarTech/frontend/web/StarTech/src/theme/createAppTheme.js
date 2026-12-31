import { createTheme } from '@mui/material/styles';
import { arEG, enUS } from '@mui/material/locale';
import { getPalette } from './palette';
import { getTypography } from './typography';
import { components } from './components';

function getShadows(mode) {
  const a = mode === 'dark' ? [0.35, 0.45, 0.55] : [0.06, 0.1, 0.14];
  const sm = `0 2px 8px rgba(0,0,0,${a[0]})`;
  const md = `0 8px 24px rgba(0,0,0,${a[1]})`;
  const lg = `0 16px 40px rgba(0,0,0,${a[2]})`;
  // MUI needs exactly 25 entries: 0 is none, 1 small, 2 medium, the rest large.
  return ['none', sm, md, ...Array(22).fill(lg)];
}

export function createAppTheme(mode, direction) {
  return createTheme(
    {
      direction,
      palette: getPalette(mode),
      typography: getTypography(direction),
      shape: { borderRadius: 8 },
      spacing: 4, // spacing(4) = 16px
      shadows: getShadows(mode),
      components,
    },
    // Translates MUI's own text (pagination, "No options", etc.)
    direction === 'rtl' ? arEG : enUS,
  );
}
