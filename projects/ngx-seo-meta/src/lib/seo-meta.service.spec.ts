import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SeoMetaService } from './seo-meta.service';
import { SEO_META_CONFIG } from './seo-meta.config';
import { Router, NavigationEnd } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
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
    }
  };

  beforeEach(() => {
    title = { setTitle: vi.fn() };
    meta = { updateTag: vi.fn() };

    routerEvents$ = new Subject();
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
    expect(meta.updateTag).toHaveBeenCalled();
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
});
