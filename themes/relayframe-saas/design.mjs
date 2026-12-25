import { makeBaseThemeJson, makeStyleVariation } from '../../packages/design-system/tokens.mjs';

const styleVariants = {
  'modern-dark': {
    title: 'Modern Dark', tokens: { surface: '#0D1424', text: '#F5F7FF', accent: '#79C8FF' },
  },
  'alternative-brand': {
    title: 'Alternative Brand', tokens: { surface: '#FBF7EF', text: '#262335', accent: '#66389A' },
  },
};

export function relayframeDesign(config) {
  const base = makeBaseThemeJson(config.tokens);
  base.settings.layout.wideSize = '72rem';
  base.settings.spacing.spacingSizes = [
    { slug: 'section', name: 'Section', size: 'clamp(2rem, 5vw, 5rem)' },
    { slug: 'cluster', name: 'Cluster', size: 'clamp(0.75rem, 2vw, 1.5rem)' },
  ];
  base.settings.spacing.defaultSpacingSizes = false;
  base.templateParts = [
    { name: 'header', title: 'Header', area: 'header' },
    { name: 'footer', title: 'Footer', area: 'footer' },
  ];
  base.customTemplates = [{ name: 'landing', title: 'Landing', postTypes: ['page'] }];
  const variants = Object.fromEntries(config.variations.map(id => {
    const variant = makeStyleVariation(config.tokens, styleVariants[id]);
    return [`styles/${id}.json`, {
      version: variant.version,
      title: variant.title,
      settings: { color: variant.settings.color },
    }];
  }));
  return { 'theme.json': base, ...variants };
}
