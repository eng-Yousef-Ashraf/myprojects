import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from '@mui/stylis-plugin-rtl';
import { prefixer } from 'stylis';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useTranslation } from 'react-i18next';
import { createAppTheme } from '../theme/createAppTheme';
import { readSetting, saveSetting } from '../utils/storage';

const ltrCache = createCache({ key: 'mui' });
const rtlCache = createCache({ key: 'muirtl', stylisPlugins: [prefixer, rtlPlugin] });

const ColorModeContext = createContext(null);

export function useColorMode() {
  return useContext(ColorModeContext);
}

function initialMode() {
  const saved = readSetting('startech-mode');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function AppProviders({ children }) {
  const { i18n } = useTranslation();
  const [mode, setMode] = useState(initialMode);
  const direction = i18n.dir(i18n.resolvedLanguage);

  // Set on <html> so dialogs and menus (rendered outside the app) flip too.
  useLayoutEffect(() => {
    document.documentElement.dir = direction;
    document.documentElement.lang = i18n.resolvedLanguage;
  }, [direction, i18n.resolvedLanguage]);

  useEffect(() => saveSetting('startech-mode', mode), [mode]);

  const theme = useMemo(() => createAppTheme(mode, direction), [mode, direction]);
  const colorMode = useMemo(
    () => ({ mode, toggleMode: () => setMode((m) => (m === 'light' ? 'dark' : 'light')) }),
    [mode],
  );

  return (
    <CacheProvider value={direction === 'rtl' ? rtlCache : ltrCache}>
      <ColorModeContext.Provider value={colorMode}>
        <ThemeProvider theme={theme}>
          <CssBaseline enableColorScheme />
          {children}
        </ThemeProvider>
      </ColorModeContext.Provider>
    </CacheProvider>
  );
}
