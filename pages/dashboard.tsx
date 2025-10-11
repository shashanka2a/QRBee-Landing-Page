import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import { Button } from "../src/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../src/components/ui/card"
import { Input } from "../src/components/ui/input"
import { Badge } from "../src/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/components/ui/tabs"
import { QRCodeSVG } from 'qrcode.react'
import { 
  BarChart3, 
  Eye, 
  Download, 
  Edit, 
  Trash2, 
  Plus, 
  Link, 
  QrCode,
  TrendingUp,
  Users,
  Clock,
  Globe,
  Smartphone,
  Monitor
} from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'
import { format, subDays, startOfDay, endOfDay } from 'date-fns'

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

export default function Dashboard() {
  const [qrCodes, setQrCodes] = useState<QRCode[]>([])
  const [newQRName, setNewQRName] = useState('')
  const [newQRUrl, setNewQRUrl] = useState('')
  const [newQRSlug, setNewQRSlug] = useState('')
  const [newQRDescription, setNewQRDescription] = useState('')
  const [selectedQR, setSelectedQR] = useState<QRCode | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  // Load QR codes from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('qrbee-qr-codes')
    if (saved) {
      try {
        setQrCodes(JSON.parse(saved))
      } catch (error) {
        console.error('Error loading QR codes:', error)
      }
    }
  }, [])

  // Save QR codes to localStorage
  const saveQRCodes = (codes: QRCode[]) => {
    setQrCodes(codes)
    localStorage.setItem('qrbee-qr-codes', JSON.stringify(codes))
  }

  // Generate custom slug
  const generateSlug = (name: string, url: string) => {
    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]/g, '-').substring(0, 20)
    const randomSuffix = Math.random().toString(36).substring(2, 8)
    return `${baseSlug}-${randomSuffix}`
  }

  // Create new QR code
  const createQRCode = async () => {
    if (!newQRName.trim() || !newQRUrl.trim()) return

    setIsGenerating(true)
    
    const slug = newQRSlug.trim() || generateSlug(newQRName, newQRUrl)
    const shortUrl = `${window.location.origin}/r/${slug}`
    
    const newQR: QRCode = {
      id: uuidv4(),
      name: newQRName.trim(),
      originalUrl: newQRUrl.trim(),
      customSlug: slug,
      shortUrl,
      qrCode: shortUrl,
      createdAt: Date.now(),
      totalScans: 0,
      uniqueScans: 0,
      analytics: [],
      isActive: true,
      description: newQRDescription.trim()
    }

    const updatedCodes = [newQR, ...qrCodes]
    saveQRCodes(updatedCodes)
    
    // Reset form
    setNewQRName('')
    setNewQRUrl('')
    setNewQRSlug('')
    setNewQRDescription('')
    setIsGenerating(false)
  }

  // Delete QR code
  const deleteQRCode = (id: string) => {
    const updatedCodes = qrCodes.filter(qr => qr.id !== id)
    saveQRCodes(updatedCodes)
    if (selectedQR?.id === id) {
      setSelectedQR(null)
    }
  }

  // Toggle QR code active status
  const toggleQRStatus = (id: string) => {
    const updatedCodes = qrCodes.map(qr => 
      qr.id === id ? { ...qr, isActive: !qr.isActive } : qr
    )
    saveQRCodes(updatedCodes)
  }

  // Get analytics data for charts
  const getAnalyticsData = (qrCode: QRCode) => {
    const last7Days = qrCode.analytics.filter(analytics => 
      analytics.timestamp >= subDays(new Date(), 7).getTime()
    )

    const dailyScans = Array.from({ length: 7 }, (_, i) => {
      const date = subDays(new Date(), i)
      const dayStart = startOfDay(date).getTime()
      const dayEnd = endOfDay(date).getTime()
      
      return last7Days.filter(analytics => 
        analytics.timestamp >= dayStart && analytics.timestamp <= dayEnd
      ).length
    }).reverse()

    const deviceStats = qrCode.analytics.reduce((acc, analytics) => {
      acc[analytics.device] = (acc[analytics.device] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      dailyScans,
      deviceStats,
      totalScans: qrCode.totalScans,
      uniqueScans: qrCode.uniqueScans,
      lastAccessed: qrCode.lastAccessed
    }
  }

  // Copy to clipboard
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <>
      <Head>
        <title>QRBee Dashboard - QR Code Analytics & Management</title>
        <meta name="description" content="Manage your QR codes with advanced analytics, custom links, and real-time tracking." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐝</text></svg>" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
        {/* Sticky Header */}
        <header className="sticky top-0 z-50 px-4 lg:px-6 h-16 flex items-center border-b border-yellow-200/70 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 shadow-sm transition-all duration-300 hover:shadow-md">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2 group cursor-pointer" onClick={() => window.location.href = '/'}>
              <div className="h-9 w-9 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_4px_12px_rgba(250,204,21,0.45)] text-black text-base group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[0_6px_16px_rgba(250,204,21,0.6)]">🐝</div>
              <span className="font-bold text-xl text-black group-hover:text-yellow-600 transition-colors duration-300">QRBee Dashboard</span>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                className="border-yellow-400 text-yellow-600 hover:bg-yellow-50 hover:border-yellow-500 transition-all duration-300 hover:-translate-y-0.5"
                onClick={() => window.location.href = '/qr'}
              >
                <QrCode className="w-4 h-4 mr-2" />
                Generator
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="border-gray-400 text-gray-600 hover:bg-gray-50 hover:border-gray-500 transition-all duration-300 hover:-translate-y-0.5"
                onClick={() => window.location.href = '/'}
              >
                Home
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-2 border-yellow-200 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total QR Codes</p>
                    <p className="text-2xl font-bold text-black">{qrCodes.length}</p>
                  </div>
                  <QrCode className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-200 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Scans</p>
                    <p className="text-2xl font-bold text-black">
                      {qrCodes.reduce((sum, qr) => sum + qr.totalScans, 0)}
                    </p>
                  </div>
                  <Eye className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-200 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Unique Scans</p>
                    <p className="text-2xl font-bold text-black">
                      {qrCodes.reduce((sum, qr) => sum + qr.uniqueScans, 0)}
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-yellow-200 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Codes</p>
                    <p className="text-2xl font-bold text-black">
                      {qrCodes.filter(qr => qr.isActive).length}
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Dashboard */}
          <Tabs defaultValue="create" className="space-y-6">
            <TabsList className="flex w-full justify-center bg-white rounded-full p-1 shadow-lg border border-yellow-200">
              <TabsTrigger value="create" className="px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 data-[state=active]:bg-yellow-400 data-[state=active]:text-black data-[state=active]:shadow-md">Create QR</TabsTrigger>
              <TabsTrigger value="manage" className="px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 data-[state=active]:bg-yellow-400 data-[state=active]:text-black data-[state=active]:shadow-md">Manage</TabsTrigger>
              <TabsTrigger value="analytics" className="px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 data-[state=active]:bg-yellow-400 data-[state=active]:text-black data-[state=active]:shadow-md">Analytics</TabsTrigger>
            </TabsList>

            {/* Create QR Tab */}
            <TabsContent value="create">
              <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                <CardHeader>
                  <CardTitle className="text-2xl text-black">Create New QR Code</CardTitle>
                  <CardDescription>
                    Generate a QR code with custom analytics and tracking
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">QR Code Name</label>
                        <Input
                          placeholder="e.g., My Website"
                          value={newQRName}
                          onChange={(e) => setNewQRName(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Destination URL</label>
                        <Input
                          placeholder="https://example.com"
                          value={newQRUrl}
                          onChange={(e) => setNewQRUrl(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Custom Slug (optional)</label>
                        <Input
                          placeholder="my-custom-link"
                          value={newQRSlug}
                          onChange={(e) => setNewQRSlug(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Description (optional)</label>
                        <Input
                          placeholder="Brief description"
                          value={newQRDescription}
                          onChange={(e) => setNewQRDescription(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    onClick={createQRCode}
                    disabled={isGenerating || !newQRName.trim() || !newQRUrl.trim()}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black"
                  >
                    {isGenerating ? 'Creating...' : 'Create QR Code'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Manage QR Tab */}
            <TabsContent value="manage">
              <div className="grid gap-6">
                {qrCodes.length === 0 ? (
                  <Card className="border-2 border-yellow-200 bg-white">
                    <CardContent className="p-8 text-center">
                      <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No QR Codes Yet</h3>
                      <p className="text-gray-600">Create your first QR code to get started!</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid gap-4">
                    {qrCodes.map((qr) => (
                      <Card key={qr.id} className="border-2 border-yellow-200 bg-white">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-lg font-semibold text-black">{qr.name}</h3>
                                <Badge variant={qr.isActive ? "default" : "secondary"}>
                                  {qr.isActive ? 'Active' : 'Inactive'}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{qr.originalUrl}</p>
                              <p className="text-sm text-gray-500 mb-4">{qr.shortUrl}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                  <Eye className="w-4 h-4" />
                                  {qr.totalScans} scans
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="w-4 h-4" />
                                  {qr.uniqueScans} unique
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {format(new Date(qr.createdAt), 'MMM dd, yyyy')}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setSelectedQR(qr)}
                              >
                                <BarChart3 className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => copyToClipboard(qr.shortUrl)}
                              >
                                <Link className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => toggleQRStatus(qr.id)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => deleteQRCode(qr.id)}
                                className="text-red-500 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics">
              {selectedQR ? (
                <div className="space-y-6">
                  <Card className="border-2 border-yellow-200 bg-white">
                    <CardHeader>
                      <CardTitle className="text-xl text-black">{selectedQR.name} Analytics</CardTitle>
                      <CardDescription>{selectedQR.shortUrl}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-black">{selectedQR.totalScans}</div>
                          <div className="text-sm text-gray-600">Total Scans</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-black">{selectedQR.uniqueScans}</div>
                          <div className="text-sm text-gray-600">Unique Scans</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-black">
                            {selectedQR.totalScans > 0 ? Math.round((selectedQR.uniqueScans / selectedQR.totalScans) * 100) : 0}%
                          </div>
                          <div className="text-sm text-gray-600">Unique Rate</div>
                        </div>
                      </div>

                      {/* Device Analytics */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-black mb-4">Device Breakdown</h4>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <Smartphone className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-black">
                              {selectedQR.analytics.filter(a => a.device === 'mobile').length}
                            </div>
                            <div className="text-sm text-gray-600">Mobile</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <Monitor className="w-8 h-8 text-green-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-black">
                              {selectedQR.analytics.filter(a => a.device === 'desktop').length}
                            </div>
                            <div className="text-sm text-gray-600">Desktop</div>
                          </div>
                          <div className="text-center p-4 bg-gray-50 rounded-lg">
                            <Globe className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold text-black">
                              {selectedQR.analytics.filter(a => a.device === 'tablet').length}
                            </div>
                            <div className="text-sm text-gray-600">Tablet</div>
                          </div>
                        </div>
                      </div>

                      {/* QR Code Preview */}
                      <div className="text-center">
                        <h4 className="text-lg font-semibold text-black mb-4">QR Code</h4>
                        <div className="inline-block p-4 bg-white border-2 border-gray-200 rounded-lg">
                          <QRCodeSVG
                            value={selectedQR.qrCode}
                            size={200}
                            bgColor="#ffffff"
                            fgColor="#000000"
                            level="M"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card className="border-2 border-yellow-200 bg-white">
                  <CardContent className="p-8 text-center">
                    <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a QR Code</h3>
                    <p className="text-gray-600">Choose a QR code from the Manage tab to view its analytics.</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  )
}
