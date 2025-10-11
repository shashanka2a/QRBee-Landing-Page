import { NextRequest } from 'next/server'
import { headers } from 'next/headers'

// Get client IP address from request
export function getClientIP(request: NextRequest): string {
  // Check for forwarded IP
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }
  
  // Check for real IP
  const realIP = request.headers.get('x-real-ip')
  if (realIP) {
    return realIP
  }
  
  // Check for CF-Connecting-IP (Cloudflare)
  const cfIP = request.headers.get('cf-connecting-ip')
  if (cfIP) {
    return cfIP
  }
  
  // Fallback to connection remote address
  return request.ip || '127.0.0.1'
}

// Get client user agent from request
export function getClientUserAgent(request: NextRequest): string {
  return request.headers.get('user-agent') || 'Unknown'
}

// Get client country from request (if using Cloudflare or similar)
export function getClientCountry(request: NextRequest): string | undefined {
  return request.headers.get('cf-ipcountry') || undefined
}

// Get client city from request (if using Cloudflare or similar)
export function getClientCity(request: NextRequest): string | undefined {
  return request.headers.get('cf-ipcity') || undefined
}

// Parse user agent to extract device information
export function parseUserAgent(userAgent: string) {
  if (!userAgent) {
    return {
      device: 'UNKNOWN',
      browser: 'Unknown',
      os: 'Unknown',
      isMobile: false,
      isTablet: false,
      isDesktop: false
    }
  }

  const ua = userAgent.toLowerCase()
  
  // Device detection
  const isMobile = /mobile|android|iphone|ipod|blackberry|iemobile|opera mini/i.test(ua)
  const isTablet = /tablet|ipad|android(?!.*mobile)/i.test(ua)
  const isDesktop = !isMobile && !isTablet
  
  let device = 'UNKNOWN'
  if (isMobile) device = 'MOBILE'
  else if (isTablet) device = 'TABLET'
  else if (isDesktop) device = 'DESKTOP'
  
  // Browser detection
  let browser = 'Unknown'
  if (ua.includes('chrome') && !ua.includes('edg')) browser = 'Chrome'
  else if (ua.includes('firefox')) browser = 'Firefox'
  else if (ua.includes('safari') && !ua.includes('chrome')) browser = 'Safari'
  else if (ua.includes('edg')) browser = 'Edge'
  else if (ua.includes('opera')) browser = 'Opera'
  else if (ua.includes('msie') || ua.includes('trident')) browser = 'Internet Explorer'
  
  // OS detection
  let os = 'Unknown'
  if (ua.includes('windows nt')) os = 'Windows'
  else if (ua.includes('mac os x')) os = 'macOS'
  else if (ua.includes('linux')) os = 'Linux'
  else if (ua.includes('android')) os = 'Android'
  else if (ua.includes('iphone') || ua.includes('ipad')) os = 'iOS'
  else if (ua.includes('windows phone')) os = 'Windows Phone'
  
  return {
    device,
    browser,
    os,
    isMobile,
    isTablet,
    isDesktop
  }
}

// Validate IP address format
export function isValidIP(ip: string): boolean {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
  const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/
  
  return ipv4Regex.test(ip) || ipv6Regex.test(ip)
}

// Sanitize text input
export function sanitizeText(text: string, maxLength: number = 1000): string {
  return text
    .trim()
    .substring(0, maxLength)
    .replace(/[<>]/g, '') // Remove potential HTML tags
}

// Sanitize URL
export function sanitizeUrl(url: string): string {
  try {
    const parsed = new URL(url)
    return parsed.toString()
  } catch {
    return ''
  }
}

// Generate secure random string
export function generateRandomString(length: number = 32): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

// Generate short slug
export function generateSlug(text: string, length: number = 8): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, length)
}

// Check if user agent is a bot
export function isBotUserAgent(userAgent: string): boolean {
  if (!userAgent) return false
  
  const botPatterns = [
    /bot/i, /crawler/i, /spider/i, /scraper/i,
    /facebookexternalhit/i, /twitterbot/i, /linkedinbot/i,
    /googlebot/i, /bingbot/i, /slurp/i, /duckduckbot/i,
    /baiduspider/i, /yandexbot/i, /sogou/i, /exabot/i,
    /ia_archiver/i, /archive\.org_bot/i, /wayback/i
  ]
  
  return botPatterns.some(pattern => pattern.test(userAgent))
}

