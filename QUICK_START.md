# 🚀 Quick Start - Deploy to Vercel

Get your Beautcia Landing Page live on Vercel in under 5 minutes!

## Prerequisites

- ✅ Git repository (GitHub, GitLab, or Bitbucket)
- ✅ Vercel account (free at [vercel.com](https://vercel.com))
- ✅ Code pushed to remote repository

## Option 1: Deploy via Dashboard (Easiest) ⭐

### Step 1: Import Project
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your repository
4. If monorepo, set root directory to `beautcia-landing`

### Step 2: Configure (Auto-detected)
Vercel will automatically detect:
- **Framework**: Next.js ✓
- **Build Command**: `npm run build` ✓
- **Output Directory**: `.next` ✓
- **Install Command**: `npm install` ✓

### Step 3: Deploy
1. Click **"Deploy"** button
2. Wait 2-5 minutes for build
3. Your site is live! 🎉

You'll get a URL like: `https://beautcia-landing.vercel.app`

---

## Option 2: Deploy via CLI

### Install Vercel CLI
```bash
npm install -g vercel
```

### Login
```bash
vercel login
```

### Deploy
```bash
cd beautcia-landing
vercel
```

Follow the prompts (accept defaults). For production:
```bash
vercel --prod
```

---

## Verify Deployment

Visit your Vercel URL and check:
- ✅ Homepage loads correctly
- ✅ Logo displays in white rounded container
- ✅ 3D carousel animates smoothly
- ✅ All sections render properly
- ✅ Mobile responsive design works

---

## Custom Domain (Optional)

1. Go to **Project Settings > Domains**
2. Add your domain (e.g., `beautcia.com`)
3. Follow DNS configuration instructions
4. Wait for SSL certificate (automatic)

---

## Troubleshooting

### Build Fails?
```bash
# Test locally first
npm run build
```

### Images Not Showing?
- Check files exist in `/public` folder
- Verify paths are case-sensitive
- Clear browser cache (Ctrl+Shift+R)

### Need Help?
- See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed guide
- See [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) for complete checklist

---

## Continuous Deployment

Once connected, Vercel automatically deploys:
- **Push to main branch** → Production deployment
- **Push to other branches** → Preview deployment
- **Pull requests** → Preview URL for review

No manual deployment needed! 🎊

---

**That's it! Your landing page is now live!** 🚀
