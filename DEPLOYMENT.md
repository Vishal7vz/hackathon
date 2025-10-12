# 🚀 Portfolio Deployment Guide

## 📋 **Running in VS Code**

### Step 1: Open Terminal in VS Code
1. Open VS Code
2. Press `Ctrl + `` (backtick) or go to `Terminal > New Terminal`
3. Navigate to your project folder: `cd portfolio2`

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: View Your Portfolio
- Open your browser and go to: `http://localhost:3000`
- Your portfolio will automatically reload when you make changes

## 🌐 **Deploying to Vercel**

### Method 1: Vercel CLI (Recommended)

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```

#### Step 3: Deploy from Project Directory
```bash
vercel
```

#### Step 4: Follow the Prompts
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No (for first deployment)
- **What's your project's name?** → vishal-portfolio (or your preferred name)
- **In which directory is your code located?** → ./
- **Want to override settings?** → No

#### Step 5: Production Deployment
```bash
vercel --prod
```

### Method 2: Vercel Dashboard (Web Interface)

#### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/Vishal7vz/portfolio.git
git push -u origin main
```

#### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

### Method 3: Direct Upload

#### Step 1: Build the Project
```bash
npm run build
```

#### Step 2: Upload to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Drag and drop your project folder
4. Vercel will automatically deploy

## 🔧 **Configuration Files**

### `vercel.json` - Vercel Configuration
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite"
}
```

### `package.json` - Scripts
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## 🌍 **Environment Variables (Optional)**

If you need environment variables:

### Create `.env` file:
```
VITE_APP_TITLE=Vishal Singh Portfolio
VITE_APP_DESCRIPTION=Software Developer Portfolio
```

### Add to Vercel Dashboard:
1. Go to your project settings
2. Click "Environment Variables"
3. Add your variables

## 📱 **Custom Domain (Optional)**

### Step 1: Add Domain in Vercel
1. Go to your project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain

### Step 2: Update DNS
- Point your domain's DNS to Vercel
- Vercel will provide the necessary records

## 🔄 **Automatic Deployments**

### GitHub Integration
- Every push to `main` branch = automatic deployment
- Pull requests = preview deployments
- Branch deployments for testing

## 🐛 **Troubleshooting**

### Common Issues:

#### 1. Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### 2. Vercel Deployment Issues
```bash
# Check build locally
npm run build
npm run preview
```

#### 3. Environment Variables
- Make sure to add `VITE_` prefix for client-side variables
- Check Vercel dashboard for correct variable names

## 📊 **Performance Optimization**

### 1. Image Optimization
- Use WebP format for images
- Compress images before upload
- Use appropriate sizes

### 2. Bundle Analysis
```bash
npm install --save-dev vite-bundle-analyzer
```

### 3. Lighthouse Score
- Aim for 90+ performance score
- Optimize images and fonts
- Minimize JavaScript bundle

## 🎯 **Final Checklist**

- [ ] Project runs locally (`npm run dev`)
- [ ] Build succeeds (`npm run build`)
- [ ] All images are optimized
- [ ] Environment variables set (if needed)
- [ ] Custom domain configured (if needed)
- [ ] Analytics added (if needed)

## 🚀 **Your Live Portfolio**

Once deployed, your portfolio will be available at:
- **Vercel URL**: `https://your-project-name.vercel.app`
- **Custom Domain**: `https://yourdomain.com` (if configured)

## 📞 **Support**

If you encounter any issues:
1. Check Vercel deployment logs
2. Test build locally first
3. Verify all dependencies are installed
4. Check for TypeScript/JavaScript errors

---

**Happy Deploying! 🎉**
