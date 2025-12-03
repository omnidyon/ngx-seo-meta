import {
  NgModule,
  ModuleWithProviders,
  inject,
  provideEnvironmentInitializer
} from '@angular/core';
import { SEO_META_CONFIG, SeoMetaConfig } from './seo-meta.config';
import { SeoMetaService } from './services/seo-meta.service';

@NgModule({})
export class SeoMetaModule {
  static forRoot(config: SeoMetaConfig): ModuleWithProviders<SeoMetaModule> {
    return {
      ngModule: SeoMetaModule,
      providers: [
        { provide: SEO_META_CONFIG, useValue: config },
        provideEnvironmentInitializer(() => {
          inject(SeoMetaService);
        })
      ]
    };
  }
}
