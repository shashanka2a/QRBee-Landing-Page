import { Prisma } from '@prisma/client'
import { NextRequest } from 'next/server'
import { getClientIP, getClientUserAgent } from './utils'

// Types for middleware context
interface MiddlewareContext {
  request?: NextRequest
  userId?: string
  ipAddress?: string
  userAgent?: string
  country?: string
  city?: string
}

// Global middleware context
let globalContext: MiddlewareContext = {}

// Set context for request
export function setMiddlewareContext(context: MiddlewareContext) {
  globalContext = { ...globalContext, ...context }
}

// Get current context
export function getMiddlewareContext(): MiddlewareContext {
  return globalContext
}

// Clear context after request
export function clearMiddlewareContext() {
  globalContext = {}
}

// 1. Analytics Tracking Middleware
export const analyticsMiddleware: Prisma.Middleware = async (params, next) => {
  const { model, action, args } = params
  const context = getMiddlewareContext()

  // Track QR code scans
  if (model === 'Analytics' && action === 'create') {
    const analyticsData = args.data as any
    
    // Enhance with request context
    if (context.request) {
      analyticsData.ipAddress = context.ipAddress || getClientIP(context.request)
      analyticsData.userAgent = context.userAgent || getClientUserAgent(context.request)
      analyticsData.country = context.country
      analyticsData.city = context.city
      
      // Detect device type from user agent
      analyticsData.device = detectDeviceType(analyticsData.userAgent)
      
      // Detect browser and OS
      const { browser, os } = parseUserAgent(analyticsData.userAgent)
      analyticsData.browser = browser
      analyticsData.os = os
    }

    // Update QR code scan counts
    if (analyticsData.qrCodeId) {
      await updateQRCodeScanCounts(analyticsData.qrCodeId)
    }
  }

  return next(params)
}

// 2. QR Code Lifecycle Middleware
export const qrCodeLifecycleMiddleware: Prisma.Middleware = async (params, next) => {
  const { model, action, args } = params
  const context = getMiddlewareContext()

  if (model === 'QRCode') {
    // Before creating QR code
    if (action === 'create') {
      const qrData = args.data as any
      
      // Generate unique short URL
      if (!qrData.shortUrl) {
        qrData.shortUrl = await generateShortUrl(qrData.customSlug)
      }
      
      // Generate QR code data
      if (!qrData.qrCodeData) {
        qrData.qrCodeData = await generateQRCodeData(qrData.shortUrl)
      }
      
      // Set default values
      qrData.isActive = qrData.isActive ?? true
      qrData.totalScans = 0
      qrData.uniqueScans = 0
    }

    // After creating QR code
    if (action === 'create') {
      const result = await next(params)
      
      // Log creation
      await logAuditEvent({
        action: 'CREATE',
        resource: 'QRCode',
        qrCodeId: result.id,
        userId: context.userId,
        details: {
          name: result.name,
          originalUrl: result.originalUrl,
          shortUrl: result.shortUrl
        }
      })
      
      return result
    }

    // Before updating QR code
    if (action === 'update') {
      const updateData = args.data as any
      
      // If URL changed, regenerate QR code
      if (updateData.originalUrl) {
        updateData.qrCodeData = await generateQRCodeData(updateData.shortUrl || args.where.shortUrl)
      }
      
      // If slug changed, regenerate short URL
      if (updateData.customSlug) {
        updateData.shortUrl = await generateShortUrl(updateData.customSlug)
        updateData.qrCodeData = await generateQRCodeData(updateData.shortUrl)
      }
    }

    // After updating QR code
    if (action === 'update') {
      const result = await next(params)
      
      // Log update
      await logAuditEvent({
        action: 'UPDATE',
        resource: 'QRCode',
        qrCodeId: result.id,
        userId: context.userId,
        details: args.data
      })
      
      return result
    }

    // Before deleting QR code
    if (action === 'delete') {
      const qrCode = await params.model.findUnique({
        where: args.where
      })
      
      if (qrCode) {
        // Log deletion
        await logAuditEvent({
          action: 'DELETE',
          resource: 'QRCode',
          qrCodeId: qrCode.id,
          userId: context.userId,
          details: {
            name: qrCode.name,
            shortUrl: qrCode.shortUrl
          }
        })
      }
    }
  }

  return next(params)
}

