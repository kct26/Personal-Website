import type { MetadataRoute } from 'next';

const SITE_URL = 'https://kyle-thoughts.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, lastModified: new Date() }];
}
