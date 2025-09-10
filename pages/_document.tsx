import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="QRBee - Free QR Code Generator. No expiry. No fees. Generate unlimited QR codes forever." />
        <meta name="keywords" content="QR code, generator, free, unlimited, no expiry" />
        <meta name="author" content="QRBee" />
        <meta property="og:title" content="QRBee - Free QR Code Generator" />
        <meta property="og:description" content="Generate unlimited QR codes for free. No expiry dates, no hidden fees. Always free, always reliable." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="QRBee - Free QR Code Generator" />
        <meta name="twitter:description" content="Generate unlimited QR codes for free. No expiry dates, no hidden fees." />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🐝</text></svg>" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
