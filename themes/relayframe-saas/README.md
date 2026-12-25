# Relayframe SaaS internal prototype

Relayframe SaaS uses the product slug, text domain and archive root `relayframe-saas`, PHP namespace `WpThemeFactory\RelayframeSaas`, and independent version `0.1.0`. The product descriptor is a reviewed build input. The WordPress installation uses the generated theme ZIP and native editing tools.

## Build and verify

From the repository root, run `make setup`. Create a fresh build directory outside the source tree, then run:

```bash
node tools/validator/validate-relayframe.mjs themes/relayframe-saas/product.json
node tools/builder/build-starter.mjs --relayframe themes/relayframe-saas/product.json /path/to/new/relayframe-tree
python3 -B tools/packager/pack-starter.py --relayframe /path/to/new/relayframe-tree /path/to/new/relayframe-saas.zip
sha256sum /path/to/new/relayframe-saas.zip
```

Run `make verify` for the starter reference and `make verify-relayframe` for the product. The Relayframe verifier compares two builds, checks PHP and CSS, installs the exact ZIP into isolated stock WordPress, and verifies a same-slug replacement against a generated 0.0.9 test baseline. The test baseline is an internal fixture, with a deliberately different default dashboard headline. The verifier also switches to the reviewed starter ZIP and back to exercise identity and content isolation. The isolated runtime fixtures use synthetic credentials and no test-only runtime plugins.

## Assemble the site

1. Install and activate the ZIP in Appearance. If no static front page is selected, the homepage uses the native posts view.
2. Create a Page, select the **Landing** template, and insert **Enterprise SaaS homepage**, **AI startup homepage**, or **Technology agency homepage** from Patterns. These recipes insert editable core blocks. Publish the page and use Settings → Reading to set it as the static front page. Set a separate Posts page for the blog.
3. Build conventional Pages with **Product benefits** and **Integration examples** for Features, **Pricing plans** for Pricing, **Introduction** and **Project teasers** for About, **Conversion call to action** plus your contact details for Contact, and **Frequently asked questions** for FAQ. Ordinary Page templates supply an H1, so standalone sections begin at H2. The Landing template leaves the H1 to its page content.
4. Set a menu in Site Editor. When you have a destination, add a native Button to the header, a standalone hero or the standalone conversion section. The homepage and pricing examples use the site’s Contact page. Change those links if your contact page uses a different slug. Replace illustrative plans, service areas and native product mockups with your own facts and destinations.
5. Select Modern Dark or Alternative Brand under Styles, or keep Professional Light. Edit and save Global Styles and the native header/footer as needed. The generated palette IDs are `surface`, `text`, and `accent`; typography uses `system`, and spacing uses `section` and `cluster`.

Standalone hero options are **Enterprise dashboard hero**, **AI workflow hero**, and **Technology studio hero**. The Intro pattern reuses the existing shared source with product bindings. The hidden **Page not found** fragment is referenced by the native 404 template.

## Assets and upgrades

The prototype ships original text and dashboard diagrams composed from native blocks. The stylesheet contains original presentation rules and uses WordPress preset variables. The theme uses system fonts and ships no images, font binaries, icon libraries or third-party product screenshots. The only reused runtime code and markup come from the source repository’s Theme Core, Design System projection and native library inputs. This inventory supports internal prototype review; code licensing, attribution requirements for future assets, final branding and external distribution require their own decisions.

Keep a backup and replace the ZIP using the same slug on upgrades. WordPress stores user content, Global Styles, navigation posts and saved templates and parts independently of the package. The prototype uses static pricing and native FAQ disclosures. It leaves commerce, lead storage, directory behavior, custom blocks and companion plugins outside its scope. [Product requirements](../../docs/product/first-saas-theme-prd.md) · [Accepted build contract](../../docs/adr/0016-commercial-product-contract.md)
