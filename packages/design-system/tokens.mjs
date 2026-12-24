export const defaults = Object.freeze({
  surface: '#ffffff',
  text: '#202631',
  accent: '#17487d',
});

function luminance(color) {
  const [red, green, blue] = color.slice(1).match(/../g).map(pair => {
    const channel = Number.parseInt(pair, 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function resolveTokens(overrides) {
  const tokens = { ...defaults, ...overrides };
  for (const key of ['text', 'accent']) {
    const levels = [luminance(tokens[key]), luminance(tokens.surface)];
    const ratio = (Math.max(...levels) + 0.05) / (Math.min(...levels) + 0.05);
    if (ratio < 4.5) {
      throw new Error(`/tokens/${key} must have at least 4.5:1 contrast against /tokens/surface`);
    }
  }
  return tokens;
}

export function makeThemeJson(tokens) {
  const preset = slug => `var:preset|color|${slug}`;
  return {
    version: 3,
    settings: {
      appearanceTools: true,
      color: {
        defaultPalette: false,
        palette: [
          { slug: 'surface', name: 'Surface', color: tokens.surface },
          { slug: 'text', name: 'Text', color: tokens.text },
          { slug: 'accent', name: 'Accent', color: tokens.accent },
        ],
      },
      layout: { contentSize: '42rem', wideSize: '66rem' },
      spacing: { units: ['rem', '%', 'px'] },
    },
    styles: {
      color: { background: preset('surface'), text: preset('text') },
      spacing: { padding: { left: '1.25rem', right: '1.25rem' } },
      elements: { link: { color: { text: preset('accent') }, typography: { textDecoration: 'underline' } } },
    },
  };
}
