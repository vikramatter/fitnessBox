# 🎯 BackstagePass - Fitness Challenge UI

A beautiful, animated fitness challenge interface built with **React**, **Tailwind CSS**, and **Framer Motion**. Features smooth animations, theme switching, and a modern design perfect for fitness tracking apps.

![BackstagePass UI](https://img.shields.io/badge/React-19-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0055)

## ✨ Features

- 🎨 **Light/Dark Theme Toggle** - Smooth theme switching with persistent storage
- 🎉 **Confetti Animations** - Celebration effects on submission banner
- 🔒 **Locked Days UI** - Blur effect on locked days with smooth unlocking
- ✅ **Progress Tracking** - Visual day completion indicators
- 🎬 **Smooth Animations** - Framer Motion powered interactions
- 📱 **Responsive Design** - Desktop-first, mobile-friendly layout
- 🎯 **Modern UI** - Clean, minimalist design with Inter font
- ⚡ **Fast Performance** - Optimized React components

## 🖼️ Preview

**Live Demo:** [https://pass-design-kit.preview.emergentagent.com](https://pass-design-kit.preview.emergentagent.com)

### Light Mode
- White backgrounds with black text
- Mint green accent (#E6F6EB)
- Clean and modern look

### Dark Mode
- Dark backgrounds with white text
- Reversed color scheme
- Easy on the eyes

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Yarn** (v1.22 or higher) - [Install](https://classic.yarnpkg.com/en/docs/install)

### Installation

1. **Clone the repository** (or download the project)
   ```bash
   git clone <your-repo-url>
   cd backstagepass-ui
   ```

2. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   yarn install
   ```
   This will install all required packages including:
   - React 19
   - Tailwind CSS
   - Framer Motion
   - Lucide React (icons)
   - Canvas Confetti
   - Shadcn/UI components

4. **Start the development server**
   ```bash
   yarn start
   ```

5. **Open your browser**
   - The app will automatically open at: `http://localhost:3000`
   - If not, manually navigate to: `http://localhost:3000`

### Build for Production

To create an optimized production build:

```bash
yarn build
```

This creates a `build/` folder with optimized files ready for deployment.

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── TopBar.js           # Header with logo, theme toggle
│   │   ├── ChallengeHeader.js  # Day navigation header
│   │   ├── Sidebar.js          # Day selector with lock states
│   │   ├── SubmissionBanner.js # Celebration banner
│   │   ├── FeedCard.js         # Post card component
│   │   ├── ParticipantSection.js # Community section
│   │   └── ThemeToggle.js      # Light/dark mode switch
│   ├── data/
│   │   └── mockData.js         # Sample data for posts and days
│   ├── App.js                  # Main app component
│   ├── index.js                # Entry point
│   └── index.css               # Global styles + theme variables
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind configuration
└── README.md                   # This file
```

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|----------|
| React | 19.0.0 | UI framework |
| Tailwind CSS | 3.4.17 | Utility-first styling |
| Framer Motion | 12.34.2 | Animations |
| Lucide React | 0.507.0 | Icons |
| Canvas Confetti | 1.9.4 | Celebration effects |
| Shadcn/UI | Latest | Accessible components |
| Next Themes | 0.4.6 | Theme management |

## 🎨 Customization

### Change Colors

Edit `/frontend/src/index.css`:

```css
:root {
  --accent: 142 65% 92%;  /* Change this for different accent color */
  /* Mint green by default */
}
```

### Update Mock Data

Edit `/frontend/src/data/mockData.js`:

```javascript
export const days = [
  { id: 1, day: 1, isCompleted: true, isLocked: false },
  // Add more days...
];

export const posts = [
  {
    id: '1',
    author: 'Your Name',
    content: 'Your post content',
    // Add more fields...
  },
];
```

### Change Fonts

The project uses **Inter** from Google Fonts. To change:

1. Update the import in `/frontend/src/index.css`:
   ```css
   @import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap');
   ```

2. Update the font-family:
   ```css
   body {
     font-family: 'YourFont', sans-serif;
   }
   ```

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `yarn start` | Starts development server at localhost:3000 |
| `yarn build` | Creates production build in `build/` folder |
| `yarn test` | Runs test suite |

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel
   ```

3. **For production**
   ```bash
   vercel --prod
   ```

### Deploy to Netlify

1. **Build the project**
   ```bash
   yarn build
   ```

2. **Drag and drop** the `build/` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

## 🔧 Troubleshooting

### Port 3000 already in use

```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 yarn start
```

### Dependencies not installing

```bash
# Clear yarn cache
yarn cache clean

# Remove node_modules and reinstall
rm -rf node_modules yarn.lock
yarn install
```

### Build fails

```bash
# Clear build cache
rm -rf build

# Rebuild
yarn build
```

## 📝 Component Documentation

### TopBar Component
Displays logo, theme toggle, streak counter, notifications, and user avatar.

**Props:** None

### Sidebar Component
Shows 9 days with completion status and lock states.

**Props:**
- `days` (array): Array of day objects
- `currentDay` (number): Currently active day

### FeedCard Component
Displays a post with author info, content, image, likes, and comments.

**Props:**
- `post` (object): Post data
- `index` (number): Card index for stagger animation

### SubmissionBanner Component
Shows celebration banner with confetti animation.

**Props:** None

### ThemeToggle Component
Toggle button for switching between light and dark modes.

**Props:** None

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙋 Support

If you have questions or need help:
1. Check the troubleshooting section above
2. Review the component documentation
3. Check browser console for errors

## 🎯 Roadmap

- [ ] Add user authentication
- [ ] Connect to backend API
- [ ] Real-time notifications
- [ ] Social sharing features
- [ ] Progress analytics dashboard
- [ ] Mobile app version

## ⭐ Show Your Support

If you like this project, please give it a ⭐ on GitHub!

---

**Built with ❤️ using React and modern web technologies**

Happy coding! 🚀
