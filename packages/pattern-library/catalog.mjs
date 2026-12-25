export const patternCatalog = {
  root: new URL('.', import.meta.url),
  entries: [
    { kind: 'pattern', id: 'intro', source: 'intro.php', title: 'Introduction', category: 'text', blocks: ['group', 'heading', 'paragraph'] },
    { kind: 'pattern', id: 'section-copy', source: 'section-copy.html', copy: true, category: 'text', blocks: ['group', 'heading', 'paragraph'] },
  ],
};
