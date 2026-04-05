# Beautcia Landing Page

A modern, glassmorphic landing page for Beautcia - The Digital Infrastructure for Beauty Services. Built with Next.js 16, React 19, Tailwind CSS v4, and Framer Motion.

## Features

- 🎨 **Glassmorphic Design**: Modern UI with frosted glass effects
- ✨ **3D Carousel**: Animated hero section with smooth transitions
- 📱 **Fully Responsive**: Optimized for all device sizes
- 🚀 **Performance**: Optimized for speed and SEO
- 🎭 **Animations**: Smooth Framer Motion animations throughout

## Getting Started

First, run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Project Structure

```
beautcia-landing/
├── app/              # Next.js App Router pages
├── components/       # Reusable React components
│   ├── ui/          # Base UI components (Button, Card, etc.)
│   └── ...          # Section components (Hero, Features, etc.)
├── lib/             # Utilities and constants
├── public/          # Static assets (images, logo)
│   ├── carousel/    # Hero carousel images
│   └── logo.png     # Application logo
└── vercel.json      # Vercel deployment configuration
```

## Tech Stack

- **Framework**: Next.js 16.2.1
- **React**: 19.2.4
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion 12.38.0
- **Icons**: Lucide React
- **Language**: TypeScript 5

## Deploy on Vercel

The project is configured for seamless Vercel deployment. See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed instructions.

### Quick Deploy

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Click "Deploy"

Or use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Environment Variables

No environment variables are required for the landing page. All configuration is handled in `vercel.json`.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.
