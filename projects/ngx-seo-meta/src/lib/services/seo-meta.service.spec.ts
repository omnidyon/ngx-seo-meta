import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SeoMetaService } from './seo-meta.service';
import { Router, NavigationEnd } from '@angular/router';
import { Subject } from 'rxjs';

describe('SeoMetaService (Vitest)', () => {
  let service: SeoMetaService;

  let title: { setTitle: ReturnType<typeof vi.fn> };
  let meta: { updateTag: ReturnType<typeof vi.fn> };

  let routerEvents$: Subject<NavigationEnd>;
  let routerMock: Partial<Router>;

  const config = {
    '/': {
      title: 'Home title',
      description: 'Home description',
      ogTitle: 'Home OG',
      ogDescription: 'Home OG desc',
      ogUrl: 'https://example.com/'
    },
    '/full-social': {
      title: 'Full SEO title',
      description: 'Full SEO description',
      ogTitle: 'OG title override',
      ogDescription: 'OG description override',
      ogUrl: 'https://example.com/full',
      ogImage: 'https://example.com/image.png',
      ogType: 'article',
      ogSiteName: 'Example Site',
      twitterTitle: 'Twitter title override',
      twitterDescription: 'Twitter description override',
      twitterImage: 'https://example.com/twitter-image.png',
      twitterCard: 'summary_large_image',
      twitterSite: '@example',
      twitterCreator: '@author'
    },
    '/fallbacks': {
      title: 'Base title',
      description: 'Base description',
      // no ogTitle, ogDescription, twitterTitle, twitterDescription, twitterImage
      ogUrl: 'https://example.com/fallback',
      ogImage: 'https://example.com/fallback-image.png'
    }
  };

  beforeEach(() => {
    title = { setTitle: vi.fn() };
    meta = { updateTag: vi.fn() };

    routerEvents$ = new Subject<NavigationEnd>();
    routerMock = {
      events: routerEvents$.asObservable()
    };

    service = new SeoMetaService(
      title as any,
      meta as any,
      routerMock as any,
      config as any
    );
  });

  it('creates service', () => {
    expect(service).toBeTruthy();
  });

  it('updates title + meta based on path', () => {
    service.updateForPath('/');

    expect(title.setTitle).toHaveBeenCalledWith('Home title');
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'description', content: 'Home description' },
      "name='description'"
    );
  });

  it('reacts to NavigationEnd', () => {
    const event = new NavigationEnd(1, '/', '/');
    routerEvents$.next(event);

    expect(title.setTitle).toHaveBeenCalledWith('Home title');
  });

  it('ignores unknown paths', () => {
    title.setTitle.mockReset();
    meta.updateTag.mockReset();

    service.updateForPath('/nope');

    expect(title.setTitle).not.toHaveBeenCalled();
    expect(meta.updateTag).not.toHaveBeenCalled();
  });

  it('applies full OG + Twitter meta when configured', () => {
    service.updateForPath('/full-social');

    // Title / description
    expect(title.setTitle).toHaveBeenCalledWith('Full SEO title');
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'description', content: 'Full SEO description' },
      "name='description'"
    );

    // OG tags
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:title', content: 'OG title override' },
      "property='og:title'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:description', content: 'OG description override' },
      "property='og:description'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:url', content: 'https://example.com/full' },
      "property='og:url'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:image', content: 'https://example.com/image.png' },
      "property='og:image'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:type', content: 'article' },
      "property='og:type'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:site_name', content: 'Example Site' },
      "property='og:site_name'"
    );

    // Twitter tags
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'twitter:card', content: 'summary_large_image' },
      "name='twitter:card'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'twitter:site', content: '@example' },
      "name='twitter:site'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'twitter:creator', content: '@author' },
      "name='twitter:creator'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'twitter:title', content: 'Twitter title override' },
      "name='twitter:title'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      {
        name: 'twitter:description',
        content: 'Twitter description override'
      },
      "name='twitter:description'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      {
        name: 'twitter:image',
        content: 'https://example.com/twitter-image.png'
      },
      "name='twitter:image'"
    );
  });

  it('falls back to base and OG values for OG + Twitter when not explicitly provided', () => {
    service.updateForPath('/fallbacks');

    // Title / description
    expect(title.setTitle).toHaveBeenCalledWith('Base title');
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'description', content: 'Base description' },
      "name='description'"
    );

    // OG fallbacks
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:title', content: 'Base title' },
      "property='og:title'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:description', content: 'Base description' },
      "property='og:description'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:url', content: 'https://example.com/fallback' },
      "property='og:url'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      {
        property: 'og:image',
        content: 'https://example.com/fallback-image.png'
      },
      "property='og:image'"
    );
    expect(meta.updateTag).toHaveBeenCalledWith(
      { property: 'og:type', content: 'website' },
      "property='og:type'"
    );

    // Twitter fallbacks:
    // twitterTitle → title
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'twitter:title', content: 'Base title' },
      "name='twitter:title'"
    );
    // twitterDescription → description
    expect(meta.updateTag).toHaveBeenCalledWith(
      { name: 'twitter:description', content: 'Base description' },
      "name='twitter:description'"
    );
    // twitterImage → ogImage
    expect(meta.updateTag).toHaveBeenCalledWith(
      {
        name: 'twitter:image',
        content: 'https://example.com/fallback-image.png'
      },
      "name='twitter:image'"
    );
  });
});
