// Font sizes and line heights match the Figma "MUI Typography" page.
const rem = (px) => `${px / 16}rem`;

export function getTypography(direction) {
  const isRtl = direction === 'rtl';
  // Latin fonts have no Arabic letters, so Arabic uses Cairo.
  const body = isRtl ? '"Cairo", "DM Sans", sans-serif' : '"DM Sans", "Cairo", sans-serif';
  const heading = isRtl ? body : '"Bricolage Grotesque", "Cairo", sans-serif';

  const style = (size, line, weight, spacing = 0, family = body) => ({
    fontFamily: family,
    fontSize: rem(size),
    lineHeight: line / size,
    fontWeight: weight,
    // Letter spacing breaks joined Arabic letters.
    letterSpacing: isRtl ? 0 : `${spacing}em`,
  });

  return {
    fontFamily: body,
    h1: style(48, 56, 700, -0.03, heading),
    h2: style(36, 44, 700, -0.02, heading),
    h3: style(28, 36, 700, -0.02, heading),
    h4: style(20, 28, 700, -0.01, heading),
    h5: style(18, 26, 600),
    h6: style(16, 24, 600),
    subtitle1: style(16, 24, 500),
    subtitle2: style(14, 20, 600),
    body1: style(16, 24, 400),
    body2: style(14, 20, 400),
    button: { ...style(15, 20, 600), textTransform: 'none' },
    caption: style(12, 16, 500),
    overline: { ...style(11, 16, 700, 0.1), textTransform: 'uppercase' },
  };
}
