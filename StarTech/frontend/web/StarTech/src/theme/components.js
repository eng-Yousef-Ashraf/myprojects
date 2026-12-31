// Global look of MUI components (Figma "MUI Component Overrides" page).
// Style things here once instead of repeating sx on every page.
export const components = {
  MuiCssBaseline: {
    styleOverrides: (theme) => ({
      body: { backgroundColor: theme.palette.background.default },
    }),
  },

  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: {
        borderRadius: 8,
        paddingInline: 20,
        variants: [
          { props: { size: 'small' }, style: { minHeight: 36 } },
          { props: { size: 'medium' }, style: { minHeight: 44 } },
          { props: { size: 'large' }, style: { minHeight: 52 } },
        ],
      },
    },
  },

  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 8,
        backgroundColor: theme.palette.background.paper,
        '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.ink.main, borderWidth: 2 },
        '&.Mui-error .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.error.main, borderWidth: 2 },
        '&.Mui-disabled': { backgroundColor: theme.palette.surface.disabled },
        // 46px tall fields. Skips small and multiline inputs.
        '&:not(.MuiInputBase-sizeSmall) input': { height: 23, paddingBlock: 11.5 },
      }),
    },
  },

  // Keeps the label centred in the 46px field.
  MuiInputLabel: {
    styleOverrides: {
      root: {
        '&.MuiInputLabel-outlined:not(.MuiInputLabel-shrink):not(.MuiInputLabel-sizeSmall)': {
          transform: 'translate(14px, 11px) scale(1)',
        },
      },
    },
  },

  MuiPaper: {
    defaultProps: { elevation: 0 },
    styleOverrides: { root: { backgroundImage: 'none' } },
  },

  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({ borderRadius: 12, border: `1px solid ${theme.palette.divider}` }),
    },
  },

  MuiChip: {
    styleOverrides: {
      root: { borderRadius: 100, height: 24, fontSize: '0.75rem', fontWeight: 600 },
    },
  },

  MuiTabs: {
    styleOverrides: {
      indicator: ({ theme }) => ({ height: 2, backgroundColor: theme.palette.ink.main }),
    },
  },
  MuiTab: {
    styleOverrides: {
      root: ({ theme }) => ({ textTransform: 'none', '&.Mui-selected': { color: theme.palette.text.primary } }),
    },
  },

  MuiDialog: {
    styleOverrides: {
      paper: ({ theme }) => ({ borderRadius: 14, padding: 4, boxShadow: theme.shadows[3] }),
    },
  },

  MuiAppBar: {
    defaultProps: { elevation: 0, color: 'default' },
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }),
    },
  },

  // The dark side menu used by both admin and seller.
  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme }) => ({
        backgroundColor: theme.palette.navy.main,
        color: theme.palette.navy.text,
        '& .MuiListItemIcon-root': { color: 'inherit', minWidth: 32 },
        '& .MuiListItemButton-root': { borderRadius: 8, marginBlock: 3, marginInline: 12, paddingBlock: 9, paddingInline: 12 },
        '& .MuiListItemButton-root.Mui-selected, & .MuiListItemButton-root.Mui-selected:hover': {
          backgroundColor: theme.palette.navy.light,
          color: theme.palette.navy.contrastText,
        },
        '& .MuiListItemButton-root.Mui-selected .MuiListItemIcon-root': {
          color: theme.palette.volt.main,
        },
      }),
    },
  },

  MuiTableHead: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.surface.tableHead,
        '& .MuiTableCell-root': {
          ...theme.typography.caption,
          fontWeight: 600,
          color: theme.palette.text.secondary,
          textTransform: 'uppercase',
          letterSpacing: theme.direction === 'rtl' ? 0 : '0.05em',
        },
      }),
    },
  },
  MuiTableCell: {
    styleOverrides: { root: ({ theme }) => ({ borderBottomColor: theme.palette.divider }) },
  },

  MuiAlert: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: 8,
        color: theme.palette.text.primary,
        variants: [
          { props: { severity: 'success' }, style: { backgroundColor: theme.palette.soft.success } },
          { props: { severity: 'warning' }, style: { backgroundColor: theme.palette.soft.warning } },
          { props: { severity: 'error' }, style: { backgroundColor: theme.palette.soft.error } },
          { props: { severity: 'info' }, style: { backgroundColor: theme.palette.soft.primary } },
        ],
      }),
    },
  },

  MuiSwitch: {
    styleOverrides: {
      root: { width: 44, height: 26, padding: 0 },
      switchBase: ({ theme }) => ({
        padding: 3,
        '&.Mui-checked': { transform: 'translateX(18px)', color: theme.palette.ink.contrastText },
        '&.Mui-checked + .MuiSwitch-track': { backgroundColor: theme.palette.ink.main, opacity: 1 },
      }),
      thumb: { width: 20, height: 20, boxShadow: 'none' },
      track: ({ theme }) => ({ borderRadius: 13, opacity: 1, backgroundColor: theme.palette.text.disabled }),
    },
  },

  MuiSkeleton: {
    defaultProps: { variant: 'rounded' },
    styleOverrides: {
      root: ({ theme }) => ({ backgroundColor: theme.palette.surface.skeleton }),
      rounded: { borderRadius: 8 },
    },
  },
};
