import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer
} from '@angular/core';
import { SEO_META_CONFIG, SeoMetaConfig } from './seo-meta.config';
import { SeoMetaService } from './seo-meta.service';

export function provideSeoMeta(config: SeoMetaConfig): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SEO_META_CONFIG, useValue: config },

    // Ensures SeoMetaService is instantiated so it can hook into the router
    provideEnvironmentInitializer(() => {
      inject(SeoMetaService);
    })
  ]);
}
