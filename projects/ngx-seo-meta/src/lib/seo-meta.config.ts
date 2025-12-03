import { InjectionToken } from '@angular/core';
import { TwitterCardType } from './models/seo-social-meta.model';

export interface SeoMetaDefinition {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogUrl?: string;

  // new OG fields
  ogImage?: string;
  ogType?: string;      // override 'website' if needed
  ogSiteName?: string;

  // Twitter fields
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  twitterCard?: TwitterCardType;
  twitterSite?: string;    // @handle or full
  twitterCreator?: string; // @handle
}

export type SeoMetaConfig = Record<string, SeoMetaDefinition>;

export const SEO_META_CONFIG = new InjectionToken<SeoMetaConfig>('SEO_META_CONFIG');
