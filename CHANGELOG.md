# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Semantic Versioning](https://semver.org/).

---

## [0.1.0] - 2025-02-03
### Added
- Initial release of `@omnidyon/seo-meta`.
- Standalone Angular support via `provideSeoMeta()`.
- Traditional Angular NgModule support through `SeoMetaModule.forRoot()`.
- Automatic router listening using `SeoMetaService`.
- Meta tag updates for:
  - `<title>`
  - `<meta name="description">`
  - `<meta property="og:title">`
  - `<meta property="og:description">`
  - `<meta property="og:url">`
  - `<meta property="og:type">`
- URL normalization (removal of query params and trailing slashes).
- Environment initialization using `provideEnvironmentInitializer` (Angular 19+ compliant).
- Fully type-safe configuration API.

---

## Planned (Unreleased)
### Added
- Support for Angular Route `data: { seoKey: 'xyz' }`
- Twitter Card metadata support
- JSON-LD structured data utilities
- Direct `<head>` inspection + hydration checks
- Developer tooling for route auto-registration

