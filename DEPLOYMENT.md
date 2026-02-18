# 🚀 Deployment Guide - BackstagePass UI

## Quick Deploy to Vercel

### Option 1: Deploy from GitHub (Recommended)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - BackstagePass UI"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/backstagepass-ui.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the Create React App setup
   - Click "Deploy"

### Option 2: Deploy with Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Navigate to frontend directory**
   ```bash
   cd /app/frontend
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   
4. **For production deployment**
   ```bash
   vercel --prod
   ```

## Build Settings

The `vercel.json` file in `/app/frontend` contains all necessary configuration:

```json
{
  "version": 2,
  "buildCommand": "yarn build",
  "outputDirectory": "build",
  "devCommand": "yarn start",
  "cleanUrls": true,
  "trailingSlash": false,
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## Environment Variables

No environment variables are required for this frontend-only deployment.

## Build Command

```bash
yarn build
```

## Output Directory

```
build/
```

## Post-Deployment Checklist

- [ ] Test light/dark theme toggle
- [ ] Verify all animations work smoothly
- [ ] Check confetti animation on submission banner
- [ ] Test sidebar interactions (locked/unlocked states)
- [ ] Verify responsive design on mobile
- [ ] Check all images load correctly

## Custom Domain Setup

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## Performance Optimizations

The app is already optimized with:
- ✅ Lazy loading images
- ✅ Code splitting
- ✅ Minified production build
- ✅ Optimized animations
- ✅ Efficient re-renders

## Troubleshooting

### Build Fails
- Ensure all dependencies are in `package.json`
- Run `yarn install` locally to verify
- Check Node.js version (v18+ recommended)

### Blank Page After Deploy
- Clear browser cache
- Check browser console for errors
- Verify build completed successfully in Vercel logs

### Theme Not Persisting
- Ensure localStorage is enabled in browser
- Check browser privacy settings

## Monitoring

Vercel provides:
- Real-time error tracking
- Performance analytics
- Deployment logs
- Automatic HTTPS

## Updates

To deploy updates:
```bash
git add .
git commit -m "Update description"
git push
```

Vercel will automatically rebuild and deploy!

---

**Live Preview:** https://pass-design-kit.preview.emergentagent.com
**Tech Stack:** React, TypeScript, Tailwind CSS, Framer Motion, Shadcn/UI
