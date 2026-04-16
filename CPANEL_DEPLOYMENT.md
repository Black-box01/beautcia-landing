# cPanel Deployment Guide for Beautcia Landing Page

## Prerequisites
- Node.js installed on your local machine (v18 or higher)
- cPanel hosting account with File Manager access
- Domain name configured

## Step 1: Build the Project Locally

### 1.1 Open your terminal in the project directory
```bash
cd c:\Users\Black-Box\Documents\builds\beautcia-landing
```

### 1.2 Install dependencies (if not already done)
```bash
npm install
```

### 1.3 Build the static site
```bash
npm run build
```

This will create an `out` folder containing all the static files.

## Step 2: Prepare Files for Upload

After running `npm run build`, you'll find a folder called `out` in your project directory. This folder contains:
- `index.html` - Your main page
- `_next/` - Static assets (JS, CSS, images)
- `public/` files - Images and other public assets

## Step 3: Upload to cPanel

### 3.1 Login to cPanel
- Go to your hosting control panel (usually `yourdomain.com/cpanel`)
- Enter your credentials

### 3.2 Access File Manager
- In cPanel, find and click on **File Manager**
- Navigate to your domain's public folder:
  - For primary domain: `public_html`
  - For addon domain: `public_html/yourdomain.com`

### 3.3 Clean existing files (if any)
- Delete existing files in the public folder (backup first if needed)
- Make sure the folder is empty

### 3.4 Upload the build files
1. Click **Upload** button in File Manager
2. Navigate to your project's `out` folder
3. Select **ALL files and folders** inside the `out` folder:
   - `index.html`
   - `_next/` folder
   - Any other files/folders
4. Upload them to the public folder

**IMPORTANT:** Upload the **contents** of the `out` folder, not the `out` folder itself.

## Step 4: Create .htaccess File

In the same public folder where you uploaded the files:

1. Click **+ File** to create a new file
2. Name it: `.htaccess` (note the dot at the beginning)
3. Edit the file and add this content:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  
  # Redirect trailing slashes if not a directory
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} (.+)/$
  RewriteRule ^ %1 [L,R=301]
  
  # Serve index.html for all routes
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !^/_next/
  RewriteRule ^(.*)$ /index.html [L]
</IfModule>

# Enable compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html
  AddOutputFilterByType DEFLATE text/css
  AddOutputFilterByType DEFLATE application/javascript
  AddOutputFilterByType DEFLATE application/json
</IfModule>

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

4. Save the file

## Step 5: Verify Deployment

### 5.1 Visit your website
- Open your browser and go to `yourdomain.com`
- The site should load correctly

### 5.2 Test all features
- Check if all animations work
- Test all buttons and links
- Verify the download buttons navigate to app stores
- Check responsive design on mobile

## Troubleshooting

### Issue: Site shows 404 errors
**Solution:** Make sure the `.htaccess` file is uploaded and configured correctly

### Issue: Images not loading
**Solution:** 
- Check that the `_next` folder was uploaded
- Verify file paths are correct

### Issue: CSS/JS not loading
**Solution:**
- Clear browser cache
- Check that `_next/static` folder exists in your upload

### Issue: 500 Internal Server Error
**Solution:**
- Check `.htaccess` syntax
- Ensure mod_rewrite is enabled on your server (contact hosting support)

## Rebuilding and Updating

When you make changes to your code:

1. Make your code changes
2. Run: `npm run build`
3. Delete old files from cPanel
4. Upload new files from the `out` folder
5. Clear browser cache and test

## Quick Commands Reference

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview build locally (optional)
npx serve out

# Clean build (if issues occur)
rm -rf out .next
npm run build
```

## File Structure After Build

```
out/
├── index.html
├── _next/
│   ├── static/
│   │   ├── css/
│   │   ├── js/
│   │   └── media/
│   └── ...
└── [other files from public folder]
```

## Support

If you encounter issues:
1. Check the browser console for errors (F12)
2. Verify all files were uploaded
3. Contact your hosting provider to ensure:
   - Node.js is not required (we're using static export)
   - mod_rewrite is enabled
   - .htaccess is supported

---

**Last Updated:** April 16, 2026
**Project:** Beautcia Landing Page
**Framework:** Next.js 16.2.1 (Static Export)
