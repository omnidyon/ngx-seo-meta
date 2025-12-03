import { ActivatedRouteSnapshot } from '@angular/router';
import { SeoMetaDefinition } from '../seo-meta.config';

export type RouteSeoMeta = SeoMetaDefinition;

export type RouteSeoMetaResolver = (route: ActivatedRouteSnapshot) => RouteSeoMeta;

export type RouteSeoMetaConfig = RouteSeoMeta | RouteSeoMetaResolver;

export interface SeoMetaRoutingOptions {
  /**
   * Key inside route.data where SEO metadata is stored.
   * Defaults to "seo".
   *
   * Example:
   *   data: {
   *     seo: { title: 'Home', description: '...' }
   *   }
   */
  dataKey?: string;
}
