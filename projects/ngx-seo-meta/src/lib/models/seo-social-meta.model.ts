export type TwitterCardType =
  | 'summary'
  | 'summary_large_image'
  | 'app'
  | 'player';

export interface SeoSocialMeta {
  // Common bits
  title?: string;
  description?: string;
  image?: string;
  type?: string;       // og:type
  siteName?: string;   // og:site_name

  // Twitter-specific
  twitterCard?: TwitterCardType;
  twitterSite?: string;    // @handle or full
  twitterCreator?: string; // @handle
}