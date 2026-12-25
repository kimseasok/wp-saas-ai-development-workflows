export const templateCatalog = {
  root: new URL('.', import.meta.url),
  entries: [
    {
      kind: 'template', id: 'fallback', source: 'index.html', parts: ['header', 'footer'],
      blocks: ['template-part', 'group', 'query', 'post-template', 'post-title', 'post-content',
        'query-pagination', 'query-pagination-previous', 'query-pagination-next'],
    },
    { kind: 'part', id: 'site-header', source: 'header.html', blocks: ['group', 'site-title'] },
  ],
};
