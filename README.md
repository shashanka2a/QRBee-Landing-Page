# QRBee Landing Page

A beautiful, production-ready landing page for QRBee - the free QR code generator. Built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## Features

- 🐝 **Beautiful Design**: Modern, responsive design with bee-themed branding
- ⚡ **Fast Performance**: Built with Next.js 14 for optimal performance
- 📱 **Mobile First**: Fully responsive design that works on all devices
- 🎨 **Tailwind CSS**: Utility-first CSS framework for rapid styling
- 🔧 **TypeScript**: Full type safety and better developer experience
- 📦 **Static Export**: Ready for static hosting with `next export`
- 🚀 **Production Ready**: Optimized for production deployment

## Tech Stack

- **Framework**: Next.js 14
- **React**: 18.3.1
- **TypeScript**: 5.5.3
- **Styling**: Tailwind CSS 3.4.6
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Build Tool**: Next.js built-in bundler

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd qrbee-landing-page
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

1. Build the application:
```bash
npm run build
# or
yarn build
```

2. Export as static files:
```bash
npm run export
# or
yarn export
```

The static files will be generated in the `out` directory, ready for deployment to any static hosting service.

## Project Structure

```
├── pages/                 # Next.js pages
│   ├── _app.tsx          # App component wrapper
│   ├── _document.tsx     # Document HTML structure
│   └── index.tsx         # Home page
├── src/
│   ├── components/       # React components
│   │   ├── ui/          # Reusable UI components
│   │   └── figma/       # Custom components
│   └── styles/          # Global styles
├── public/              # Static assets
├── next.config.js       # Next.js configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration
```

## Deployment

This project is configured for static export and can be deployed to:

- **Vercel**: Zero-config deployment
- **Netlify**: Drag and drop the `out` folder
- **GitHub Pages**: Upload the `out` folder contents
- **AWS S3**: Upload the `out` folder contents
- **Any static hosting service**

## Customization

### Colors and Branding

The color scheme can be customized in `tailwind.config.js` and `src/styles/globals.css`.

### Content

Update the content in `pages/index.tsx` to match your brand and messaging.

### Components

All UI components are in `src/components/ui/` and can be customized as needed.

## License

This project is licensed under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Support

For support, please open an issue in the repository.