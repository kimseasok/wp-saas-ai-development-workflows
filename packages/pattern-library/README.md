# Pattern Library

The build-time catalog owns reusable native block markup and its core block and preset requirements. Intro is selected by the existing v1 intro option. Section-copy supplies the existing hero and call-to-action structures. The starter supplies their registered suffixes, titles, and plain text. Feature grid and the hidden 404 pattern stay with the starter.

Add a component by selecting a stable kebab-case ID, adding a regular source file inside this package, and declaring its category and exact native block and preset dependencies in catalog.mjs. Bind it in product composition with the intended slug and permitted copy fields. Use native preset attributes when a pattern needs an explicit color or font. The starter's current patterns inherit the global design. Test the resulting markup in both palettes and verify discovery and editing in stock WordPress. [Accepted contract](../../docs/adr/0015-pattern-template-library-contract.md)