// 3. User Activity Middleware
export const userActivityMiddleware: Prisma.Middleware = async (params, next) => {
  const { model, action, args } = params
  const context = getMiddlewareContext()

  // Track user login
  if (model === 'Session' && action === 'create') {
    const sessionData = args.data as any
    
    // Enhance with request context
    if (context.request) {
      sessionData.ipAddress = context.ipAddress || getClientIP(context.request)
      sessionData.userAgent = context.userAgent || getClientUserAgent(context.request)
    }
    
    // Log login
    await logAuditEvent({
      action: 'LOGIN',
      resource: 'Session',
      userId: sessionData.userId,
      details: {
        sessionId: sessionData.id,
        ipAddress: sessionData.ipAddress
      }
    })
  }

  // Track user logout
  if (model === 'Session' && action === 'update' && args.data.isActive === false) {
    const result = await next(params)
    
    // Log logout
    await logAuditEvent({
      action: 'LOGOUT',
      resource: 'Session',
      userId: result.userId,
      details: {
        sessionId: result.id
      }
    })
    
    return result
  }

  return next(params)
}

// 4. Data Validation Middleware
export const validationMiddleware: Prisma.Middleware = async (params, next) => {
  const { model, action, args } = params

  // Validate QR Code data
  if (model === 'QRCode' && (action === 'create' || action === 'update')) {
    const data = args.data as any
    
    // Validate URL format
    if (data.originalUrl && !isValidUrl(data.originalUrl)) {
      throw new Error('Invalid URL format')
    }
    
    // Validate custom slug
    if (data.customSlug && !isValidSlug(data.customSlug)) {
      throw new Error('Invalid custom slug format')
    }
    
    // Sanitize text fields
    if (data.name) {
      data.name = sanitizeText(data.name)
    }
    if (data.description) {
      data.description = sanitizeText(data.description)
    }
  }

  // Validate Analytics data
  if (model === 'Analytics' && action === 'create') {
    const data = args.data as any
    
    // Validate required fields
    if (!data.qrCodeId || !data.userId) {
      throw new Error('Missing required fields for analytics')
    }
    
    // Sanitize user agent
    if (data.userAgent) {
      data.userAgent = sanitizeUserAgent(data.userAgent)
    }
  }

  return next(params)
}

// 5. Rate Limiting Middleware
export const rateLimitMiddleware: Prisma.Middleware = async (params, next) => {
  const { model, action } = params
  const context = getMiddlewareContext()

  // Apply rate limiting to QR code creation
  if (model === 'QRCode' && action === 'create') {
    const userId = context.userId
    const ipAddress = context.ipAddress
    
    if (userId) {
      await checkUserRateLimit(userId, 'qr_creation', 10, 3600) // 10 per hour
    }
    
    if (ipAddress) {
      await checkIPRateLimit(ipAddress, 'qr_creation', 20, 3600) // 20 per hour
    }
  }

  // Apply rate limiting to analytics
  if (model === 'Analytics' && action === 'create') {
    const ipAddress = context.ipAddress
    
    if (ipAddress) {
      await checkIPRateLimit(ipAddress, 'analytics', 100, 3600) // 100 per hour
    }
  }

  return next(params)
}

// 6. Security Middleware
export const securityMiddleware: Prisma.Middleware = async (params, next) => {
  const { model, action, args } = params
  const context = getMiddlewareContext()

  // Check for suspicious activity
  if (model === 'Analytics' && action === 'create') {
    const data = args.data as any
    
    // Detect bot traffic
    if (isBotTraffic(data.userAgent)) {
      await logAuditEvent({
        action: 'SECURITY_VIOLATION',
        resource: 'Analytics',
        details: {
          reason: 'Bot traffic detected',
          userAgent: data.userAgent,
          ipAddress: data.ipAddress
        }
      })
      
      // Still allow the request but mark it
      data.isBot = true
    }
    
    // Detect suspicious patterns
    if (await isSuspiciousActivity(data.ipAddress, data.qrCodeId)) {
      await logAuditEvent({
        action: 'SECURITY_VIOLATION',
        resource: 'Analytics',
        details: {
          reason: 'Suspicious activity detected',
          ipAddress: data.ipAddress,
          qrCodeId: data.qrCodeId
        }
      })
    }
  }

  return next(params)
}

// 7. Audit Logging Middleware
export const auditLoggingMiddleware: Prisma.Middleware = async (params, next) => {
  const { model, action, args } = params
  const context = getMiddlewareContext()

  // Log all write operations
  if (['create', 'update', 'delete'].includes(action)) {
    const result = await next(params)
    
    // Log the operation
    await logAuditEvent({
      action: action.toUpperCase() as any,
      resource: model,
      userId: context.userId,
      details: {
        operation: action,
        model: model,
        args: sanitizeArgs(args)
      }
    })
    
    return result
  }

  return next(params)
}

