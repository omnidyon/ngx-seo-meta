import {
    EnvironmentInjector,
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { SEO_META_CONFIG, SeoMetaConfig } from '../seo-meta.config';
import { Router, NavigationEnd, ActivatedRouteSnapshot } from '@angular/router';
import { filter } from 'rxjs';
import { RouteSeoMeta, RouteSeoMetaConfig } from '../models/route-seo-meta.model';
import { SeoMetaService } from '../../public-api';

export function provideSeoMeta(config: SeoMetaConfig): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SEO_META_CONFIG, useValue: config },

    provideEnvironmentInitializer(() => {
      inject(SeoMetaService);
    }),
  ]);
}

export function provideSeoMetaRouting() {
  return [
    provideEnvironmentInitializer(() => {
      const injector = inject(EnvironmentInjector);
      const router = injector.get(Router);
      const seo = injector.get(SeoMetaService);

      router.events
        .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
        .subscribe(() => {
          const root = router.routerState.snapshot.root;
          const data = extractRouteSeoMeta(root);
          if (data) {
            seo.applyRouteMeta(data);
          }
        });
    }),
  ];
}

function extractRouteSeoMeta(
  root: ActivatedRouteSnapshot
): RouteSeoMeta | null {
  let current: ActivatedRouteSnapshot | null = root;

  while (current.firstChild) {
    current = current.firstChild;
  }

  const raw = current.data['seo'] as RouteSeoMetaConfig | undefined;
  if (!raw) return null;

  return typeof raw === 'function' ? raw(current) : raw;
}