// Check if request is from a known bot
export function isKnownBot(userAgent: string): boolean {
  if (!userAgent) return false
  
  const knownBots = [
    'Googlebot', 'Bingbot', 'Slurp', 'DuckDuckBot',
    'Baiduspider', 'YandexBot', 'Sogou', 'Exabot',
    'FacebookExternalHit', 'Twitterbot', 'LinkedInBot',
    'WhatsApp', 'TelegramBot', 'DiscordBot'
  ]
  
  return knownBots.some(bot => userAgent.includes(bot))
}

// Get screen size from user agent (if available)
export function getScreenSize(userAgent: string): string | undefined {
  // This is a simplified implementation
  // In a real app, you'd need to parse this from client-side JavaScript
  const screenMatch = userAgent.match(/screen-(\d+x\d+)/i)
  return screenMatch ? screenMatch[1] : undefined
}

// Get language from request headers
export function getClientLanguage(request: NextRequest): string {
  return request.headers.get('accept-language')?.split(',')[0] || 'en'
}

// Rate limiting helper
export class RateLimiter {
  private static limits = new Map<string, { count: number; resetTime: number }>()
  
  static async checkLimit(
    key: string, 
    limit: number, 
    windowMs: number
  ): Promise<{ allowed: boolean; remaining: number; resetTime: number }> {
    const now = Date.now()
    const current = this.limits.get(key)
    
    if (!current || now > current.resetTime) {
      // Reset or create new limit
      this.limits.set(key, {
        count: 1,
        resetTime: now + windowMs
      })
      
      return {
        allowed: true,
        remaining: limit - 1,
        resetTime: now + windowMs
      }
    }
    
    if (current.count >= limit) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: current.resetTime
      }
    }
    
    // Increment count
    current.count++
    this.limits.set(key, current)
    
    return {
      allowed: true,
      remaining: limit - current.count,
      resetTime: current.resetTime
    }
  }
  
  static clearExpired() {
    const now = Date.now()
    for (const [key, limit] of this.limits.entries()) {
      if (now > limit.resetTime) {
        this.limits.delete(key)
      }
    }
  }
}

// Security helpers
export function detectSuspiciousActivity(
  ipAddress: string,
  userAgent: string,
  requestCount: number,
  timeWindow: number
): boolean {
  // Check for suspicious patterns
  if (requestCount > 100 && timeWindow < 3600) { // 100 requests in 1 hour
    return true
  }
  
  if (isBotUserAgent(userAgent) && requestCount > 50) {
    return true
  }
  
  // Check for common attack patterns
  if (userAgent.includes('curl') && requestCount > 20) {
    return true
  }
  
  return false
}

// Data validation helpers
export function validateQRCodeData(data: {
  name: string
  originalUrl: string
  customSlug?: string
  description?: string
}): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!data.name || data.name.trim().length < 1) {
    errors.push('Name is required')
  }
  
  if (!data.originalUrl || !isValidUrl(data.originalUrl)) {
    errors.push('Valid URL is required')
  }
  
  if (data.customSlug && !isValidSlug(data.customSlug)) {
    errors.push('Custom slug must be 3-50 characters, alphanumeric and hyphens only')
  }
  
  if (data.description && data.description.length > 1000) {
    errors.push('Description must be less than 1000 characters')
  }
  
  return {
    valid: errors.length === 0,
    errors
  }
}

function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

function isValidSlug(slug: string): boolean {
  const slugRegex = /^[a-z0-9-]+$/
  return slugRegex.test(slug) && slug.length >= 3 && slug.length <= 50
}

// Export all utilities
export {
  getClientIP,
  getClientUserAgent,
  getClientCountry,
  getClientCity,
  parseUserAgent,
  isValidIP,
  sanitizeText,
  sanitizeUrl,
  generateRandomString,
  generateSlug,
  isBotUserAgent,
  isKnownBot,
  getScreenSize,
  getClientLanguage,
  RateLimiter,
  detectSuspiciousActivity,
  validateQRCodeData
}
