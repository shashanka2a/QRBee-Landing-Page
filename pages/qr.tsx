import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import { Button } from "../src/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../src/components/ui/card"
import { Input } from "../src/components/ui/input"
import { Badge } from "../src/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/components/ui/tabs"
import { QRCodeSVG } from 'qrcode.react'
import { Download, Save, Trash2, ArrowLeft, Copy, Check, BarChart3, Settings, Palette, QrCode, TrendingUp, Users, Eye, Clock } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'

interface SavedQR {
  id: string
  text: string
  timestamp: number
  name?: string
  description?: string
  customSlug?: string
  shortUrl?: string
  totalScans?: number
  uniqueScans?: number
  isActive?: boolean
}

interface QRCodeSettings {
  size: number
  fgColor: string
  bgColor: string
  level: 'L' | 'M' | 'Q' | 'H'
  includeMargin: boolean
  marginSize: number
}

export default function QRGenerator() {
  const [inputText, setInputText] = useState('')
  const [savedQRs, setSavedQRs] = useState<SavedQR[]>([])
  const [copied, setCopied] = useState(false)
  const [qrName, setQrName] = useState('')
  const [qrDescription, setQrDescription] = useState('')
  const [customSlug, setCustomSlug] = useState('')
  const [activeTab, setActiveTab] = useState('generate')
  const [qrSettings, setQrSettings] = useState<QRCodeSettings>({
    size: 256,
    fgColor: '#000000',
    bgColor: '#ffffff',
    level: 'M',
    includeMargin: true,
    marginSize: 4
  })

  // Load saved QR codes from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('qrbee-saved-qrs')
    if (saved) {
      try {
        setSavedQRs(JSON.parse(saved))
      } catch (error) {
        console.error('Error loading saved QR codes:', error)
      }
    }
  }, [])

  // Generate custom slug
  const generateSlug = (name: string, text: string) => {
    const baseSlug = name.toLowerCase().replace(/[^a-z0-9]/g, '-').substring(0, 20)
    const randomSuffix = Math.random().toString(36).substring(2, 8)
    return `${baseSlug}-${randomSuffix}`
  }

  // Save QR code to localStorage
  const saveQRCode = () => {
    if (!inputText.trim()) return

    const slug = customSlug.trim() || generateSlug(qrName || 'qr', inputText)
    const shortUrl = `${window.location.origin}/r/${slug}`

    const newQR: SavedQR = {
      id: uuidv4(),
      text: inputText.trim(),
      timestamp: Date.now(),
      name: qrName.trim() || `QR Code ${Date.now()}`,
      description: qrDescription.trim(),
      customSlug: slug,
      shortUrl,
      totalScans: 0,
      uniqueScans: 0,
      isActive: true
    }

    const updatedQRs = [newQR, ...savedQRs].slice(0, 10) // Keep only last 10
    setSavedQRs(updatedQRs)
    localStorage.setItem('qrbee-saved-qrs', JSON.stringify(updatedQRs))
    
    // Also save to the main QR codes storage for analytics
    const mainQRCodes = JSON.parse(localStorage.getItem('qrbee-qr-codes') || '[]')
    const mainQR = {
      id: newQR.id,
      name: newQR.name,
      originalUrl: newQR.text,
      customSlug: newQR.customSlug,
      shortUrl: newQR.shortUrl,
      qrCode: newQR.shortUrl,
      createdAt: newQR.timestamp,
      totalScans: 0,
      uniqueScans: 0,
      analytics: [],
      isActive: true,
      description: newQR.description
    }
    const updatedMainCodes = [mainQR, ...mainQRCodes]
    localStorage.setItem('qrbee-qr-codes', JSON.stringify(updatedMainCodes))
  }

  // Delete saved QR code
  const deleteQRCode = (id: string) => {
    const updatedQRs = savedQRs.filter(qr => qr.id !== id)
    setSavedQRs(updatedQRs)
    localStorage.setItem('qrbee-saved-qrs', JSON.stringify(updatedQRs))
  }

  // Copy text to clipboard
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy text:', error)
    }
  }

  // Download QR code as SVG
  const downloadQRCode = () => {
    const svg = document.getElementById('qr-code-svg')
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg)
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      const img = new Image()
      
      img.onload = () => {
        canvas.width = img.width
        canvas.height = img.height
        ctx?.drawImage(img, 0, 0)
        
        const link = document.createElement('a')
        link.download = `qrbee-qr-${Date.now()}.png`
        link.href = canvas.toDataURL()
        link.click()
      }
      
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData)
    }
  }

  return (
    <>
      <Head>
        <title>QRBee Generator - Create QR Codes Instantly</title>
        <meta name="description" content="Generate QR codes instantly with QRBee. Free, unlimited, no expiry dates. Perfect for URLs, text, and more." />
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
                onClick={() => window.location.href = '/dashboard'}
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
              <Button 
                variant="outline" 
                className="border-gray-400 text-gray-600 hover:bg-gray-50 hover:border-gray-500 transition-all duration-300 hover:-translate-y-0.5"
                onClick={() => window.location.href = '/'}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 max-w-7xl">
          {/* Hero Section */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
              QRBee Dashboard 🐝
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Create QR codes with advanced analytics, custom links, and real-time tracking. Just like qr.io!
            </p>
          </div>

          {/* Navigation Pills */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-full p-1 shadow-lg border border-yellow-200 flex">
              <button
                onClick={() => setActiveTab('generate')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeTab === 'generate'
                    ? 'bg-yellow-400 text-black shadow-md'
                    : 'text-gray-600 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
              >
                <QrCode className="w-4 h-4" />
                Generate
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeTab === 'analytics'
                    ? 'bg-yellow-400 text-black shadow-md'
                    : 'text-gray-600 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                Analytics
              </button>
            </div>
          </div>

          {/* Content based on active tab */}
          {activeTab === 'generate' && (
            <Tabs defaultValue="generate" className="space-y-6">
              <TabsList className="flex w-full justify-center bg-white rounded-full p-1 shadow-lg border border-yellow-200">
                <TabsTrigger value="generate" className="px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 data-[state=active]:bg-yellow-400 data-[state=active]:text-black data-[state=active]:shadow-md">Generate</TabsTrigger>
                <TabsTrigger value="customize" className="px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 data-[state=active]:bg-yellow-400 data-[state=active]:text-black data-[state=active]:shadow-md">Customize</TabsTrigger>
                <TabsTrigger value="settings" className="px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 data-[state=active]:bg-yellow-400 data-[state=active]:text-black data-[state=active]:shadow-md">Settings</TabsTrigger>
              </TabsList>

            {/* Generate Tab */}
            <TabsContent value="generate">
              <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-black">Generate Your QR Code</CardTitle>
                  <CardDescription>
                    Create QR codes with custom links and analytics tracking
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Input Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">QR Code Name</label>
                        <Input
                          placeholder="e.g., My Website"
                          value={qrName}
                          onChange={(e) => setQrName(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Destination URL</label>
                        <Input
                          placeholder="https://example.com"
                          value={inputText}
                          onChange={(e) => setInputText(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Custom Slug (optional)</label>
                        <Input
                          placeholder="my-custom-link"
                          value={customSlug}
                          onChange={(e) => setCustomSlug(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Description (optional)</label>
                        <Input
                          placeholder="Brief description"
                          value={qrDescription}
                          onChange={(e) => setQrDescription(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>

                  {/* QR Code Display */}
                  {inputText && (
                    <div className="flex flex-col items-center space-y-4">
                      <div className="p-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm">
                        <QRCodeSVG
                          id="qr-code-svg"
                          value={inputText}
                          size={qrSettings.size}
                          bgColor={qrSettings.bgColor}
                          fgColor={qrSettings.fgColor}
                          level={qrSettings.level}
                          includeMargin={qrSettings.includeMargin}
                          marginSize={qrSettings.marginSize}
                        />
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                          onClick={saveQRCode}
                          className="bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Save with Analytics
                        </Button>
                        <Button
                          onClick={downloadQRCode}
                          variant="outline"
                          className="border-2 border-yellow-400 text-yellow-600 hover:bg-yellow-50"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                        <Button
                          onClick={() => copyToClipboard(inputText)}
                          variant="outline"
                          className="border-2 border-gray-400 text-gray-600 hover:bg-gray-50"
                        >
                          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                          {copied ? 'Copied!' : 'Copy Text'}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Customize Tab */}
            <TabsContent value="customize">
              <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                <CardHeader>
                  <CardTitle className="text-2xl text-black flex items-center">
                    <Palette className="w-6 h-6 mr-2" />
                    Customize QR Code
                  </CardTitle>
                  <CardDescription>
                    Customize the appearance of your QR code
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Size</label>
                        <input
                          type="range"
                          min="128"
                          max="512"
                          value={qrSettings.size}
                          onChange={(e) => setQrSettings({...qrSettings, size: parseInt(e.target.value)})}
                          className="w-full mt-1"
                        />
                        <p className="text-xs text-gray-500">{qrSettings.size}px</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Error Correction Level</label>
                        <select
                          value={qrSettings.level}
                          onChange={(e) => setQrSettings({...qrSettings, level: e.target.value as 'L' | 'M' | 'Q' | 'H'})}
                          className="w-full mt-1 p-2 border border-gray-300 rounded-md"
                        >
                          <option value="L">Low (7%)</option>
                          <option value="M">Medium (15%)</option>
                          <option value="Q">Quartile (25%)</option>
                          <option value="H">High (30%)</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Foreground Color</label>
                        <input
                          type="color"
                          value={qrSettings.fgColor}
                          onChange={(e) => setQrSettings({...qrSettings, fgColor: e.target.value})}
                          className="w-full mt-1 h-10 border border-gray-300 rounded-md"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Background Color</label>
                        <input
                          type="color"
                          value={qrSettings.bgColor}
                          onChange={(e) => setQrSettings({...qrSettings, bgColor: e.target.value})}
                          className="w-full mt-1 h-10 border border-gray-300 rounded-md"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Preview */}
                  {inputText && (
                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-black mb-4">Preview</h4>
                      <div className="inline-block p-4 bg-white border-2 border-gray-200 rounded-xl">
                        <QRCodeSVG
                          value={inputText}
                          size={Math.min(qrSettings.size, 200)}
                          bgColor={qrSettings.bgColor}
                          fgColor={qrSettings.fgColor}
                          level={qrSettings.level}
                          includeMargin={qrSettings.includeMargin}
                          marginSize={qrSettings.marginSize}
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics">
              <div className="grid gap-6">
                <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                  <CardHeader>
                    <CardTitle className="text-2xl text-black flex items-center">
                      <BarChart3 className="w-6 h-6 mr-2" />
                      QR Code Analytics
                    </CardTitle>
                    <CardDescription>
                      Track scans, devices, and engagement metrics
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics Dashboard</h3>
                      <p className="text-gray-600 mb-4">View detailed analytics for your QR codes</p>
                      <Button
                        onClick={() => window.location.href = '/dashboard'}
                        className="bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black"
                      >
                        <BarChart3 className="w-4 h-4 mr-2" />
                        Open Analytics Dashboard
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
          )}

          {/* Analytics Dashboard */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total QR Codes</p>
                        <p className="text-3xl font-bold text-black">{savedQRs.length}</p>
                      </div>
                      <QrCode className="h-8 w-8 text-yellow-500" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Total Scans</p>
                        <p className="text-3xl font-bold text-black">
                          {savedQRs.reduce((sum, qr) => sum + (qr.totalScans || 0), 0)}
                        </p>
                      </div>
                      <Eye className="h-8 w-8 text-blue-500" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Unique Scans</p>
                        <p className="text-3xl font-bold text-black">
                          {savedQRs.reduce((sum, qr) => sum + (qr.uniqueScans || 0), 0)}
                        </p>
                      </div>
                      <Users className="h-8 w-8 text-green-500" />
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Active Codes</p>
                        <p className="text-3xl font-bold text-black">
                          {savedQRs.filter(qr => qr.isActive).length}
                        </p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-purple-500" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent QR Codes with Analytics */}
              {savedQRs.length > 0 && (
                <Card className="border-2 border-yellow-200 shadow-lg bg-white">
                  <CardHeader>
                    <CardTitle className="text-2xl text-black flex items-center">
                      <Clock className="w-6 h-6 mr-2" />
                      Recent QR Codes
                    </CardTitle>
                    <CardDescription>
                      Your QR codes with analytics and management options
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {savedQRs.slice(0, 5).map((qr) => (
                        <div key={qr.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                              <QrCode className="w-6 h-6 text-gray-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-black">{qr.name || 'Unnamed QR Code'}</h4>
                              <p className="text-sm text-gray-600">{qr.originalUrl}</p>
                              <div className="flex items-center space-x-4 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  {qr.totalScans || 0} scans
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {qr.uniqueScans || 0} unique
                                </Badge>
                                <Badge variant={qr.isActive ? "default" : "secondary"} className="text-xs">
                                  {qr.isActive ? 'Active' : 'Inactive'}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                const url = qr.shortUrl || qr.originalUrl
                                navigator.clipboard.writeText(url)
                                setCopied(true)
                                setTimeout(() => setCopied(false), 2000)
                              }}
                            >
                              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                const newQRs = savedQRs.map(q => 
                                  q.id === qr.id ? { ...q, isActive: !q.isActive } : q
                                )
                                setSavedQRs(newQRs)
                                localStorage.setItem('qrbee-saved-qrs', JSON.stringify(newQRs))
                              }}
                            >
                              {qr.isActive ? 'Deactivate' : 'Activate'}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Recent QR Codes Section */}
          {savedQRs.length > 0 && (
            <Card className="border-2 border-yellow-200 shadow-lg bg-white">
              <CardHeader>
                <CardTitle className="text-2xl text-black flex items-center">
                  <Badge className="mr-2 bg-yellow-100 text-yellow-800 border border-yellow-300">
                    {savedQRs.length}
                  </Badge>
                  Recent QR Codes
                </CardTitle>
                <CardDescription>
                  Your recently generated QR codes (saved locally)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {savedQRs.map((qr) => (
                    <div key={qr.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-gray-500">
                          {new Date(qr.timestamp).toLocaleDateString()}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => deleteQRCode(qr.id)}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="text-sm text-gray-700 mb-3 break-all">
                        {qr.text.length > 50 ? `${qr.text.substring(0, 50)}...` : qr.text}
                      </div>
                      <div className="flex justify-center mb-3">
                        <QRCodeSVG
                          value={qr.text}
                          size={120}
                          bgColor="#ffffff"
                          fgColor="#000000"
                          level="M"
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setInputText(qr.text)}
                          className="flex-1 text-xs"
                        >
                          Use Again
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(qr.text)}
                          className="flex-1 text-xs"
                        >
                          Copy
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Offline Notice */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-yellow-100 border border-yellow-300 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-yellow-800">
                Works offline! Your QR codes are saved locally and available even without internet.
              </span>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
