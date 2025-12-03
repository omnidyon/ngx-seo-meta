import { Inject, Injectable, Optional } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import {
  SEO_META_CONFIG,
  SeoMetaConfig,
  SeoMetaDefinition,
} from './seo-meta.config';

@Injectable({
  providedIn: 'root'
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
        .subscribe(e => {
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

  private normalize(path: string): string {
    if (!path || path === '/') return '/';
    const base = path.split(/[?#]/)[0];
    return base.endsWith('/') && base !== '/' ? base.slice(0, -1) : base;
  }

  private apply(entry: SeoMetaDefinition): void {
    this.title.setTitle(entry.title);

    this.meta.updateTag(
      { name: 'description', content: entry.description },
      "name='description'"
    );

    if (entry.ogTitle) {
      this.meta.updateTag(
        { property: 'og:title', content: entry.ogTitle },
        "property='og:title'"
      );
    }

    if (entry.ogDescription) {
      this.meta.updateTag(
        { property: 'og:description', content: entry.ogDescription },
        "property='og:description'"
      );
    }

    if (entry.ogUrl) {
      this.meta.updateTag(
        { property: 'og:url', content: entry.ogUrl },
        "property='og:url'"
      );
    }

    this.meta.updateTag(
      { property: 'og:type', content: 'website' },
      "property='og:type'"
    );
  }
}
