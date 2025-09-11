import React from 'react'
import Head from 'next/head'
import { Button } from "../src/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../src/components/ui/card"
import { Badge } from "../src/components/ui/badge"
import { ImageWithFallback } from "../src/components/figma/ImageWithFallback"
import { Check, Zap, Shield, Twitter, Github, Mail } from "lucide-react"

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
        <header className="px-4 lg:px-6 h-16 flex items-center border-b border-yellow-200/70 bg-white/50 backdrop-blur supports-[backdrop-filter]:bg-white/40">
          <div className="flex items-center space-x-2">
            <div className="h-9 w-9 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_4px_12px_rgba(250,204,21,0.45)] text-black text-base">🐝</div>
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
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-yellow-100 via-yellow-50 to-white relative overflow-hidden">
          {/* Honeycomb divider top */}
          <div
            className="absolute inset-x-0 -top-6 h-6 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='24' viewBox='0 0 120 24'><defs><polygon id='hx' points='6,0 12,3.5 12,10.5 6,14 0,10.5 0,3.5' fill='%23facc15' stroke='%23000' stroke-width='0.5'/></defs><g opacity='0.6'><use href='%23hx' x='4' y='4'/><use href='%23hx' x='16' y='4'/><use href='%23hx' x='28' y='4'/><use href='%23hx' x='40' y='4'/><use href='%23hx' x='52' y='4'/><use href='%23hx' x='64' y='4'/><use href='%23hx' x='76' y='4'/><use href='%23hx' x='88' y='4'/><use href='%23hx' x='100' y='4'/></g></svg>")`,
              backgroundRepeat: 'repeat-x',
              backgroundPosition: 'top center',
            }}
          />
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="mb-6 flex items-center justify-center">
                  <div className="h-16 w-16 md:h-20 md:w-20 rounded-2xl border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_12px_30px_rgba(250,204,21,0.45)] text-3xl md:text-4xl">🐝</div>
                </div>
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
                  className="bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black shadow-[0_6px_18px_rgba(250,204,21,0.35)] hover:shadow-[0_10px_28px_rgba(250,204,21,0.5)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  Create Free QR 🐝
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-yellow-50/60">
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
              <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-colors shadow-lg bg-white">
                <CardHeader className="text-center">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="h-12 w-12 rounded-xl bg-yellow-100 border border-yellow-300 flex items-center justify-center">🐝</div>
                  </div>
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

              <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-colors shadow-lg bg-yellow-50">
                <CardHeader className="text-center">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="h-12 w-12 rounded-xl bg-yellow-100 border border-yellow-300 flex items-center justify-center">
                      <Zap className="text-yellow-600 w-6 h-6" />
                    </div>
                  </div>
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

              <Card className="border-2 border-yellow-200 hover:border-yellow-400 transition-colors shadow-lg bg-white">
                <CardHeader className="text-center">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="h-12 w-12 rounded-xl bg-yellow-100 border border-yellow-300 flex items-center justify-center">
                      <Shield className="text-yellow-600 w-6 h-6" />
                    </div>
                  </div>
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
                <div className="flex items-center justify-center">
                  <div className="relative w-64 h-[520px] bg-black rounded-[2.5rem] shadow-[0_24px_60px_rgba(0,0,0,0.25)] border-[6px] border-black">
                    <div className="absolute inset-[10px] rounded-[2rem] bg-white flex items-center justify-center">
                      <div className="w-44 h-44 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center">
                        <div className="grid grid-cols-8 gap-1">
                          {Array.from({ length: 64 }).map((_, i) => (
                            <div key={i} className={`w-2 h-2 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-[6px] left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-2xl" />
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
              {[
                { name: 'Mike Chen', role: 'Small Business Owner', text: 'QRBee saved me hundreds on QR code services. The codes work perfectly and never expire. Exactly what I needed for my restaurant menu!' },
                { name: 'Sarah Williams', role: 'Event Coordinator', text: 'I use QRBee for all my events. Fast, reliable, and completely free. The bee theme is adorable too!' },
                { name: 'David Rodriguez', role: 'Teacher', text: 'Perfect for sharing classroom resources with students. No more broken links or expired codes. QRBee is a game-changer!' },
              ].map((t, i) => (
                <Card key={t.name} className={`border-2 border-yellow-200 shadow-lg ${i % 2 === 1 ? 'bg-yellow-50' : 'bg-white'}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-yellow-400/90 border-2 border-black rounded-full flex items-center justify-center text-black font-bold">
                        {t.name.split(' ').map(n => n[0]).slice(0,2).join('')}
                      </div>
                      <div>
                        <h4 className="text-black">{t.name}</h4>
                        <p className="text-sm text-gray-600">{t.role}</p>
                      </div>
                    </div>
                    <p className="text-gray-700">“{t.text}”</p>
                    <div className="flex text-yellow-400 mt-4">
                      {"⭐".repeat(5)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-12 md:py-20 lg:py-28 bg-gradient-to-br from-yellow-100 to-yellow-50">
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
                <CardHeader className="text-center pb-4">
                  <div className="mb-4 flex items-center justify-center">
                    <div className="h-14 w-14 rounded-2xl border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_10px_26px_rgba(250,204,21,0.45)] text-xl">🐝</div>
                  </div>
                  <CardTitle className="text-3xl text-black">Forever Free Plan</CardTitle>
                  <div className="text-5xl mt-4 text-black">
                    $0<span className="text-lg text-gray-600">/forever</span>
                  </div>
                  <CardDescription className="text-lg mt-2">
                    Everything you need, completely free
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    <Badge variant="secondary">No Expiry ✅</Badge>
                    <Badge variant="secondary">Unlimited ✅</Badge>
                  </div>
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
                  <div className="pt-4">
                    <Button 
                      size="lg" 
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-black shadow-[0_6px_18px_rgba(250,204,21,0.35)] hover:shadow-[0_10px_28px_rgba(250,204,21,0.5)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      Create Free QR 🐝
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-yellow-200 py-8 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 md:grid-cols-3 items-center">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <div className="h-9 w-9 rounded-full border-2 border-black bg-yellow-300 flex items-center justify-center shadow-[0_6px_18px_rgba(250,204,21,0.35)] text-black text-base">🐝</div>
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