// Helper Functions

async function updateQRCodeScanCounts(qrCodeId: string) {
  // This would be implemented with a separate Prisma client
  // to avoid circular dependencies
  console.log(`Updating scan counts for QR code: ${qrCodeId}`)
}

async function generateShortUrl(slug: string): Promise<string> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://qrbee.com'
  return `${baseUrl}/r/${slug}`
}

async function generateQRCodeData(url: string): Promise<string> {
  // This would integrate with your QR code generation library
  return `data:image/svg+xml;base64,${Buffer.from(`<svg>QR for ${url}</svg>`).toString('base64')}`
}

function detectDeviceType(userAgent: string): 'MOBILE' | 'TABLET' | 'DESKTOP' | 'UNKNOWN' {
  if (!userAgent) return 'UNKNOWN'
  
  const mobileRegex = /Mobile|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i
  const tabletRegex = /Tablet|iPad|Android(?=.*Mobile)/i
  
  if (tabletRegex.test(userAgent)) return 'TABLET'
  if (mobileRegex.test(userAgent)) return 'MOBILE'
  return 'DESKTOP'
}

function parseUserAgent(userAgent: string): { browser: string; os: string } {
  if (!userAgent) return { browser: 'Unknown', os: 'Unknown' }
  
  // Simple browser detection
  let browser = 'Unknown'
  if (userAgent.includes('Chrome')) browser = 'Chrome'
  else if (userAgent.includes('Firefox')) browser = 'Firefox'
  else if (userAgent.includes('Safari')) browser = 'Safari'
  else if (userAgent.includes('Edge')) browser = 'Edge'
  
  // Simple OS detection
  let os = 'Unknown'
  if (userAgent.includes('Windows')) os = 'Windows'
  else if (userAgent.includes('Mac')) os = 'macOS'
  else if (userAgent.includes('Linux')) os = 'Linux'
  else if (userAgent.includes('Android')) os = 'Android'
  else if (userAgent.includes('iOS')) os = 'iOS'
  
  return { browser, os }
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

function sanitizeText(text: string): string {
  return text.trim().substring(0, 1000) // Limit length
}

function sanitizeUserAgent(userAgent: string): string {
  return userAgent.substring(0, 500) // Limit length
}

function isBotTraffic(userAgent: string): boolean {
  if (!userAgent) return false
  
  const botPatterns = [
    /bot/i, /crawler/i, /spider/i, /scraper/i,
    /facebookexternalhit/i, /twitterbot/i, /linkedinbot/i,
    /googlebot/i, /bingbot/i, /slurp/i
  ]
  
  return botPatterns.some(pattern => pattern.test(userAgent))
}

async function isSuspiciousActivity(ipAddress: string, qrCodeId: string): Promise<boolean> {
  // Implement suspicious activity detection logic
  // This could check for:
  // - Too many requests from same IP
  // - Unusual scan patterns
  // - Known malicious IPs
  return false
}

async function checkUserRateLimit(userId: string, action: string, limit: number, window: number): Promise<void> {
  // Implement user-based rate limiting
  console.log(`Checking rate limit for user ${userId}, action ${action}`)
}

async function checkIPRateLimit(ipAddress: string, action: string, limit: number, window: number): Promise<void> {
  // Implement IP-based rate limiting
  console.log(`Checking rate limit for IP ${ipAddress}, action ${action}`)
}

async function logAuditEvent(event: {
  action: string
  resource: string
  userId?: string
  qrCodeId?: string
  details?: any
}): Promise<void> {
  // This would be implemented with a separate Prisma client
  console.log('Audit event:', event)
}

function sanitizeArgs(args: any): any {
  // Remove sensitive data from args before logging
  const sanitized = { ...args }
  if (sanitized.data?.password) delete sanitized.data.password
  if (sanitized.data?.token) delete sanitized.data.token
  return sanitized
}

// Export all middleware as a combined function
export function createPrismaMiddleware() {
  return [
    analyticsMiddleware,
    qrCodeLifecycleMiddleware,
    userActivityMiddleware,
    validationMiddleware,
    rateLimitMiddleware,
    securityMiddleware,
    auditLoggingMiddleware
  ]
}
