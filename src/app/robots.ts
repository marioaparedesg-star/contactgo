import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  // Mantener bloqueadas solo rutas administrativas, APIs y recibos con token.
  // Las páginas de flujo público reciben X-Robots-Tag: noindex y deben poder rastrearse
  // para que Google lea esa directiva en lugar de indexar solo la URL bloqueada.
  const privatePaths = ['/admin', '/M1Alexander', '/recibo', '/api/']
  return {
    rules: [
      // Feed de reseñas para Merchant Center: explícitamente permitido (la regla más específica gana).
      { userAgent: '*', allow: ['/api/feeds/', '/'], disallow: privatePaths },
      { userAgent: ['Googlebot', 'Googlebot-Image'], allow: ['/api/feed/google', '/api/feeds/', '/'], disallow: privatePaths },
      // Crawlers de búsqueda y respuestas: permitir indexación; excluir crawlers de entrenamiento general.
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: privatePaths },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: privatePaths },
      { userAgent: 'GPTBot', disallow: '/' },
      { userAgent: 'Claude-SearchBot', allow: '/', disallow: privatePaths },
      { userAgent: 'Claude-User', allow: '/', disallow: privatePaths },
      { userAgent: ['ClaudeBot', 'anthropic-ai', 'CCBot'], disallow: '/' },
      { userAgent: 'PerplexityBot', allow: '/', disallow: privatePaths },
      { userAgent: 'Google-Extended', allow: '/', disallow: privatePaths },
    ],
    host: 'https://www.contactgo.net',
    sitemap: 'https://www.contactgo.net/sitemap.xml',
  }
}
