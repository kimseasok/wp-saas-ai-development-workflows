export const defaults = Object.freeze({
  surface: '#ffffff',
  text: '#202631',
  accent: '#17487d',
});

const palette = Object.freeze({ surface: 'Surface', text: 'Text', accent: 'Accent' });

function checkFields(record, fields, path) {
  if (record === null || typeof record !== 'object' || Object.getPrototypeOf(record) !== Object.prototype) {
    throw new Error(`${path} must be an object`);
  }
  for (const key of Object.keys(record)) {
    if (!Object.hasOwn(fields, key)) throw new Error(`${path}/${key} is unknown`);
  }
}

function luminance(color) {
  const [red, green, blue] = color.slice(1).match(/../g).map(pair => {
    const channel = Number.parseInt(pair, 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function checkColors(tokens, path) {
  checkFields(tokens, palette, path);
  for (const key of Object.keys(palette)) {
    if (!Object.hasOwn(tokens, key)) throw new Error(`${path}/${key} is required`);
    if (typeof tokens[key] !== 'string' || !/^#[0-9a-f]{6}$/i.test(tokens[key])) {
      throw new Error(`${path}/${key} must be a six-digit hex color`);
    }
  }
  for (const key of ['text', 'accent']) {
    const levels = [luminance(tokens[key]), luminance(tokens.surface)];
    const ratio = (Math.max(...levels) + 0.05) / (Math.min(...levels) + 0.05);
    if (ratio < 4.5) {
      throw new Error(`${path}/${key} must have at least 4.5:1 contrast against ${path}/surface`);
    }
  }
  return tokens;
}

export function resolveTokens(overrides = {}) {
  checkFields(overrides, palette, '/tokens');
  return checkColors({ ...defaults, ...overrides }, '/tokens');
}

const colorPreset = slug => `var:preset|color|${slug}`;

export function makeThemeJson(tokens) {
  checkColors(tokens, '/tokens');
  return {
    version: 3,
    settings: {
      appearanceTools: true,
      color: {
        defaultPalette: false,
        palette: Object.entries(palette).map(([slug, name]) => ({ slug, name, color: tokens[slug] })),
      },
      layout: { contentSize: '42rem', wideSize: '66rem' },
      spacing: { units: ['rem', '%', 'px'] },
    },
    styles: {
      color: { background: colorPreset('surface'), text: colorPreset('text') },
      spacing: { padding: { left: '1.25rem', right: '1.25rem' } },
      elements: { link: { color: { text: colorPreset('accent') }, typography: { textDecoration: 'underline' } } },
    },
  };
}

export function makeBaseThemeJson(tokens) {
  const document = makeThemeJson(tokens);
  document.settings.typography = {
    fontFamilies: [{ slug: 'system', name: 'System', fontFamily: 'system-ui, sans-serif' }],
  };
  document.styles.typography = { fontFamily: 'var:preset|font-family|system', lineHeight: '1.6' };
  document.styles.elements.heading = { typography: { lineHeight: '1.2' } };
  document.styles.elements.button = {
    color: { background: colorPreset('accent'), text: colorPreset('surface') },
  };
  return document;
}

export function makeStyleVariation(base, descriptor) {
  checkFields(descriptor, { title: true, tokens: true }, '/variation');
  if (typeof descriptor.title !== 'string' || !descriptor.title.trim()) {
    throw new Error('/variation/title must be a nonempty string');
  }
  checkColors(base, '/tokens');
  checkFields(descriptor.tokens, palette, '/variation/tokens');
  const effective = checkColors({ ...base, ...descriptor.tokens }, '/variation/tokens');
  return { ...makeThemeJson(effective), title: descriptor.title };
}
