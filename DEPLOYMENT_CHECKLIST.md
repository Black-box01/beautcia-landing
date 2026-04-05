# Deployment Checklist for Beautcia Landing Page

## Pre-Deployment Checks

### ✅ Code Quality
- [ ] Run `npm run build` locally - should complete without errors
- [ ] Run `npm run lint` - should have no critical errors
- [ ] Test all pages locally at http://localhost:3000
- [ ] Verify 3D carousel animations work smoothly
- [ ] Check responsive design on different screen sizes

### ✅ Assets
- [ ] Verify `/public/logo.png` exists and displays correctly
- [ ] Verify `/public/carousel/` contains all 5 images (1.png - 5.png)
- [ ] Check image file sizes (optimize if > 500KB each)
- [ ] Test logo appears in white rounded container with shadow

### ✅ Configuration Files
- [ ] `vercel.json` exists in project root
- [ ] `package.json` has correct scripts (build, start, dev)
- [ ] `.gitignore` includes `.next/`, `node_modules/`, `.vercel/`
- [ ] `next.config.ts` is present and valid

### ✅ Git Repository
- [ ] All changes committed to Git
- [ ] Push latest code to remote repository (GitHub/GitLab/Bitbucket)
- [ ] No sensitive data or API keys in code
- [ ] `.env` files are in `.gitignore`

## Vercel Deployment Steps

### Option 1: Dashboard Deployment (Recommended for First Time)

1. **Login to Vercel**
   - [ ] Go to [vercel.com](https://vercel.com)
   - [ ] Sign in with your account

2. **Import Project**
   - [ ] Click "Add New Project"
   - [ ] Import your Git repository
   - [ ] Select `beautcia-landing` as root directory (if monorepo)

3. **Configure Build Settings**
   - [ ] Framework Preset: Next.js (should auto-detect)
   - [ ] Build Command: `npm run build`
   - [ ] Output Directory: `.next`
   - [ ] Install Command: `npm install`

4. **Environment Variables**
   - [ ] No environment variables needed (leave empty)

5. **Deploy**
   - [ ] Click "Deploy"
   - [ ] Wait for build to complete (~2-5 minutes)
   - [ ] Check deployment logs for any warnings

6. **Verify Deployment**
   - [ ] Visit the provided Vercel URL
   - [ ] Test all sections load correctly
   - [ ] Verify images display properly
   - [ ] Check animations work on production
   - [ ] Test on mobile devices

### Option 2: CLI Deployment

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy to Preview**
   ```bash
   cd beautcia-landing
   vercel
   ```
   - [ ] Follow prompts (accept defaults)
   - [ ] Note the preview URL

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```
   - [ ] Wait for deployment
   - [ ] Test production URL

## Post-Deployment Verification

### ✅ Functionality Tests
- [ ] Homepage loads without errors
- [ ] Hero section displays with logo and carousel
- [ ] All navigation links work
- [ ] Buttons are clickable and styled correctly
- [ ] Social proof badges display properly
- [ ] All sections render (Features, How It Works, Testimonials, FAQ, CTA, Footer)

### ✅ Performance Tests
- [ ] Page loads in under 3 seconds
- [ ] Images load quickly (check Network tab)
- [ ] No console errors in browser
- [ ] Animations run smoothly (60fps)

### ✅ SEO & Metadata
- [ ] Page title is set correctly
- [ ] Meta description is present
- [ ] Open Graph tags work (test with social media preview tools)
- [ ] Favicon displays in browser tab

### ✅ Cross-Browser Testing
- [ ] Chrome/Edge - works correctly
- [ ] Firefox - works correctly
- [ ] Safari - works correctly
- [ ] Mobile browsers - responsive and functional

## Optional: Custom Domain Setup

1. **Add Domain in Vercel**
   - [ ] Go to Project Settings > Domains
   - [ ] Add your domain (e.g., `beautcia.com`)
   - [ ] Choose redirect configuration

2. **Configure DNS**
   - [ ] Add A record pointing to Vercel's IP
   - [ ] Add CNAME for www subdomain
   - [ ] Wait for DNS propagation (up to 48 hours)

3. **SSL Certificate**
   - [ ] Vercel automatically provisions SSL
   - [ ] Verify HTTPS works
   - [ ] Check certificate is valid

## Monitoring & Maintenance

### After Deployment
- [ ] Enable Vercel Analytics (optional)
- [ ] Set up Speed Insights (optional)
- [ ] Monitor deployment logs for errors
- [ ] Check Core Web Vitals in Vercel dashboard

### Continuous Deployment
- [ ] Verify automatic deployments on git push
- [ ] Test preview deployments for pull requests
- [ ] Set up branch protection rules (optional)

## Troubleshooting Common Issues

### Build Fails
```bash
# Try building locally first
npm run build

# Check for TypeScript errors
npx tsc --noEmit

# Clear cache and rebuild
rm -rf .next
npm run build
```

### Images Not Loading
- Check file paths are case-sensitive
- Verify images exist in `/public` folder
- Clear browser cache (Ctrl+Shift+R)
- Check Vercel build logs for asset errors

### 404 Errors
- Verify all pages exist in `/app` directory
- Check `vercel.json` rewrites configuration
- Ensure routing uses Next.js conventions

### Slow Performance
- Optimize image sizes (use WebP if possible)
- Check bundle size: `npm run build -- --analyze`
- Enable Vercel's Edge Network caching
- Review network waterfall in DevTools

## Success Criteria

Your deployment is successful when:
- ✅ Site loads without errors on Vercel URL
- ✅ All images and animations work correctly
- ✅ Performance scores are good (Lighthouse > 90)
- ✅ Mobile responsiveness is perfect
- ✅ No console errors or warnings
- ✅ Custom domain works (if configured)

## Support Resources

- **Vercel Documentation**: https://vercel.com/docs
- **Next.js Deployment Guide**: https://nextjs.org/docs/app/building-your-application/deploying
- **Vercel Community**: https://vercel.community
- **Project Issues**: Check VERCEL_DEPLOYMENT.md for detailed troubleshooting

---

**Last Updated**: April 4, 2026
**Project**: Beautcia Landing Page
**Version**: 1.0.0
