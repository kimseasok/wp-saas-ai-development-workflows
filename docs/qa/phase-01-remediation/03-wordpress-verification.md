# WordPress verification

Live integration verified the exact packaged starter, eight native templates, header and footer, four registered content patterns, Global Styles, native assets, administrator and fixture counts. Both `theme.json` files passed AJV validation against the WordPress 7.2 release schema fetched from `schemas.wp.org`. Its SHA-256 was `c0627ed0048aca1fa9dcc802212acbf5103474d80ec825cf0336d76f8b473358`.

Playwright opened a visible editable template, saved a Global Styles background via WordPress' authenticated REST API, reloaded the editor and observed the same provided color on the frontend. It inserted and edited the native hero with the block editor's real store and asserted the edited text in the visible canvas. Desktop and mobile homepage captures and native keyboard skip-link focus are retained alongside test results. [Automated results](05-automated-test-results.md)
