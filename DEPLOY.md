# 🚀 Website Deployment Guide

## Quick Deployment Steps (Terminal Commands)

### Step 1: Open New Terminal
1. Press `Win + R`
2. Type `cmd`
3. Press Enter

### Step 2: Go to Project Folder
```bash
cd "c:\Users\pc\Desktop\Freelancer Marketplace"
```

### Step 3: Deploy Options (Choose One)

#### 🔵 Option A: Deploy to Netlify (Easiest - Free)
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy website
netlify deploy --prod
```

#### 🟢 Option B: Deploy to Vercel (Free)
```bash
# Install Vercel CLI
npm install -g vercel

# Login and deploy
vercel login
vercel --prod
```

#### 🟣 Option C: Deploy to GitHub Pages (Free)
```bash
# Initialize Git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote repository (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push
git push -u origin main

# Enable GitHub Pages in repository settings
```

#### 🟠 Option D: Traditional Web Hosting (cPanel/FTP)
```bash
# Zip the website files first
powershell Compress-Archive -Path * -DestinationPath freelancer-marketplace.zip

# Then upload via FTP or cPanel File Manager
```

---

## 📋 Files to Deploy

Your website consists of these files:
- `index.html` - Main page
- `script.js` - JavaScript functionality
- `styles.css` - Styling
- `api/` - PHP backend folder
- `database.sql` - Database structure

---

## ⚡ Quick Start (Local Testing)

```bash
# Navigate to folder
cd "c:\Users\pc\Desktop\Freelancer Marketplace"

# Start PHP server
php -S localhost:8000

# Open browser: http://localhost:8000
```

---

## 🌐 Live Deployment Steps

1. **Buy hosting** (Hostinger, Bluehost, SiteGround)
2. **Upload files** via FTP or File Manager
3. **Create MySQL database** in hosting panel
4. **Import** `database.sql` to live database
5. **Update** `config.php` with live database credentials
6. **Done!** Website is live

---

## 💬 Which option do you want to use?
- Reply **1** for Netlify
- Reply **2** for Vercel
- Reply **3** for GitHub Pages
- Reply **4** for Traditional Hosting
