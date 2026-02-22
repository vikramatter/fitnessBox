# ⚡ QUICK START - BackstagePass UI

Get up and running in 3 minutes!

## 🎯 Prerequisites

- ✅ Node.js v18+ ([Download](https://nodejs.org/))
- ✅ Yarn package manager

**Install Yarn:**
```bash
npm install -g yarn
```

## 🚀 Start the App

### 1️⃣ Install Dependencies
```bash
cd frontend
yarn install
```
*Takes 1-2 minutes*

### 2️⃣ Start Development Server
```bash
yarn start
```
*App opens at http://localhost:3000*

### 3️⃣ View in Browser
The app should automatically open. If not, go to:
```
http://localhost:3000
```

## ✅ You Should See

- BackstagePass logo and theme toggle
- Sidebar with Days 1-9 (Day 1 active, others locked)
- "Your Submission" banner with confetti 🎉
- Feed posts with images
- Smooth animations on hover

## 🎨 Test It Out

- Click the **theme toggle** (sun/moon icon) → switches light/dark mode
- **Hover over Day 1** in sidebar → see animation
- **Refresh page** → see confetti animation
- **Scroll down** → see all feed cards

## 🛑 Stop the Server

Press `Ctrl + C` in terminal

## 📁 Quick File Reference

```
frontend/src/
├── App.js              → Main app
├── index.css           → Theme colors
├── data/mockData.js    → Edit posts/days here
└── components/         → All UI components
```

## 🎯 Next Steps

1. ✅ Explore the code in `src/`
2. ✅ Read full docs in `README.md`
3. ✅ Check `LOCAL_SETUP.md` for detailed guide
4. ✅ See `DEPLOYMENT.md` to deploy

## 🐛 Issues?

### Port already in use?
```bash
PORT=3001 yarn start
```

### Modules not found?
```bash
rm -rf node_modules
yarn install
```

---

**That's it!** 🎉 You're ready to code!

For more details: `README.md` | `LOCAL_SETUP.md`
