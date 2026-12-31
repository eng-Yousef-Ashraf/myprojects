// Every colour in the app comes from here. Values match the Figma "MUI Theme Mapping" page.
// Change a colour here and both admin and seller update.

const WHITE = '#FFFFFF';
const INK = '#0D0F14';

const light = {
  primary: { main: '#2B44FF', light: '#6B7CFF', dark: '#1B2FD0', contrastText: WHITE },
  secondary: { main: '#7C3AED', light: '#A78BFA', dark: '#5B21B6', contrastText: WHITE },
  error: { main: '#E5484D', light: '#F2777B', dark: '#C93A3F', contrastText: WHITE },
  warning: { main: '#E59A00', light: '#F5B83D', dark: '#B37D00', contrastText: INK },
  info: { main: '#0284C7', light: '#38BDF8', dark: '#0369A1', contrastText: WHITE },
  success: { main: '#0F9D58', light: '#3FBF7A', dark: '#0B7A3B', contrastText: WHITE },
  background: { default: '#F4F3EF', paper: WHITE },
  text: { primary: INK, secondary: '#5E6370', disabled: '#9AA0AC' },
  divider: '#E3E1D9',

  // Custom StarTech colours
  ink: { main: INK, light: '#2A2F3A', dark: '#000000', contrastText: WHITE },
  volt: { main: '#C8F031', light: '#D7F566', dark: '#B2D71F', contrastText: INK },
  soft: { primary: '#E8EBFF', ai: '#EFE8FD', success: '#E2F5EA', warning: '#FFF1D0', error: '#FCE8E8' },
  navy: { main: '#0D0F14', light: '#1B1F29', text: '#AAB3D6', contrastText: WHITE },
  condition: {
    new: { bg: '#E2F5EA', fg: '#0F9D58' },
    used: { bg: '#FFF1D0', fg: '#9A6700' },
    refurbished: { bg: '#E8EBFF', fg: '#2B44FF' },
  },
  surface: { tableHead: '#FAF9F6', skeleton: '#E8E6DE', image: '#ECEAE3', disabled: '#ECEAE3' },
};

const dark = {
  primary: { main: '#6B7CFF', light: '#8E9BFF', dark: '#2B44FF', contrastText: WHITE },
  secondary: { main: '#A173FF', light: '#B79CFF', dark: '#7C3AED', contrastText: WHITE },
  error: { main: '#FF6B70', light: '#FF9094', dark: '#E5484D', contrastText: WHITE },
  warning: { main: '#FBBF24', light: '#FCD34D', dark: '#E59A00', contrastText: INK },
  info: { main: '#38BDF8', light: '#7DD3FC', dark: '#0284C7', contrastText: INK },
  success: { main: '#34D399', light: '#6EE7B7', dark: '#0F9D58', contrastText: INK },
  background: { default: '#0B0D12', paper: '#14171F' },
  text: { primary: '#F4F3EF', secondary: '#9AA0B0', disabled: '#6B7180' },
  divider: '#262A35',

  ink: { main: '#F4F3EF', light: WHITE, dark: '#D9D7CF', contrastText: INK },
  volt: { main: '#C8F031', light: '#D7F566', dark: '#B2D71F', contrastText: INK },
  soft: { primary: '#1C2250', ai: '#2A1F52', success: '#0F2E22', warning: '#3A2D0E', error: '#3A1519' },
  navy: { main: '#07080C', light: '#161A24', text: '#AAB3D6', contrastText: WHITE },
  condition: {
    new: { bg: '#0F2E22', fg: '#34D399' },
    used: { bg: '#3A2D0E', fg: '#FBBF24' },
    refurbished: { bg: '#1C2250', fg: '#8E9BFF' },
  },
  surface: { tableHead: '#181B24', skeleton: '#1F232E', image: '#1B1F29', disabled: '#1F232E' },
};

export function getPalette(mode) {
  const colors = mode === 'dark' ? dark : light;
  return {
    mode,
    ...colors,
    action: {
      active: colors.text.secondary,
      disabled: colors.text.disabled,
      disabledBackground: colors.surface.disabled,
      hoverOpacity: mode === 'dark' ? 0.12 : 0.06,
      selectedOpacity: mode === 'dark' ? 0.2 : 0.1,
      focusOpacity: mode === 'dark' ? 0.4 : 0.24,
    },
  };
}
