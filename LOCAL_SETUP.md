# 🚀 Local Setup Guide - BackstagePass UI

This guide will help you set up and run the BackstagePass UI project on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your computer:

### 1. Node.js (v18 or higher)

**Check if installed:**
```bash
node --version
```

**If not installed, download from:** https://nodejs.org/

**Recommended:** Use the LTS (Long Term Support) version.

### 2. Yarn Package Manager (v1.22 or higher)

**Check if installed:**
```bash
yarn --version
```

**If not installed:**
```bash
npm install -g yarn
```

## 📦 Installation Steps

### Step 1: Get the Project

If you have the project files, navigate to the project directory:

```bash
cd /path/to/backstagepass-project
```

### Step 2: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 3: Install Dependencies

This will install all required packages (React, Tailwind CSS, Framer Motion, etc.):

```bash
yarn install
```

**What this does:**
- Installs all packages listed in `package.json`
- Creates a `node_modules` folder with all dependencies
- Usually takes 1-3 minutes depending on internet speed

**Expected output:**
```
yarn install v1.22.22
[1/4] Resolving packages...
[2/4] Fetching packages...
[3/4] Linking dependencies...
[4/4] Building fresh packages...
success Saved lockfile.
Done in 45.23s.
```

### Step 4: Start the Development Server

```bash
yarn start
```

**What this does:**
- Starts the React development server
- Opens your default browser automatically
- Enables hot reload (changes auto-refresh)
- Runs on `http://localhost:3000`

**Expected output:**
```
Compiled successfully!

You can now view frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

### Step 5: View the Application

The app should automatically open in your browser at:
```
http://localhost:3000
```

If it doesn't open automatically, manually navigate to the URL above.

## ✅ Verify Installation

Once the app loads, you should see:

- ✅ BackstagePass logo in top left
- ✅ Theme toggle button (sun/moon icon)
- ✅ Sidebar with Day 1-9
- ✅ "Your Submission" banner with confetti
- ✅ Feed cards with posts
- ✅ All animations working smoothly

## 🎨 Testing Features

### Test Theme Toggle
1. Click the sun/moon toggle in the top bar
2. Page should smoothly transition between light and dark mode
3. Theme preference should persist on page refresh

### Test Sidebar
1. Observe Day 1 is active (highlighted)
2. Days 2-9 should be locked with padlock icons
3. Locked days should have a blur effect
4. Hover over unlocked day to see animation

### Test Confetti
1. Refresh the page
2. Watch confetti animation on "Your Submission" banner

## 🛠️ Common Issues & Solutions

### Issue 1: Port 3000 Already in Use

**Error:**
```
Something is already running on port 3000
```

**Solution 1 - Use Different Port:**
```bash
PORT=3001 yarn start
```

**Solution 2 - Kill Process on Port 3000:**

**On Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

**On Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

### Issue 2: Module Not Found

**Error:**
```
Module not found: Can't resolve 'xyz'
```

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
yarn install
```

### Issue 3: yarn command not found

**Error:**
```
bash: yarn: command not found
```

**Solution:**
```bash
npm install -g yarn
```

### Issue 4: Blank Page / White Screen

**Solution:**
1. Check browser console for errors (F12)
2. Clear browser cache (Ctrl/Cmd + Shift + R)
3. Try incognito/private mode
4. Check if JavaScript is enabled

### Issue 5: Slow Installation

**If `yarn install` is very slow:**
```bash
# Clear yarn cache
yarn cache clean

# Try again
yarn install
```

## 📁 Project Structure Overview

```
frontend/
├── node_modules/          # Dependencies (auto-generated)
├── public/
│   └── index.html        # HTML template
├── src/
│   ├── components/       # React components
│   ├── data/            # Mock data
│   ├── App.js           # Main app
│   ├── index.js         # Entry point
│   └── index.css        # Global styles
├── package.json         # Dependencies list
├── tailwind.config.js   # Tailwind settings
└── README.md           # Documentation
```

## 🔄 Making Changes

The project has **hot reload** enabled:

1. Edit any file in `src/`
2. Save the file
3. Browser automatically refreshes
4. See changes instantly

**Try it:**
- Edit `src/data/mockData.js` to change post content
- Edit `src/index.css` to change colors
- Edit components to modify UI

## 🏗️ Building for Production

When ready to deploy:

```bash
yarn build
```

**What this does:**
- Creates optimized production build
- Outputs to `build/` folder
- Minifies code
- Optimizes images
- Ready for deployment

**Output:**
```
Creating an optimized production build...
Compiled successfully.

File sizes after gzip:

  50.23 KB  build/static/js/main.abc123.js
  2.14 KB   build/static/css/main.def456.css

The build folder is ready to be deployed.
```

## 📝 Development Workflow

### Typical Development Session

```bash
# 1. Start your day
cd frontend
yarn start

# 2. Make changes in your editor
# Files are in src/ folder

# 3. Changes auto-reload in browser
# No need to restart

# 4. When done, press Ctrl+C to stop server
```

### Before Committing Changes

```bash
# Test build
yarn build

# Make sure no errors
```

## 🎯 Next Steps

Now that you have the project running locally:

1. **Explore the Code**
   - Check out components in `src/components/`
   - Modify mock data in `src/data/mockData.js`
   - Experiment with styles in `src/index.css`

2. **Customize the Design**
   - Change colors in Tailwind config
   - Update fonts in `index.css`
   - Modify component styles

3. **Add Features**
   - Create new components
   - Add more pages
   - Integrate with a backend API

4. **Deploy Your App**
   - See `/DEPLOYMENT.md` for deployment guides
   - Deploy to Vercel, Netlify, or your choice

## 📞 Getting Help

If you encounter issues:

1. **Check this guide** for common solutions
2. **Check browser console** (F12) for error messages
3. **Review logs** in terminal where `yarn start` is running
4. **Google the error message** - usually finds solutions
5. **Check package versions** - make sure Node.js v18+

## 🔑 Key Commands Reference

| Command | What it does |
|---------|--------------|
| `yarn install` | Install all dependencies |
| `yarn start` | Start development server |
| `yarn build` | Create production build |
| `Ctrl + C` | Stop the development server |
| `yarn cache clean` | Clear yarn cache |

## ✨ Tips for Development

1. **Keep terminal open** - See real-time logs and errors
2. **Use browser DevTools** - Inspect elements, check console
3. **Hot reload is your friend** - Changes apply instantly
4. **Save frequently** - Changes only apply after save
5. **Check console** - Both browser and terminal for errors

## 🎉 Success!

If you can see the BackstagePass UI in your browser with all features working, you're all set! Happy coding! 🚀

---

**Need more help?** Check out:
- Main README.md for feature documentation
- DEPLOYMENT.md for deployment instructions
- Individual component files for code examples
