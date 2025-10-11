import { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'
import { setMiddlewareContext, clearMiddlewareContext } from '../../../lib/prisma-middleware'
import { getClientIP, getClientUserAgent, getClientCountry, getClientCity, validateQRCodeData } from '../../../lib/utils'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // Set middleware context
    setMiddlewareContext({
      request: req as any,
      userId: req.headers['x-user-id'] as string,
      ipAddress: getClientIP(req as any),
      userAgent: getClientUserAgent(req as any),
      country: getClientCountry(req as any),
      city: getClientCity(req as any)
    })

    const { name, originalUrl, customSlug, description, userId } = req.body

    // Validate input data
    const validation = validateQRCodeData({ name, originalUrl, customSlug, description })
    if (!validation.valid) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: validation.errors 
      })
    }

    // Create QR code (middleware will handle analytics, validation, etc.)
    const qrCode = await prisma.qrCode.create({
      data: {
        name,
        originalUrl,
        customSlug: customSlug || undefined,
        description: description || undefined,
        userId,
        // Middleware will handle:
        // - shortUrl generation
        // - qrCodeData generation
        // - audit logging
        // - rate limiting
        // - security checks
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        _count: {
          select: {
            analytics: true
          }
        }
      }
    })

    // Clear middleware context
    clearMiddlewareContext()

    return res.status(201).json({
      success: true,
      data: qrCode
    })

  } catch (error) {
    console.error('Error creating QR code:', error)
    
    // Clear middleware context on error
    clearMiddlewareContext()
    
    return res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    })
  }
}
