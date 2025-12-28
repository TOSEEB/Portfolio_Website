# Deploy Your Portfolio to Netlify - Step by Step Guide

## Prerequisites
- Your portfolio code is ready
- You have a GitHub account
- Your code is pushed to a GitHub repository (or you're ready to create one)

---

## Method 1: Deploy via GitHub (Recommended)

### Step 1: Push Your Code to GitHub

1. **Create a GitHub Repository** (if you haven't already):
   - Go to [github.com](https://github.com)
   - Click the "+" icon in the top right → "New repository"
   - Name it (e.g., "portfolio-website")
   - Choose Public or Private
   - **Don't** initialize with README (you already have files)
   - Click "Create repository"

2. **Push Your Code to GitHub**:
   ```bash
   # If you haven't initialized git yet
   git init
   git add .
   git commit -m "Initial commit - Portfolio website"
   
   # Add your GitHub repository as remote
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   
   # Push to GitHub
   git branch -M main
   git push -u origin main
   ```

### Step 2: Deploy to Netlify

1. **Sign Up/Login to Netlify**:
   - Go to [netlify.com](https://www.netlify.com)
   - Click "Sign up" or "Log in"
   - Choose "Sign up with GitHub" (easiest option)

2. **Create New Site**:
   - Once logged in, click "Add new site" → "Import an existing project"
   - Click "Deploy with GitHub"
   - Authorize Netlify to access your GitHub account if prompted

3. **Select Your Repository**:
   - Find and select your portfolio repository
   - Click on it

4. **Configure Build Settings**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - Netlify should auto-detect these for Vite projects, but verify:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

5. **Wait for Deployment**:
   - Netlify will build your site (takes 1-3 minutes)
   - You'll see build logs in real-time
   - Once complete, you'll get a URL like: `https://random-name-123.netlify.app`

### Step 3: Configure Environment Variables (For EmailJS)

1. **Go to Site Settings**:
   - In your Netlify dashboard, click on your site
   - Go to "Site settings" → "Environment variables"

2. **Add Your EmailJS Variables**:
   - Click "Add variable"
   - Add each variable:
     - `VITE_EMAILJS_SERVICE_ID` = your service ID
     - `VITE_EMAILJS_TEMPLATE_ID` = your template ID
     - `VITE_EMAILJS_PUBLIC_KEY` = your public key
     - `VITE_YOUR_EMAIL` = toseebbeg02@gmail.com

3. **Redeploy**:
   - After adding variables, go to "Deploys" tab
   - Click "Trigger deploy" → "Clear cache and deploy site"

### Step 4: Customize Your Domain (Optional)

1. **Go to Domain Settings**:
   - In your site dashboard, click "Domain settings"

2. **Add Custom Domain**:
   - Click "Add custom domain"
   - Enter your domain (e.g., `toseebbeg.com`)
   - Follow Netlify's DNS configuration instructions

3. **Or Use Netlify Subdomain**:
   - Click "Options" next to your auto-generated domain
   - Click "Edit site name"
   - Change to something like `toseebbeg-portfolio`
   - Your URL will be: `https://toseebbeg-portfolio.netlify.app`

---

## Method 2: Deploy via Netlify CLI (Alternative)

### Step 1: Install Netlify CLI

```bash
npm install -g netlify-cli
```

### Step 2: Build Your Site

```bash
npm run build
```

### Step 3: Deploy

```bash
# Login to Netlify
netlify login

# Initialize and deploy
netlify init
# Follow the prompts:
# - Create & configure a new site
# - Choose your team
# - Site name (or leave blank for auto-generated)

# Deploy
netlify deploy --prod
```

---

## Important Notes

### ✅ Before Deploying:

1. **Test Locally**:
   ```bash
   npm run build
   npm run preview
   ```
   - Visit the preview URL and test everything works

2. **Check Your `.env` File**:
   - Make sure you've set up EmailJS variables (they'll need to be added in Netlify dashboard)

3. **Verify All Links**:
   - Test all GitHub links
   - Test all project demo links
   - Test resume download

### 🔧 Common Issues & Solutions:

1. **Build Fails**:
   - Check build logs in Netlify dashboard
   - Make sure all dependencies are in `package.json`
   - Ensure Node version is compatible (Netlify uses Node 18 by default)

2. **Images Not Loading**:
   - Make sure images are in the `public` folder
   - Use paths starting with `/` (e.g., `/chat_app.jpg`)

3. **EmailJS Not Working**:
   - Verify environment variables are set in Netlify
   - Make sure variable names start with `VITE_`
   - Redeploy after adding variables

4. **Resume Not Downloading**:
   - Verify `Toseeb_beg.pdf` is in the `public` folder
   - Check the file path in Hero.jsx matches exactly

### 📝 Post-Deployment Checklist:

- [ ] Test all navigation links
- [ ] Test resume download
- [ ] Test contact form (if EmailJS is set up)
- [ ] Test all project links (GitHub & Live Demo)
- [ ] Test on mobile devices
- [ ] Check all images load correctly
- [ ] Verify social media links work

---

## Quick Deploy Commands Reference

```bash
# Build locally to test
npm run build
npm run preview

# Deploy to Netlify (if using CLI)
netlify deploy --prod

# View deployment logs
netlify logs
```

---

## Need Help?

- **Netlify Docs**: [docs.netlify.com](https://docs.netlify.com)
- **Netlify Support**: Available in dashboard
- **Build Logs**: Check in Netlify dashboard → Deploys → Click on a deploy

---

**Your site will be live at**: `https://your-site-name.netlify.app` 🚀

