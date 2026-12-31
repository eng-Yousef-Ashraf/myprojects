import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import { useTranslation } from 'react-i18next';

const OPTIONS = [
  ['en', 'EN', '"DM Sans", sans-serif'],
  ['ar', 'عربي', '"Cairo", sans-serif'],
];

export default function LanguageSwitch() {
  const { i18n } = useTranslation();
  const current = i18n.resolvedLanguage === 'ar' ? 'ar' : 'en';

  return (
    <Box
      role="group"
      aria-label="Language"
      sx={(theme) => ({
        display: 'inline-flex',
        alignItems: 'center',
        p: '3px',
        height: 30,
        borderRadius: 999,
        bgcolor: theme.palette.mode === 'dark' ? theme.palette.divider : theme.palette.surface.skeleton,
      })}
    >
      {OPTIONS.map(([code, label, fontFamily]) => {
        const active = current === code;
        return (
          <ButtonBase
            key={code}
            lang={code}
            aria-pressed={active}
            onClick={() => i18n.changeLanguage(code)}
            sx={(theme) => ({
              height: 24,
              px: 2.5,
              borderRadius: 999,
              fontFamily,
              fontSize: '0.75rem',
              fontWeight: active ? 700 : 500,
              lineHeight: 1,
              color: active
                ? theme.palette.mode === 'dark' ? theme.palette.ink.contrastText : theme.palette.text.primary
                : theme.palette.text.secondary,
              bgcolor: active
                ? theme.palette.mode === 'dark' ? theme.palette.ink.main : '#FFFFFF'
                : 'transparent',
              boxShadow: active && theme.palette.mode !== 'dark' ? '0 1px 2px rgba(0, 0, 0, 0.08)' : 'none',
              transition: theme.transitions.create(['background-color', 'color'], { duration: 150 }),
            })}
          >
            {label}
          </ButtonBase>
        );
      })}
    </Box>
  );
}
