import React, { useState, useEffect, useRef } from 'react'
import Head from 'next/head'
import { Button } from "../src/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../src/components/ui/card"
import { Badge } from "../src/components/ui/badge"
import { ImageWithFallback } from "../src/components/figma/ImageWithFallback"
import { Check, Zap, Shield, Twitter, Github, Mail } from "lucide-react"

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [beePosition, setBeePosition] = useState({ x: 0, y: 0 })
  const [currentSection, setCurrentSection] = useState('hero')
  const [isBeeVisible, setIsBeeVisible] = useState(true)
  const beeRef = useRef<HTMLDivElement>(null)
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({})

  const handlePlanSelect = (plan: string) => {
    setSelectedPlan(plan)
    // Here you would typically redirect to a signup page or open a modal
    console.log(`Selected plan: ${plan}`)
  }

  // Scroll tracking and bee animation with physics
  useEffect(() => {
    let animationFrame: number
    
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      
      // Determine current section based on scroll position
      const sections = ['hero', 'features', 'pricing', 'faq']
      let activeSection = 'hero'
      
      for (const section of sections) {
        const element = sectionsRef.current[section]
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= windowHeight / 2 && rect.bottom >= windowHeight / 2) {
            activeSection = section
            break
          }
        }
      }
      
      setCurrentSection(activeSection)
      
      // Calculate bee position with physics-based movement
      const targetElement = sectionsRef.current[activeSection]
      if (targetElement) {
        const rect = targetElement.getBoundingClientRect()
        const titleElement = targetElement.querySelector('h2')
        
        if (titleElement) {
          const titleRect = titleElement.getBoundingClientRect()
          // Position bee beside the title (to the right)
          const targetX = titleRect.right + 20
          const targetY = titleRect.top + (titleRect.height / 2)
          
          // Smooth physics-based movement
          const animateToTarget = () => {
            setBeePosition(prev => {
              const dx = targetX - prev.x
              const dy = targetY - prev.y
              const distance = Math.sqrt(dx * dx + dy * dy)
              
              // If close enough, snap to target
              if (distance < 2) {
                return { x: targetX, y: targetY }
              }
              
              // Physics-based easing (like a real fly)
              const easing = 0.1
              return {
                x: prev.x + dx * easing,
                y: prev.y + dy * easing
              }
            })
            
            animationFrame = requestAnimationFrame(animateToTarget)
          }
          
          animateToTarget()
        }
      }
    }

    // Set up section references
    const updateSectionRefs = () => {
      sectionsRef.current = {
        hero: document.getElementById('hero'),
        features: document.getElementById('features'),
        pricing: document.getElementById('pricing'),
        faq: document.getElementById('faq')
      }
    }

    updateSectionRefs()
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('resize', updateSectionRefs)
    
    // Initial call
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateSectionRefs)
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [])

  // Bee visibility animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBeeVisible(true)
    }, 500)
    
    return () => clearTimeout(timer)
  }, [currentSection])

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>QRBee - Free QR Code Generator | Unlimited QR Codes Forever</title>
        <meta name="title" content="QRBee - Free QR Code Generator | Unlimited QR Codes Forever" />
        <meta name="description" content="Generate unlimited QR codes for free with QRBee. No expiry dates, no hidden fees, no watermarks. Perfect for individuals, startups, and enterprises. Create QR codes instantly in PNG, SVG formats." />
        <meta name="keywords" content="QR code generator, free QR codes, QR code maker, unlimited QR codes, QR code creator, no expiry QR codes, business QR codes, QR code API, bulk QR generation, custom QR codes" />
        <meta name="author" content="QRBee" />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://qrbee.com" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://qrbee.com" />
        <meta property="og:title" content="QRBee - Free QR Code Generator | Unlimited QR Codes Forever" />
        <meta property="og:description" content="Generate unlimited QR codes for free with QRBee. No expiry dates, no hidden fees, no watermarks. Perfect for individuals, startups, and enterprises." />
        <meta property="og:image" content="https://qrbee.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:site_name" content="QRBee" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://qrbee.com" />
        <meta property="twitter:title" content="QRBee - Free QR Code Generator | Unlimited QR Codes Forever" />
        <meta property="twitter:description" content="Generate unlimited QR codes for free with QRBee. No expiry dates, no hidden fees, no watermarks. Perfect for individuals, startups, and enterprises." />
        <meta property="twitter:image" content="https://qrbee.com/og-image.png" />
        <meta property="twitter:creator" content="@qrbee" />
        <meta property="twitter:site" content="@qrbee" />
        
        {/* Additional SEO Meta Tags */}
        <meta name="theme-color" content="#facc15" />
        <meta name="msapplication-TileColor" content="#facc15" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="QRBee" />
        
        {/* Favicon */}
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐝</text></svg>" />
        <link rel="apple-touch-icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐝</text></svg>" />
        
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "QRBee",
              "description": "Free QR code generator with unlimited QR codes, no expiry dates, and no hidden fees. Perfect for individuals, startups, and enterprises.",
              "url": "https://qrbee.com",
              "logo": "https://qrbee.com/logo.png",
              "foundingDate": "2025",
              "sameAs": [
                "https://twitter.com/qrbee",
                "https://github.com/qrbee"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "email": "support@qrbee.com"
              },
              "offers": [
                {
                  "@type": "Offer",
                  "name": "Individual Plan",
                  "description": "Free QR code generation for personal use",
                  "price": "0",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  "name": "Startup Plan",
                  "description": "One-time payment for business features including bulk generation and API access",
                  "price": "49",
                  "priceCurrency": "USD",
                  "availability": "https://schema.org/InStock"
                }
              ],
              "service": {
                "@type": "Service",
                "name": "QR Code Generation",
                "description": "Generate unlimited QR codes in multiple formats with no expiry dates",
                "provider": {
                  "@type": "Organization",
                  "name": "QRBee"
                }
              }
            })
          }}
        />
        
        {/* Breadcrumb Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://qrbee.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Features",
                  "item": "https://qrbee.com#features"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Pricing",
                  "item": "https://qrbee.com#pricing"
                },
                {
                  "@type": "ListItem",
                  "position": 4,
                  "name": "FAQ",
                  "item": "https://qrbee.com#faq"
                }
              ]
            })
          }}
        />
      </Head>
      
      {/* Custom CSS for bee animations */}
      <style jsx global>{`
        @keyframes beeFloat {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg);
          }
          25% { 
            transform: translateY(-3px) rotate(1deg);
          }
          50% { 
            transform: translateY(-1px) rotate(0deg);
          }
          75% { 
            transform: translateY(-2px) rotate(-1deg);
          }
        }
        
        @keyframes beeWings {
          0% { 
            transform: scale(1.1) rotate(0deg);
            opacity: 0.3;
          }
          100% { 
            transform: scale(1.2) rotate(2deg);
            opacity: 0.1;
          }
        }
        
        @keyframes beeTrail {
          0% { 
            opacity: 0.8;
            transform: scale(1);
          }
          50% { 
            opacity: 0.4;
            transform: scale(0.8);
          }
          100% { 
            opacity: 0;
            transform: scale(0.5);
          }
        }
        
        @keyframes qrPixelFade {
          0% { 
            opacity: 0;
            transform: scale(0.8);
          }
          50% { 
            opacity: 0.7;
            transform: scale(1.1);
          }
          100% { 
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes qrScanLine {
          0% { 
            transform: translateY(-100%);
            opacity: 0;
          }
          10% { 
            opacity: 1;
          }
          90% { 
            opacity: 1;
          }
          100% { 
            transform: translateY(100%);
            opacity: 0;
          }
        }
      `}</style>
      
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
        {/* Flying Bee with Movie-like Physics */}
        <div
          ref={beeRef}
          className={`fixed z-50 transition-all duration-300 ease-out ${
            isBeeVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
          style={{
            left: `${beePosition.x}px`,
            top: `${beePosition.y}px`,
            transform: 'translate(-50%, -50%)',
            willChange: 'transform, opacity',
          }}
        >
          <div className="relative">
            {/* Main bee with realistic physics */}
            <div 
              className="h-12 w-12 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_8px_20px_rgba(250,204,21,0.45)] text-2xl"
              style={{
                animation: 'beeFloat 2s ease-in-out infinite',
                transform: 'rotate(0deg)',
                transition: 'transform 0.3s ease-out'
              }}
            >
              🐝
            </div>
            
            {/* Wing animation for realistic flight */}
            <div 
              className="absolute inset-0 rounded-full border-2 border-yellow-200 opacity-30"
              style={{
                animation: 'beeWings 0.1s ease-in-out infinite alternate',
                transform: 'scale(1.1)'
              }}
            ></div>
            
            {/* Flight trail particles with custom animation */}
            <div 
              className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-200 rounded-full"
              style={{ animation: 'beeTrail 1.5s ease-out infinite' }}
            ></div>
            <div 
              className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-yellow-100 rounded-full"
              style={{ animation: 'beeTrail 2s ease-out infinite 0.3s' }}
            ></div>
            <div 
              className="absolute top-1 -left-2 w-1 h-1 bg-yellow-300 rounded-full"
              style={{ animation: 'beeTrail 1.8s ease-out infinite 0.6s' }}
            ></div>
          </div>
        </div>

        {/* Sticky Header */}
        <header className="sticky top-0 z-50 px-4 lg:px-6 h-16 flex items-center border-b border-yellow-200/70 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 shadow-sm transition-all duration-300 hover:shadow-md">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="h-9 w-9 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_4px_12px_rgba(250,204,21,0.45)] text-black text-base group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[0_6px_16px_rgba(250,204,21,0.6)]">🐝</div>
              <span className="font-bold text-xl text-black group-hover:text-yellow-600 transition-colors duration-300">QRBee</span>
            </div>
            <nav className="hidden md:flex gap-6 lg:gap-8">
              <a className="relative hover:text-yellow-600 transition-colors duration-300 font-medium group" href="#how-it-works">
                How it Works
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a className="relative hover:text-yellow-600 transition-colors duration-300 font-medium group" href="#features">
                Features
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a className="relative hover:text-yellow-600 transition-colors duration-300 font-medium group" href="#pricing">
                Pricing
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a className="relative hover:text-yellow-600 transition-colors duration-300 font-medium group" href="#faq">
                FAQs
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </nav>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="sm"
                className="hidden sm:flex border-yellow-400 text-yellow-600 hover:bg-yellow-50 hover:border-yellow-500 transition-all duration-300 hover:-translate-y-0.5"
                onClick={() => window.location.href = '/qr'}
              >
                Try Generator
              </Button>
              <Button 
                size="sm"
                className="bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black shadow-[0_4px_12px_rgba(250,204,21,0.35)] hover:shadow-[0_6px_16px_rgba(250,204,21,0.5)] transition-all duration-300 hover:-translate-y-0.5"
                onClick={() => window.location.href = '/dashboard'}
              >
                Dashboard
              </Button>
              {/* Mobile menu button */}
              <button className="md:hidden p-2 rounded-lg hover:bg-yellow-50 transition-colors duration-300">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section id="hero" className="w-full py-12 md:py-16 lg:py-20 xl:py-24 bg-gradient-to-br from-yellow-100 via-yellow-50 to-white relative overflow-hidden">
          {/* Honeycomb divider top */}
          <div
            className="absolute inset-x-0 -top-6 h-6 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='24' viewBox='0 0 120 24'><defs><polygon id='hx' points='6,0 12,3.5 12,10.5 6,14 0,10.5 0,3.5' fill='%23facc15' stroke='%23000' stroke-width='0.5'/></defs><g opacity='0.6'><use href='%23hx' x='4' y='4'/><use href='%23hx' x='16' y='4'/><use href='%23hx' x='28' y='4'/><use href='%23hx' x='40' y='4'/><use href='%23hx' x='52' y='4'/><use href='%23hx' x='64' y='4'/><use href='%23hx' x='76' y='4'/><use href='%23hx' x='88' y='4'/><use href='%23hx' x='100' y='4'/></g></svg>")`,
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'top center',
            }}
          />
          <div className="container px-4 md:px-6 mx-auto max-w-7xl">
            <div className="grid items-center gap-8 md:gap-12 lg:gap-16 md:grid-cols-2">
              <div className="flex flex-col items-center md:items-start justify-center space-y-6 text-center md:text-left">
                <div className="mb-2 flex items-center justify-center md:justify-start">
                  <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_12px_30px_rgba(250,204,21,0.45)] text-3xl md:text-4xl">🐝</div>
                </div>
                <div className="space-y-4">
                  <h1 className="text-4xl tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-black leading-[0.9]">
                    Free QR Codes Forever
                </h1>
                  <p className="mx-auto md:mx-0 max-w-[600px] text-gray-600 md:text-lg lg:text-xl leading-relaxed">
                  Unlimited. No expiry. No fees.
                </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Button 
                    size="lg" 
                    className="bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black shadow-[0_6px_18px_rgba(250,204,21,0.35)] hover:shadow-[0_10px_28px_rgba(250,204,21,0.5)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    Create Free QR
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-2 border-yellow-400 text-yellow-600 hover:bg-yellow-50 hover:border-yellow-500 transition-all duration-200 hover:-translate-y-0.5"
                    onClick={() => window.location.href = '/qr'}
                  >
                    Try QR Generator →
                  </Button>
                </div>
              </div>
              <div className="flex justify-center items-center px-4 md:px-0">
                <div className="relative w-72 h-[480px] md:w-80 md:h-[520px] bg-black rounded-[2.5rem] shadow-[0_24px_60px_rgba(0,0,0,0.25)] border-[6px] border-black transform transition-all duration-500 hover:scale-105 hover:shadow-[0_32px_80px_rgba(0,0,0,0.35)]">
                  <div className="absolute inset-[10px] rounded-[2rem] bg-white flex items-center justify-center p-8">
                    <div className="relative w-48 h-48 md:w-56 md:h-56 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center overflow-hidden shadow-lg">
                      {/* Smooth QR Code Pattern */}
                      <div className="grid grid-cols-8 gap-1 w-full h-full p-2">
                        {Array.from({ length: 64 }).map((_, i) => {
                          const row = Math.floor(i / 8)
                          const col = i % 8
                          // Create a stable QR-like pattern
                          const isCorner = (row < 3 && col < 3) || (row < 3 && col > 4) || (row > 4 && col < 3)
                          const isData = Math.sin(row * 0.8) * Math.cos(col * 0.8) > 0.2
                          const shouldShow = isCorner || isData
                          
                          return (
                            <div 
                              key={i} 
                              className={`w-full h-full transition-all duration-500 ease-out ${
                                shouldShow ? 'bg-black' : 'bg-white'
                              }`}
                              style={{
                                animationDelay: `${i * 30}ms`,
                                animation: 'qrPixelFade 1.2s ease-out forwards'
                              }}
                            />
                          )
                        })}
                      </div>
                      
                      {/* Smooth scanning line effect */}
                      <div className="absolute inset-0 pointer-events-none">
                        <div 
                          className="w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-70"
                          style={{
                            animation: 'qrScanLine 3s ease-in-out infinite',
                            boxShadow: '0 0 8px rgba(59, 130, 246, 0.4)'
                          }}
                        />
                      </div>
                      
                      {/* QR Code corner markers */}
                      <div className="absolute top-2 left-2 w-6 h-6 border-2 border-black border-r-0 border-b-0 rounded-tl-lg"></div>
                      <div className="absolute top-2 right-2 w-6 h-6 border-2 border-black border-l-0 border-b-0 rounded-tr-lg"></div>
                      <div className="absolute bottom-2 left-2 w-6 h-6 border-2 border-black border-r-0 border-t-0 rounded-bl-lg"></div>
                    </div>
                  </div>
                  <div className="absolute top-[6px] left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-2xl" />
                </div>
              </div>
            </div>
          </div>
        </section>

        

        {/* Features Section (Why Choose) */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-yellow-50/60 transform transition-all duration-1000 ease-out">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-black">
                Why Choose QRBee?
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                The sweetest QR code generator with no strings attached
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="group border-2 border-yellow-200 hover:border-yellow-400 transition-all duration-300 shadow-lg hover:shadow-2xl bg-white hover:bg-yellow-50/50 cursor-pointer transform hover:-translate-y-2">
                <CardHeader className="text-center relative overflow-hidden">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="h-12 w-12 rounded-xl bg-yellow-100 border border-yellow-300 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">🐝</div>
                  </div>
                  <CardTitle className="text-black group-hover:text-yellow-700 transition-colors duration-300">Forever Free</CardTitle>
                  <CardDescription className="group-hover:text-gray-700 transition-colors duration-300">
                    No hidden fees, no expiration dates.
                  </CardDescription>
                  {/* Hover illustration */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-100/0 to-yellow-200/0 group-hover:from-yellow-100/20 group-hover:to-yellow-200/30 transition-all duration-500 rounded-t-lg"></div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                    <div className="text-2xl">💰</div>
                  </div>
                </CardHeader>
                <CardContent className="group-hover:bg-white/80 transition-colors duration-300">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="text-green-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">Unlimited QR codes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="text-green-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">No expiry dates</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="text-green-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">Commercial use allowed</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group border-2 border-yellow-200 hover:border-yellow-400 transition-all duration-300 shadow-lg hover:shadow-2xl bg-white hover:bg-yellow-50/50 cursor-pointer transform hover:-translate-y-2">
                <CardHeader className="text-center relative overflow-hidden">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="h-12 w-12 rounded-xl bg-yellow-100 border border-yellow-300 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Zap className="text-yellow-600 w-6 h-6 group-hover:text-yellow-700 transition-colors duration-300" />
                    </div>
                  </div>
                  <CardTitle className="text-black group-hover:text-yellow-700 transition-colors duration-300">Lightning Fast</CardTitle>
                  <CardDescription className="group-hover:text-gray-700 transition-colors duration-300">
                    Generate QR codes instantly.
                  </CardDescription>
                  {/* Hover illustration */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-200/0 to-yellow-300/0 group-hover:from-yellow-200/20 group-hover:to-yellow-300/30 transition-all duration-500 rounded-t-lg"></div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                    <div className="text-2xl animate-pulse">⚡</div>
                  </div>
                </CardHeader>
                <CardContent className="group-hover:bg-white/80 transition-colors duration-300">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Zap className="text-yellow-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">Instant generation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Zap className="text-yellow-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">High-quality output</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Zap className="text-yellow-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">Multiple formats</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group border-2 border-yellow-200 hover:border-yellow-400 transition-all duration-300 shadow-lg hover:shadow-2xl bg-white hover:bg-blue-50/50 cursor-pointer transform hover:-translate-y-2">
                <CardHeader className="text-center relative overflow-hidden">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="h-12 w-12 rounded-xl bg-yellow-100 border border-yellow-300 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Shield className="text-yellow-600 w-6 h-6 group-hover:text-blue-600 transition-colors duration-300" />
                    </div>
                  </div>
                  <CardTitle className="text-black group-hover:text-blue-700 transition-colors duration-300">Secure & Private</CardTitle>
                  <CardDescription className="group-hover:text-gray-700 transition-colors duration-300">
                    Your data stays private.
                  </CardDescription>
                  {/* Hover illustration */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-100/0 to-blue-200/0 group-hover:from-blue-100/20 group-hover:to-blue-200/30 transition-all duration-500 rounded-t-lg"></div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                    <div className="text-2xl">🔒</div>
                  </div>
                </CardHeader>
                <CardContent className="group-hover:bg-white/80 transition-colors duration-300">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Shield className="text-blue-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">No data collection</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Shield className="text-blue-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">Privacy focused</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Shield className="text-blue-500 w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span className="group-hover:font-medium transition-all duration-300">Secure generation</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-12 md:py-20 lg:py-28 bg-gradient-to-br from-yellow-100 to-yellow-50 transform transition-all duration-1000 ease-out">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-black">
                Simple Pricing
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
                Choose the plan that fits your needs. No hidden fees, no surprises.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3 max-w-5xl mx-auto">
              {/* Individual Plan */}
              <Card 
                className={`group border-2 shadow-lg bg-white hover:shadow-xl transition-all duration-300 h-full flex flex-col cursor-pointer ${
                  selectedPlan === 'individual' 
                    ? 'border-yellow-400 ring-2 ring-yellow-200 bg-yellow-50/30' 
                    : 'border-yellow-200 hover:border-yellow-300'
                }`}
                onClick={() => handlePlanSelect('individual')}
              >
                <CardHeader className="text-center pb-4 flex-shrink-0">
                  <div className="mb-4 flex items-center justify-center">
                    <div className={`h-12 w-12 rounded-xl border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_8px_20px_rgba(250,204,21,0.35)] text-lg group-hover:scale-110 transition-transform duration-300 ${
                      selectedPlan === 'individual' ? 'scale-110' : ''
                    }`}>🐝</div>
                  </div>
                  <CardTitle className="text-2xl text-black font-bold">Individual</CardTitle>
                  <div className="text-4xl mt-2 text-black">
                    Free<span className="text-lg text-gray-600">/forever</span>
                  </div>
                  <CardDescription className="text-sm mt-2">
                    Perfect for personal use
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 flex-grow flex flex-col">
                  <div className="grid gap-3 flex-grow">
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Unlimited QR codes</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">No expiration dates</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">High-resolution downloads</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Multiple formats (PNG, SVG)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">No watermarks</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Instant generation</span>
                    </div>
                  </div>
                  <div className="pt-4 mt-auto">
                    <Button 
                      size="lg" 
                      className={`w-full border-2 border-black transition-all duration-200 hover:-translate-y-0.5 ${
                        selectedPlan === 'individual'
                          ? 'bg-yellow-500 hover:bg-yellow-600 text-black shadow-[0_6px_16px_rgba(250,204,21,0.4)]'
                          : 'bg-yellow-400 hover:bg-yellow-500 text-black shadow-[0_4px_12px_rgba(250,204,21,0.3)] hover:shadow-[0_6px_16px_rgba(250,204,21,0.4)]'
                      }`}
                    >
                      {selectedPlan === 'individual' ? '✓ Selected' : 'Get Started Free'}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Startup Plan */}
              <Card 
                className={`group border-4 shadow-2xl bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative h-full flex flex-col cursor-pointer ${
                  selectedPlan === 'startup' 
                    ? 'border-yellow-500 ring-2 ring-yellow-200 bg-yellow-50/30 scale-105' 
                    : 'border-yellow-400 bg-white'
                }`}
                onClick={() => handlePlanSelect('startup')}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <Badge className="bg-yellow-400 text-black border-2 border-black px-4 py-1 text-xs font-semibold">Most Popular</Badge>
                </div>
                <CardHeader className="text-center pb-4 pt-6 flex-shrink-0">
                  <div className="mb-4 flex items-center justify-center">
                    <div className={`h-12 w-12 rounded-xl border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_8px_20px_rgba(250,204,21,0.35)] text-lg group-hover:scale-110 transition-transform duration-300 ${
                      selectedPlan === 'startup' ? 'scale-110' : ''
                    }`}>🚀</div>
                  </div>
                  <CardTitle className="text-2xl text-black font-bold">Startup</CardTitle>
                  <div className="text-4xl mt-2 text-black">
                    $49<span className="text-lg text-gray-600">/one-time</span>
                  </div>
                  <CardDescription className="text-sm mt-2">
                    Everything for growing businesses
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 flex-grow flex flex-col">
                  <div className="grid gap-3 flex-grow">
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Everything in Individual</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Bulk QR generation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Custom branding</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">API access</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Priority support</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Analytics dashboard</span>
                    </div>
                  </div>
                  <div className="pt-4 mt-auto">
                    <Button 
                      size="lg" 
                      className={`w-full border-2 border-black transition-all duration-200 hover:-translate-y-0.5 ${
                        selectedPlan === 'startup'
                          ? 'bg-yellow-500 hover:bg-yellow-600 text-black shadow-[0_10px_28px_rgba(250,204,21,0.5)]'
                          : 'bg-yellow-400 hover:bg-yellow-500 text-black shadow-[0_6px_18px_rgba(250,204,21,0.35)] hover:shadow-[0_10px_28px_rgba(250,204,21,0.5)]'
                      }`}
                    >
                      {selectedPlan === 'startup' ? '✓ Selected' : 'Get Started Now'}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Enterprise Plan */}
              <Card 
                className={`group border-2 shadow-lg bg-white hover:shadow-xl transition-all duration-300 h-full flex flex-col cursor-pointer ${
                  selectedPlan === 'enterprise' 
                    ? 'border-yellow-400 ring-2 ring-yellow-200 bg-yellow-50/30' 
                    : 'border-yellow-200 hover:border-yellow-300'
                }`}
                onClick={() => handlePlanSelect('enterprise')}
              >
                <CardHeader className="text-center pb-4 flex-shrink-0">
                  <div className="mb-4 flex items-center justify-center">
                    <div className={`h-12 w-12 rounded-xl border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_8px_20px_rgba(250,204,21,0.35)] text-lg group-hover:scale-110 transition-transform duration-300 ${
                      selectedPlan === 'enterprise' ? 'scale-110' : ''
                    }`}>🏢</div>
                  </div>
                  <CardTitle className="text-2xl text-black font-bold">Enterprise</CardTitle>
                  <div className="text-4xl mt-2 text-black">
                    Custom<span className="text-lg text-gray-600">/contact us</span>
                  </div>
                  <CardDescription className="text-sm mt-2">
                    Tailored for large organizations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 flex-grow flex flex-col">
                  <div className="grid gap-3 flex-grow">
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Everything in Startup</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">White-label solution</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Dedicated support</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">Custom integrations</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">SLA guarantees</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">On-premise deployment</span>
                    </div>
                  </div>
                  <div className="pt-4 mt-auto">
                    <Button 
                      size="lg" 
                      className={`w-full border-2 border-black transition-all duration-200 hover:-translate-y-0.5 ${
                        selectedPlan === 'enterprise'
                          ? 'bg-yellow-500 hover:bg-yellow-600 text-black shadow-[0_6px_16px_rgba(250,204,21,0.4)]'
                          : 'bg-yellow-400 hover:bg-yellow-500 text-black shadow-[0_4px_12px_rgba(250,204,21,0.3)] hover:shadow-[0_6px_16px_rgba(250,204,21,0.4)]'
                      }`}
                    >
                      {selectedPlan === 'enterprise' ? '✓ Selected' : 'Contact Sales'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section (last) */}
        <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-white transform transition-all duration-1000 ease-out">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-black">Common Questions</h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Everything you need to know about QRBee.</p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="border-2 border-yellow-200 rounded-xl divide-y">
                <details className="p-4 group">
                  <summary className="cursor-pointer list-none flex items-center justify-between text-left text-lg font-medium">
                    Do QR codes expire?
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <p className="mt-2 text-gray-600">No. QRBee generates static QR codes that never expire.</p>
                </details>
                <details className="p-4 group">
                  <summary className="cursor-pointer list-none flex items-center justify-between text-left text-lg font-medium">
                    Is it really free?
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <p className="mt-2 text-gray-600">Yes. No fees, no trials, and no watermarks.</p>
                </details>
                <details className="p-4 group">
                  <summary className="cursor-pointer list-none flex items-center justify-between text-left text-lg font-medium">
                    Can I use it commercially?
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <p className="mt-2 text-gray-600">Absolutely. You can use QRBee for personal or commercial projects.</p>
                </details>
                <details className="p-4 group">
                  <summary className="cursor-pointer list-none flex items-center justify-between text-left text-lg font-medium">
                    What file formats are available?
                    <span className="ml-4 text-gray-500 group-open:rotate-180 transition-transform">▾</span>
                  </summary>
                  <p className="mt-2 text-gray-600">Download high-resolution PNG and SVG. PDF support is coming soon.</p>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-yellow-200 py-8 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 md:grid-cols-3 items-center">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <div className="h-9 w-9 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_6px_18px_rgba(250,204,21,0.35)] text-black text-base transition-transform duration-200 hover:-translate-y-0.5">🐝</div>
                <span className="font-bold text-lg text-black">QRBee</span>
              </div>
              <nav className="flex justify-center gap-6 text-sm">
                <a className="hover:text-yellow-600" href="#features">Features</a>
                <a className="hover:text-yellow-600" href="#pricing">Pricing</a>
                <a className="hover:text-yellow-600" href="#testimonials">Reviews</a>
                <a className="hover:text-yellow-600" href="#contact">Contact</a>
              </nav>
              <div className="flex justify-center md:justify-end gap-4">
                <a aria-label="Twitter" className="hover:text-yellow-600" href="#"><Twitter className="w-5 h-5" /></a>
                <a aria-label="GitHub" className="hover:text-yellow-600" href="#"><Github className="w-5 h-5" /></a>
                <a aria-label="Email" className="hover:text-yellow-600" href="#"><Mail className="w-5 h-5" /></a>
              </div>
            </div>
            <p className="text-gray-500 text-xs text-center mt-6">© 2025 QRBee. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </>
  )
}
