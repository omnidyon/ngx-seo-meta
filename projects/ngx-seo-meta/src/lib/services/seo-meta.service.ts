import { Inject, Injectable, Optional } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SeoMetaConfig, SEO_META_CONFIG, SeoMetaDefinition } from '../seo-meta.config';

@Injectable({
  providedIn: 'root',
})
export class SeoMetaService {
  private config: SeoMetaConfig = {};

  constructor(
    private title: Title,
    private meta: Meta,
    @Optional() private router: Router,
    @Optional() @Inject(SEO_META_CONFIG) cfg?: SeoMetaConfig
  ) {
    if (cfg) this.config = cfg;

    if (this.router) {
      this.router.events
        .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
        .subscribe((e) => {
          this.updateForPath(e.urlAfterRedirects);
        });
    }
  }

  updateForPath(path: string): void {
    if (!this.config) return;

    const clean = this.normalize(path);
    const entry = this.config[clean];
    if (!entry) return;

    this.apply(entry);
  }

  applyRouteMeta(entry: SeoMetaDefinition): void {
    this.apply(entry);
  }

  private normalize(path: string): string {
    if (!path || path === '/') return '/';
    const base = path.split(/[?#]/)[0];
    return base.endsWith('/') && base !== '/' ? base.slice(0, -1) : base;
  }

  private apply(entry: SeoMetaDefinition): void {
    // Document title
    this.title.setTitle(entry.title);

    // Description
    this.meta.updateTag({ name: 'description', content: entry.description }, "name='description'");

    // Open Graph: title / description fallback logic
    const ogTitle = entry.ogTitle ?? entry.title;
    const ogDescription = entry.ogDescription ?? entry.description;
    const ogType = entry.ogType ?? 'website';
    const twitterTitle = entry.twitterTitle ?? entry.ogTitle ?? entry.title;
    const twitterDescription = entry.twitterDescription ?? entry.ogDescription ?? entry.description;
    const twitterImage = entry.twitterImage ?? entry.ogImage ?? undefined;

    if (ogTitle) {
      this.meta.updateTag({ property: 'og:title', content: ogTitle }, "property='og:title'");
    }

    if (ogDescription) {
      this.meta.updateTag(
        { property: 'og:description', content: ogDescription },
        "property='og:description'"
      );
    }

    if (entry.ogUrl) {
      this.meta.updateTag({ property: 'og:url', content: entry.ogUrl }, "property='og:url'");
    }

    if (entry.ogImage) {
      this.meta.updateTag({ property: 'og:image', content: entry.ogImage }, "property='og:image'");
    }

    this.meta.updateTag({ property: 'og:type', content: ogType }, "property='og:type'");

    if (entry.ogSiteName) {
      this.meta.updateTag(
        { property: 'og:site_name', content: entry.ogSiteName },
        "property='og:site_name'"
      );
    }

    // Twitter: fallback from OG / main title / description / image

    if (entry.twitterCard) {
      this.meta.updateTag(
        { name: 'twitter:card', content: entry.twitterCard },
        "name='twitter:card'"
      );
    }

    if (entry.twitterSite) {
      this.meta.updateTag(
        { name: 'twitter:site', content: entry.twitterSite },
        "name='twitter:site'"
      );
    }

    if (entry.twitterCreator) {
      this.meta.updateTag(
        { name: 'twitter:creator', content: entry.twitterCreator },
        "name='twitter:creator'"
      );
    }

    if (twitterTitle) {
      this.meta.updateTag({ name: 'twitter:title', content: twitterTitle }, "name='twitter:title'");
    }

    if (twitterDescription) {
      this.meta.updateTag(
        { name: 'twitter:description', content: twitterDescription },
        "name='twitter:description'"
      );
    }

    if (twitterImage) {
      this.meta.updateTag({ name: 'twitter:image', content: twitterImage }, "name='twitter:image'");
    }
  }
}
