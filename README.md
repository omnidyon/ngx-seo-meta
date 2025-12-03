![npm version](https://img.shields.io/npm/v/@omnidyon/ngx-seo-meta)
![npm downloads](https://img.shields.io/npm/dm/@omnidyon/ngx-seo-meta)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
![build](https://img.shields.io/github/actions/workflow/status/omnidyon/ngx-seo-meta/release.yml)
![types](https://img.shields.io/npm/types/@omnidyon/ngx-seo-meta)
![angular compatibility](https://img.shields.io/badge/angular-standalone%20%7C%20modules-green)

<p align="center">
  <img src="./imgs/ngx-seo-meta.svg" alt="ngx-seo-meta" width="400px" height="400px"/>
</p>

**@omnidyon/ngx-seo-meta** is a lightweight SEO meta‐tag manager for Angular applications.
It supports both standalone Angular and traditional NgModule setups, and automatically updates 
`<title>`,`<meta name="description">`, and OpenGraph tags whenever navigation occurs.

Designed for SPAs that rely on client-side routing, this library simplifies SEO metadata without requiring 
boilerplate in every component or manual subscriptions in AppComponent.

Features:
- Fully compatible with Angular standalone APIs (bootstrapApplication)
- No AppComponent wiring required
- Automatic router integration
- Config-driven (path → meta definition)
- Updates title, description, and OpenGraph metadata
- Works with lazy-loaded routes
- Tree-shakable, zero external dependencies

Ideal for:
- Client-side rendered Angular apps
- Landing pages, marketing sites, and dashboards
- Projects needing clean SEO without SSR or Angular Universal

# Documentation

### Full library documentation

If you need help on using NgxSeoMeta please refer to the provided [documentation].

## Contributing

### Contributing Guidelines

Read through our [contributing guidelines][contributing] to learn about our submission process, coding rules, and more.

### Code of Conduct

Please read and follow our [Code of Conduct][codeofconduct].


[contributing]: CONTRIBUTING.md
[codeofconduct]: CODE_OF_CONDUCT.md
[documentation]: ./projects/ngx-seo-meta/README.md

