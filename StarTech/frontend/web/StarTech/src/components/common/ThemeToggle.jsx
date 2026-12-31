import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Tooltip from '@mui/material/Tooltip';
import DarkModeRounded from '@mui/icons-material/DarkModeRounded';
import LightModeRounded from '@mui/icons-material/LightModeRounded';
import { useTranslation } from 'react-i18next';
import { useColorMode } from '../../providers/AppProviders';

export default function ThemeToggle() {
  const { t } = useTranslation();
  const { mode, toggleMode } = useColorMode();
  const isDark = mode === 'dark';
  const label = t(isDark ? 'common.lightMode' : 'common.darkMode');

  return (
    <Tooltip title={label}>
      <ButtonBase
        role="switch"
        aria-checked={isDark}
        aria-label={label}
        onClick={toggleMode}
        sx={(theme) => ({
          width: 50,
          height: 28,
          p: '3px',
          borderRadius: 999,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          bgcolor: isDark ? theme.palette.divider : theme.palette.surface.skeleton,
          transition: theme.transitions.create('background-color', { duration: 180 }),
        })}
      >
        <Box
          sx={(theme) => ({
            width: 22,
            height: 22,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: isDark ? theme.palette.background.paper : '#FFFFFF',
            color: theme.palette.warning.main,
            boxShadow: '0 1px 2px rgba(0, 0, 0, 0.14)',
            transform: isDark ? 'translateX(22px)' : 'translateX(0)',
            transition: theme.transitions.create(['transform', 'background-color'], { duration: 180 }),
          })}
        >
          {isDark ? (
            <DarkModeRounded sx={{ fontSize: 14 }} />
          ) : (
            <LightModeRounded sx={{ fontSize: 14 }} />
          )}
        </Box>
      </ButtonBase>
    </Tooltip>
  );
}
