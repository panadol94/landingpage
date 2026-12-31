import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin', '/wa$'] },
    sitemap: 'https://masuk10.com/sitemap.xml',
  }
}
