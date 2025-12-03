![npm version](https://img.shields.io/npm/v/@omnidyon/ngx-seo-meta)
![npm downloads](https://img.shields.io/npm/dm/@omnidyon/ngx-seo-meta)
![license](https://img.shields.io/github/license/omnidyon/ngx-seo-meta)
![build](https://img.shields.io/github/actions/workflow/status/omnidyon/ngx-seo-meta/release.yml)
![types](https://img.shields.io/npm/types/@omnidyon/ngx-seo-meta)
![angular compatibility](https://img.shields.io/badge/angular-standalone%20%7C%20modules-green)


# NgxSeoMeta

Lightweight SEO meta-tag management for Angular.
Supports both standalone apps and traditional NgModule setups.
Automatically updates title, meta name="description", and OpenGraph tags on every route change.

Perfect for SPAs that rely on client-side routing but still need clean, predictable SEO metadata.

## Features

- ✔ Works with Angular standalone (bootstrapApplication)

- ✔ Automatic router integration

- ✔ Config-driven (path → meta definition)

- ✔ Updates title, description, and OpenGraph tags

- ✔ Zero component boilerplate

- ✔ Supports both SPA routing and lazy-loaded routes

- ✔ Optional NgModule API for legacy Angular apps

## Installation

```bash
npm install @omnidyon/ngx-seo-meta
```

## Basic Usage (Standalone Angular)

**1. Define your SEO config**

```ts
// seo-config.ts
import type { SeoMetaConfig } from '@omnidyon/ngx-seo-meta';

export const SEO_CONFIG: SeoMetaConfig = {
  '/': {
    title: 'Home – My App',
    description: 'Welcome to my Angular application.',
    ogTitle: 'Home – My App',
    ogDescription: 'Welcome to my Angular application.',
    ogUrl: 'https://example.com/',
  },
  '/about': {
    title: 'About Us',
    description: 'Learn more about our company.',
    ogUrl: 'https://example.com/about',
  },
};
```

**2. Register the provider in main.ts**

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

import { provideSeoMeta } from '@omnidyon/seo-meta';
import { SEO_CONFIG } from './seo-config';

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideSeoMeta(SEO_CONFIG)],
});
```

> That's it. No ngOnInit, no manual subscriptions.
> The library hooks into the router and manages everything automatically.

### How It Works

provideSeoMeta() does the following:

1. Registers your SEO config (path → meta object)

2. Instantiates the SeoMetaService at app startup

3. Listens to NavigationEnd events

4. Normalizes the current URL

5. Applies the configured meta tags

All tags are written using Angular's Title and Meta services.

## Meta Config Format

```ts
export interface SeoMetaDefinition {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
}
```

And you map these to actual routes:

```ts
export type SeoMetaConfig = Record<string, SeoMetaDefinition>;
```

Example:

```ts
{
  '/contact': {
    title: 'Contact Us',
    description: 'Get in touch with our team.',
    ogUrl: 'https://example.com/contact'
  }
}
```

## Usage with Traditional Angular Modules

```ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { SeoMetaModule } from '@omnidyon/seo-meta';
import { SEO_CONFIG } from './seo-config';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, SeoMetaModule.forRoot(SEO_CONFIG)],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

The library still auto-subscribes to the router.

### Route Normalization

The library automatically:

- Removes query params (?foo=bar)

- Removes hash fragments (#section)

- Trims trailing slashes (/about/ → /about)

This ensures paths match your config cleanly.

### Advanced Usage

Manually update metadata

If you need to override meta tags dynamically (e.g., for a detail page):

```ts
constructor(private seo: SeoMetaService) {}

this.seo.updateForPath('/dynamic-path');
```

**Fallback route metadata**

If a route isn’t in your config, nothing is changed.
You can optionally implement ~route-based keys~ or pattern-based matching in your own app.

## Roadmap

- Support for route data: { seoKey: 'about' }

- JSON-LD structured data helpers

- Twitter Card enhancements

- Pre-render/SSR-aware extensions

## License

MIT License © Omnidyon