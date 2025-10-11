import { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '../../../lib/prisma'
import { setMiddlewareContext, clearMiddlewareContext } from '../../../lib/prisma-middleware'
import { 
  getClientIP, 
  getClientUserAgent, 
  getClientCountry, 
  getClientCity,
  parseUserAgent,
  isBotUserAgent,
  detectSuspiciousActivity
} from '../../../lib/utils'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { qrCodeId, userId, timeOnPage, bounce, conversion } = req.body

    if (!qrCodeId) {
      return res.status(400).json({ error: 'QR code ID is required' })
    }

    // Get request context
    const ipAddress = getClientIP(req as any)
    const userAgent = getClientUserAgent(req as any)
    const country = getClientCountry(req as any)
    const city = getClientCity(req as any)
    
    // Parse user agent for device info
    const deviceInfo = parseUserAgent(userAgent)
    
    // Check for bot traffic
    const isBot = isBotUserAgent(userAgent)
    
    // Check for suspicious activity
    const isSuspicious = detectSuspiciousActivity(
      ipAddress,
      userAgent,
      parseInt(req.headers['x-request-count'] as string) || 1,
      parseInt(req.headers['x-time-window'] as string) || 3600
    )

    // Set middleware context
    setMiddlewareContext({
      request: req as any,
      userId,
      ipAddress,
      userAgent,
      country,
      city
    })

    // Create analytics record (middleware will handle security, validation, etc.)
    const analytics = await prisma.analytics.create({
      data: {
        qrCodeId,
        userId: userId || 'anonymous',
        userAgent,
        referrer: req.headers.referer || null,
        ipAddress,
        country,
        city,
        device: deviceInfo.device as any,
        browser: deviceInfo.browser,
        os: deviceInfo.os,
        screenSize: req.headers['x-screen-size'] as string || null,
        language: req.headers['accept-language']?.split(',')[0] || 'en',
        timeOnPage: timeOnPage || null,
        bounce: bounce || false,
        conversion: conversion || false,
        // Middleware will handle:
        // - Bot detection
        // - Suspicious activity detection
        // - Rate limiting
        // - Security checks
        // - Audit logging
      }
    })

    // Update QR code scan counts
    await prisma.qrCode.update({
      where: { id: qrCodeId },
      data: {
        totalScans: {
          increment: 1
        },
        uniqueScans: {
          increment: isBot ? 0 : 1 // Don't count bot scans as unique
        },
        lastScannedAt: new Date()
      }
    })

    // Clear middleware context
    clearMiddlewareContext()

    return res.status(201).json({
      success: true,
      data: {
        id: analytics.id,
        timestamp: analytics.timestamp,
        isBot,
        isSuspicious
      }
    })

  } catch (error) {
    console.error('Error tracking analytics:', error)
    
    // Clear middleware context on error
    clearMiddlewareContext()
    
    return res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    })
  }
}
