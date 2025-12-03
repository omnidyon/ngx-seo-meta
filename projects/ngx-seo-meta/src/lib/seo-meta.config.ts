import { InjectionToken } from '@angular/core';

export interface SeoMetaDefinition {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;
}

export type SeoMetaConfig = Record<string, SeoMetaDefinition>;

export const SEO_META_CONFIG = new InjectionToken<SeoMetaConfig>('SEO_META_CONFIG');
