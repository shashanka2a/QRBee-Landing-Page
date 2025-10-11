import React, { useEffect, useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { Card, CardContent } from "../../src/components/ui/card"
import { QrCode, Loader2, ExternalLink } from 'lucide-react'

interface QRAnalytics {
  id: string
  qrId: string
  timestamp: number
  userAgent: string
  referrer: string
  location?: string
  device: 'mobile' | 'desktop' | 'tablet'
}

interface QRCode {
  id: string
  name: string
  originalUrl: string
  customSlug: string
  shortUrl: string
  qrCode: string
  createdAt: number
  lastAccessed?: number
  totalScans: number
  uniqueScans: number
  analytics: QRAnalytics[]
  isActive: boolean
  description?: string
}

export default function RedirectPage() {
  const router = useRouter()
  const { slug } = router.query
  const [qrCode, setQrCode] = useState<QRCode | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Detect device type
  const getDeviceType = (userAgent: string): 'mobile' | 'desktop' | 'tablet' => {
    if (/tablet|ipad|playbook|silk/i.test(userAgent)) return 'tablet'
    if (/mobile|iphone|ipod|android|blackberry|opera|mini|windows\sce|palm|smartphone|iemobile/i.test(userAgent)) return 'mobile'
    return 'desktop'
  }

  // Track analytics
  const trackAnalytics = (qr: QRCode) => {
    const analytics: QRAnalytics = {
      id: Date.now().toString(),
      qrId: qr.id,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      referrer: document.referrer,
      device: getDeviceType(navigator.userAgent)
    }

    const updatedQR = {
      ...qr,
      totalScans: qr.totalScans + 1,
      uniqueScans: qr.uniqueScans + 1, // Simplified - in real app, use cookies/localStorage for unique tracking
      lastAccessed: Date.now(),
      analytics: [...qr.analytics, analytics]
    }

    // Update localStorage
    const allQRCodes = JSON.parse(localStorage.getItem('qrbee-qr-codes') || '[]')
    const updatedCodes = allQRCodes.map((q: QRCode) => q.id === qr.id ? updatedQR : q)
    localStorage.setItem('qrbee-qr-codes', JSON.stringify(updatedCodes))
  }

  // Find and redirect to QR code
  useEffect(() => {
    if (!slug) return

    const allQRCodes = JSON.parse(localStorage.getItem('qrbee-qr-codes') || '[]')
    const foundQR = allQRCodes.find((qr: QRCode) => qr.customSlug === slug)

    if (!foundQR) {
      setError('QR code not found')
      setIsLoading(false)
      return
    }

    if (!foundQR.isActive) {
      setError('This QR code is currently inactive')
      setIsLoading(false)
      return
    }

    setQrCode(foundQR)
    
    // Track analytics
    trackAnalytics(foundQR)
    
    // Redirect after a short delay
    setTimeout(() => {
      window.location.href = foundQR.originalUrl
    }, 2000)
    
    setIsLoading(false)
  }, [slug])

  if (isLoading) {
    return (
      <>
        <Head>
          <title>Redirecting... - QRBee</title>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐝</text></svg>" />
        </Head>
        
        <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white flex items-center justify-center">
          <Card className="border-2 border-yellow-200 shadow-lg bg-white max-w-md mx-4">
            <CardContent className="p-8 text-center">
              <div className="h-12 w-12 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_4px_12px_rgba(250,204,21,0.45)] text-black text-xl mx-auto mb-4">🐝</div>
              <Loader2 className="h-8 w-8 text-yellow-500 animate-spin mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-black mb-2">Redirecting...</h2>
              <p className="text-gray-600">Taking you to your destination</p>
            </CardContent>
          </Card>
        </div>
      </>
    )
  }

  if (error) {
    return (
      <>
        <Head>
          <title>Error - QRBee</title>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐝</text></svg>" />
        </Head>
        
        <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white flex items-center justify-center">
          <Card className="border-2 border-yellow-200 shadow-lg bg-white max-w-md mx-4">
            <CardContent className="p-8 text-center">
              <div className="h-12 w-12 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_4px_12px_rgba(250,204,21,0.45)] text-black text-xl mx-auto mb-4">🐝</div>
              <QrCode className="h-8 w-8 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-black mb-2">QR Code Not Found</h2>
              <p className="text-gray-600 mb-4">{error}</p>
              <button 
                onClick={() => window.location.href = '/'}
                className="text-yellow-600 hover:text-yellow-700 font-medium"
              >
                Go to QRBee Home
              </button>
            </CardContent>
          </Card>
        </div>
      </>
    )
  }

  return (
    <>
      <Head>
        <title>Redirecting to {qrCode?.name} - QRBee</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐝</text></svg>" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white flex items-center justify-center">
        <Card className="border-2 border-yellow-200 shadow-lg bg-white max-w-md mx-4">
          <CardContent className="p-8 text-center">
            <div className="h-12 w-12 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_4px_12px_rgba(250,204,21,0.45)] text-black text-xl mx-auto mb-4">🐝</div>
            <ExternalLink className="h-8 w-8 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-black mb-2">Redirecting to {qrCode?.name}</h2>
            <p className="text-gray-600 mb-4">You will be redirected automatically...</p>
            <div className="text-sm text-gray-500">
              <p>Destination: {qrCode?.originalUrl}</p>
              <p>Total scans: {qrCode?.totalScans}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
