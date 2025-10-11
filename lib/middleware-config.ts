import { Prisma } from '@prisma/client'

// Middleware configuration
export const MIDDLEWARE_CONFIG = {
  // Rate limiting configuration
  RATE_LIMITS: {
    QR_CREATION: {
      USER_LIMIT: 10,      // 10 QR codes per hour per user
      IP_LIMIT: 20,        // 20 QR codes per hour per IP
      WINDOW: 3600         // 1 hour in seconds
    },
    ANALYTICS: {
      IP_LIMIT: 100,       // 100 analytics events per hour per IP
      WINDOW: 3600         // 1 hour in seconds
    },
    API_CALLS: {
      USER_LIMIT: 1000,    // 1000 API calls per hour per user
      IP_LIMIT: 5000,      // 5000 API calls per hour per IP
      WINDOW: 3600         // 1 hour in seconds
    }
  },

  // Security configuration
  SECURITY: {
    MAX_QR_CODE_LENGTH: 1000,
    MAX_DESCRIPTION_LENGTH: 1000,
    MAX_NAME_LENGTH: 100,
    MAX_CUSTOM_SLUG_LENGTH: 50,
    MIN_CUSTOM_SLUG_LENGTH: 3,
    ALLOWED_URL_PROTOCOLS: ['http:', 'https:', 'mailto:', 'tel:'],
    BLOCKED_DOMAINS: [
      'malicious-site.com',
      'phishing-site.com',
      'spam-site.com'
    ],
    SUSPICIOUS_PATTERNS: [
      /script/i,
      /javascript/i,
      /onload/i,
      /onerror/i,
      /<iframe/i,
      /<object/i,
      /<embed/i
    ]
  },

  // Analytics configuration
  ANALYTICS: {
    BOT_DETECTION: {
      ENABLED: true,
      BOT_PATTERNS: [
        /bot/i, /crawler/i, /spider/i, /scraper/i,
        /facebookexternalhit/i, /twitterbot/i, /linkedinbot/i,
        /googlebot/i, /bingbot/i, /slurp/i, /duckduckbot/i,
        /baiduspider/i, /yandexbot/i, /sogou/i, /exabot/i
      ]
    },
    RETENTION: {
      ANALYTICS_DAYS: 365,    // Keep analytics for 1 year
      AUDIT_LOGS_DAYS: 90,    // Keep audit logs for 3 months
      SESSIONS_DAYS: 30       // Keep sessions for 1 month
    }
  },

  // Validation configuration
  VALIDATION: {
    URL_REGEX: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
    SLUG_REGEX: /^[a-z0-9-]+$/,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE_REGEX: /^[\+]?[1-9][\d]{0,15}$/
  }
}

// Middleware execution order
export const MIDDLEWARE_ORDER = [
  'validation',      // Validate data first
  'security',        // Check security threats
  'rateLimit',       // Apply rate limiting
  'analytics',       // Track analytics
  'lifecycle',       // Handle QR code lifecycle
  'userActivity',    // Track user activity
  'auditLogging'     // Log everything last
] as const

// Middleware dependencies
export const MIDDLEWARE_DEPENDENCIES = {
  analytics: ['validation', 'security'],
  lifecycle: ['validation', 'security'],
  userActivity: ['validation'],
  auditLogging: ['analytics', 'lifecycle', 'userActivity']
}

// Error handling configuration
export const ERROR_HANDLING = {
  VALIDATION_ERROR: {
    status: 400,
    message: 'Validation failed'
  },
  RATE_LIMIT_ERROR: {
    status: 429,
    message: 'Rate limit exceeded'
  },
  SECURITY_ERROR: {
    status: 403,
    message: 'Security violation detected'
  },
  NOT_FOUND_ERROR: {
    status: 404,
    message: 'Resource not found'
  },
  INTERNAL_ERROR: {
    status: 500,
    message: 'Internal server error'
  }
