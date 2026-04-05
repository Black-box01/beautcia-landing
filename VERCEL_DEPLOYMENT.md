# Vercel Deployment Guide for Beautcia Landing Page

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **Git Repository**: Push your code to GitHub, GitLab, or Bitbucket
3. **Node.js**: Ensure you have Node.js 18+ installed locally

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Connect Git Repository**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your Git repository
   - Select the `beautcia-landing` folder as the root directory

2. **Configure Project**
   - Framework Preset: **Next.js** (auto-detected)
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)

3. **Environment Variables**
   - No environment variables required for the landing page
   - Click "Deploy"

4. **Wait for Deployment**
   - Vercel will automatically build and deploy your site
   - You'll receive a unique URL (e.g., `beautcia-landing.vercel.app`)

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   cd beautcia-landing
   vercel
   ```

4. **Follow Prompts**
   - Set up and deploy? **Y**
   - Which scope? (Select your account)
   - Link to existing project? **N** (for first deployment)
   - Project name: `beautcia-landing`
   - Directory: `./`
   - Override settings? **N** (uses vercel.json)

5. **Production Deployment**
   ```bash
   vercel --prod
   ```

## Configuration Files

### vercel.json
The project includes a `vercel.json` file with:
- **Build configuration**: Automatic Next.js detection
- **Security headers**: XSS protection, clickjacking prevention
- **Cache headers**: Optimized caching for static assets (images, carousel)
- **Rewrites**: SPA routing support

### next.config.ts
Standard Next.js configuration, ready for Vercel deployment.

## Post-Deployment

### Custom Domain (Optional)

1. Go to your project on Vercel Dashboard
2. Navigate to **Settings > Domains**
3. Add your custom domain (e.g., `beautcia.com`)
4. Configure DNS records as instructed by Vercel

### Environment Variables (If Needed)

If you add features requiring environment variables:

1. Go to **Settings > Environment Variables**
2. Add variables for each environment:
   - Production
   - Preview
   - Development

### Monitoring & Analytics

1. **Vercel Analytics**: Enable in dashboard for performance insights
2. **Speed Insights**: Monitor Core Web Vitals
3. **Logs**: View build and runtime logs in dashboard

## Troubleshooting

### Build Fails

1. **Check Build Logs**
   - View detailed error messages in Vercel dashboard
   - Run `npm run build` locally to reproduce

2. **Common Issues**
   - Missing dependencies: Run `npm install`
   - TypeScript errors: Fix type issues
   - Memory limits: Optimize images, reduce bundle size

### Images Not Loading

1. **Check Public Folder**
   - Ensure images are in `/public` folder
   - Verify file paths are correct (case-sensitive)

2. **Clear Cache**
   - Hard refresh browser (Ctrl+Shift+R)
   - Clear Vercel build cache in dashboard

### 404 Errors

1. **Check Routing**
   - Verify all pages exist in `/app` directory
   - Check `vercel.json` rewrites configuration

2. **Client-Side Navigation**
   - Use Next.js `<Link>` component for internal links
   - Avoid full page reloads

## Optimization Tips

### Performance

1. **Image Optimization**
   - Use WebP format when possible
   - Compress images before uploading
   - Current carousel images are cached for 1 year

2. **Bundle Size**
   - Monitor bundle analyzer: `npm run build -- --analyze`
   - Lazy load components when needed

3. **Caching Strategy**
   - Static assets cached for 1 year
   - HTML pages use Next.js default caching

### SEO

1. **Metadata**
   - Update `app/layout.tsx` with proper meta tags
   - Add Open Graph tags for social sharing

2. **Sitemap**
   - Generate sitemap.xml if needed
   - Submit to search engines

## Continuous Deployment

Vercel automatically deploys on every push to connected branches:

- **Main/Master Branch**: Deploys to production
- **Other Branches**: Creates preview deployments
- **Pull Requests**: Generates preview URLs for review

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Community**: [Vercel Discord](https://vercel.community/)

## Quick Commands Reference

```bash
# Local Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Vercel CLI
vercel               # Deploy to preview
vercel --prod        # Deploy to production
vercel ls            # List deployments
vercel logs          # View deployment logs
```

## Notes

- The landing page is a **static site** with no backend dependencies
- All assets are served from the `/public` folder
- No database or API connections required
- Perfect for Vercel's edge network deployment
