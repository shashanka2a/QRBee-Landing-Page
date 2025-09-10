import Head from 'next/head'
import { Button } from "../src/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../src/components/ui/card"
import { Badge } from "../src/components/ui/badge"
import { ImageWithFallback } from "../src/components/figma/ImageWithFallback"
import { Check, Zap, Shield, Download } from "lucide-react"

export default function Home() {
  return (
    <>
      <Head>
        <title>QRBee - Free QR Code Generator</title>
        <meta name="description" content="Generate unlimited QR codes for free. No expiry dates, no hidden fees. Always free, always reliable." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐝</text></svg>" />
      </Head>
      
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
        {/* Header */}
        <header className="px-4 lg:px-6 h-16 flex items-center border-b border-yellow-200">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🐝</span>
            <span className="font-bold text-xl text-black">QRBee</span>
          </div>
          <nav className="ml-auto flex gap-4 sm:gap-6">
            <a className="hover:text-yellow-600 transition-colors" href="#features">
              Features
            </a>
            <a className="hover:text-yellow-600 transition-colors" href="#pricing">
              Pricing
            </a>
            <a className="hover:text-yellow-600 transition-colors" href="#testimonials">
              Reviews
            </a>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-yellow-100 via-yellow-50 to-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="text-8xl mb-6">🐝</div>
                <h1 className="text-4xl tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl text-black">
                  Free QR Codes
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-600 md:text-xl lg:text-2xl">
                  No expiry. No fees.
                </p>
              </div>
              <div className="space-x-4">
                <Button 
                  size="lg" 
                  className="bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black shadow-lg hover:shadow-xl transition-all"
                >
                  Create Free QR 🐝
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-black">
                Why Choose QRBee? 🐝
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                The sweetest QR code generator with no strings attached
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-colors shadow-lg">
                <CardHeader className="text-center">
                  <div className="text-5xl mb-4">🐝</div>
                  <CardTitle className="text-black">Forever Free</CardTitle>
                  <CardDescription>
                    No hidden fees, no expiration dates. Your QR codes work forever.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="text-green-500 w-4 h-4" />
                      <span>Unlimited QR codes</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="text-green-500 w-4 h-4" />
                      <span>No expiry dates</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="text-green-500 w-4 h-4" />
                      <span>Commercial use allowed</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-colors shadow-lg">
                <CardHeader className="text-center">
                  <div className="text-5xl mb-4">⚡</div>
                  <CardTitle className="text-black">Lightning Fast</CardTitle>
                  <CardDescription>
                    Generate QR codes instantly. No waiting, no delays.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Zap className="text-yellow-500 w-4 h-4" />
                      <span>Instant generation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Zap className="text-yellow-500 w-4 h-4" />
                      <span>High-quality output</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Zap className="text-yellow-500 w-4 h-4" />
                      <span>Multiple formats</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-colors shadow-lg">
                <CardHeader className="text-center">
                  <div className="text-5xl mb-4">🛡️</div>
                  <CardTitle className="text-black">Secure & Private</CardTitle>
                  <CardDescription>
                    Your data stays private. No tracking, no data collection.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Shield className="text-blue-500 w-4 h-4" />
                      <span>No data collection</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Shield className="text-blue-500 w-4 h-4" />
                      <span>Privacy focused</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Shield className="text-blue-500 w-4 h-4" />
                      <span>Secure generation</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Demo Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-yellow-50 to-yellow-100">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 lg:grid-cols-2 items-center">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl text-black">
                    See QRBee in Action 🐝
                  </h2>
                  <p className="text-gray-600 text-lg">
                    Generate beautiful QR codes that work perfectly on any device. 
                    Scan with your phone to test our demo QR code!
                  </p>
                </div>
                <div className="flex flex-col space-y-4">
                  <div className="bg-white p-6 rounded-lg border-2 border-yellow-200 shadow-lg">
                    <div className="flex items-center justify-center">
                      <div className="w-48 h-48 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center">
                        <div className="grid grid-cols-8 gap-1">
                          {Array.from({ length: 64 }).map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-center mt-4 text-sm text-gray-600">
                      Demo QR Code - Try scanning me! 🐝
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1557774058-c9148bc6e481?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9ja3VwJTIwcGhvbmUlMjBibGFja3xlbnwxfHx8fDE3NTc1MzU1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Phone mockup showing QR code scanning"
                    className="max-w-sm mx-auto rounded-2xl shadow-2xl"
                  />
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-yellow-400 px-3 py-1 rounded-full border-2 border-black">
                    <span className="text-black text-sm">📱 Scan Ready!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-black">
                What Our Users Say 🐝
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                Join thousands of happy users who love QRBee
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="border-2 border-yellow-200 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xl">👨‍💼</span>
                    </div>
                    <div>
                      <h4 className="text-black">Mike Chen</h4>
                      <p className="text-sm text-gray-600">Small Business Owner</p>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    "QRBee saved me hundreds on QR code services. The codes work perfectly and never expire. Exactly what I needed for my restaurant menu!"
                  </p>
                  <div className="flex text-yellow-400 mt-4">
                    {"⭐".repeat(5)}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xl">👩‍🎨</span>
                    </div>
                    <div>
                      <h4 className="text-black">Sarah Williams</h4>
                      <p className="text-sm text-gray-600">Event Coordinator</p>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    "I use QRBee for all my events. Fast, reliable, and completely free. The bee theme is adorable too! 🐝"
                  </p>
                  <div className="flex text-yellow-400 mt-4">
                    {"⭐".repeat(5)}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-yellow-200 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-xl">👨‍🏫</span>
                    </div>
                    <div>
                      <h4 className="text-black">David Rodriguez</h4>
                      <p className="text-sm text-gray-600">Teacher</p>
                    </div>
                  </div>
                  <p className="text-gray-700">
                    "Perfect for sharing classroom resources with students. No more broken links or expired codes. QRBee is a game-changer!"
                  </p>
                  <div className="flex text-yellow-400 mt-4">
                    {"⭐".repeat(5)}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-yellow-100 to-yellow-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-black">
                Always Free 🐝
              </h2>
              <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
                No tricks, no trials, no credit cards. QRBee is free forever.
              </p>
            </div>
            <div className="max-w-2xl mx-auto">
              <Card className="border-4 border-yellow-400 shadow-2xl bg-white">
                <CardHeader className="text-center pb-6">
                  <div className="text-6xl mb-4">🐝</div>
                  <CardTitle className="text-3xl text-black">Forever Free Plan</CardTitle>
                  <div className="text-5xl mt-4 text-black">
                    $0<span className="text-lg text-gray-600">/forever</span>
                  </div>
                  <CardDescription className="text-lg mt-2">
                    Everything you need, completely free
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-3">
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-5 h-5" />
                      <span>Unlimited QR code generation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-5 h-5" />
                      <span>No expiration dates ever</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-5 h-5" />
                      <span>High-resolution downloads</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-5 h-5" />
                      <span>Commercial use allowed</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-5 h-5" />
                      <span>No watermarks</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-5 h-5" />
                      <span>Multiple formats (PNG, SVG, PDF)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-5 h-5" />
                      <span>Instant generation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="text-green-500 w-5 h-5" />
                      <span>Privacy focused (no tracking)</span>
                    </div>
                  </div>
                  <div className="pt-6">
                    <Button 
                      size="lg" 
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black shadow-lg hover:shadow-xl transition-all"
                    >
                      Start Creating QR Codes 🐝
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-yellow-200 py-6 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🐝</span>
                <span className="font-bold text-lg text-black">QRBee</span>
              </div>
              <p className="text-gray-600 text-sm">
                Making QR codes sweet and simple. Always free, always reliable. 🐝
              </p>
              <p className="text-gray-500 text-xs">
                © 2025 QRBee. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
