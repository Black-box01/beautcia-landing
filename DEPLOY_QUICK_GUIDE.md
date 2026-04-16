# 🚀 Quick cPanel Deployment - Beautcia Landing Page

## ⚡ Fast Track (5 Steps)

### 1️⃣ Build the Project
```bash
npm install
npm run build
```
✅ This creates an `out` folder with all static files

### 2️⃣ Login to cPanel
- Go to: `yourdomain.com/cpanel`
- Open **File Manager**
- Navigate to: `public_html` (or your domain folder)

### 3️⃣ Upload Files
- Delete old files (backup first!)
- Upload **contents** of the `out` folder (not the folder itself)
- Upload the `.htaccess` file from your project root

### 4️⃣ Verify
- Visit `yourdomain.com`
- Test all features

### 5️⃣ Done! 🎉

---

## 📁 What to Upload

From the `out` folder, upload:
- ✅ `index.html`
- ✅ `_next/` folder (entire folder)
- ✅ All other files/folders in `out/`

Plus from project root:
- ✅ `.htaccess` file

---

## 🔧 Common Issues

| Problem | Solution |
|---------|----------|
| 404 Error | Check `.htaccess` is uploaded |
| No CSS/JS | Verify `_next` folder uploaded |
| 500 Error | Check `.htaccess` syntax |
| Images broken | Clear browser cache |

---

## 📝 Update Site Later

```bash
# Make your code changes
npm run build

# Upload new files from `out` folder to cPanel
# Replace old files with new ones
```

---

## 📞 Need Help?

See full guide: `CPANEL_DEPLOYMENT.md`

---

**Project:** Beautcia Landing Page  
**Framework:** Next.js (Static Export)  
**Hosting:** cPanel
