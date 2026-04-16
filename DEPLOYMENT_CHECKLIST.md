# cPanel Deployment Checklist

Use this checklist to ensure successful deployment.

## Pre-Deployment

- [ ] All code changes are complete
- [ ] Test locally with `npm run dev`
- [ ] No console errors in browser
- [ ] All links work correctly
- [ ] Download buttons have correct URLs

## Build Process

- [ ] Run `npm install` (if dependencies changed)
- [ ] Run `npm run build`
- [ ] Check for build errors
- [ ] Verify `out` folder was created
- [ ] Check `out/index.html` exists

## cPanel Upload

- [ ] Login to cPanel successfully
- [ ] Open File Manager
- [ ] Navigate to correct domain folder
- [ ] Backup existing files (if needed)
- [ ] Delete old files from server
- [ ] Upload `out/index.html`
- [ ] Upload `out/_next/` folder (entire folder)
- [ ] Upload all other files from `out/`
- [ ] Upload `.htaccess` file
- [ ] Verify all files uploaded

## Post-Deployment Testing

- [ ] Visit `yourdomain.com`
- [ ] Homepage loads correctly
- [ ] All animations work
- [ ] All sections visible
- [ ] Download buttons work:
  - [ ] Play Store link opens correctly
  - [ ] App Store link opens correctly
- [ ] Mobile responsive design works
- [ ] No console errors (F12)
- [ ] Images load properly
- [ ] CSS styling applied
- [ ] All interactive elements work

## Performance Check

- [ ] Page loads within 3 seconds
- [ ] No 404 errors in network tab
- [ ] All assets loaded successfully
- [ ] Test on mobile device
- [ ] Test on different browsers

## SEO & Meta (Optional)

- [ ] Check page title in browser tab
- [ ] Verify meta description
- [ ] Test social sharing preview
- [ ] Check favicon loads

## Security

- [ ] `.htaccess` file is active
- [ ] Security headers working
- [ ] No sensitive data exposed
- [ ] HTTPS working (if SSL enabled)

## Documentation

- [ ] Save deployment date
- [ ] Note any custom configurations
- [ ] Keep backup of working version
- [ ] Update version number if tracking

---

## Deployment Info

**Date:** _______________
**Domain:** _______________
**cPanel Username:** _______________
**Notes:** _______________

---

## Next Deployment

When updating the site:
1. Make code changes
2. Run `npm run build`
3. Delete old files from cPanel
4. Upload new files from `out/` folder
5. Upload `.htaccess` (if changed)
6. Clear browser cache
7. Test everything
8. Check off this list again ✅

---

**Need Help?** See `CPANEL_DEPLOYMENT.md` for detailed instructions
