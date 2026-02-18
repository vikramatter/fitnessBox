# BackstagePass UI

A modern, animated fitness challenge UI built with React, TypeScript, Tailwind CSS, Framer Motion, and Shadcn/UI.

## Features

- 🎨 **Beautiful Design**: Clean, modern interface with white/black theme and mint green accents
- 🌙 **Dark Mode**: Toggle between light and dark themes with smooth transitions
- ✨ **Smooth Animations**: Framer Motion powered animations throughout
- 🎉 **Confetti Effects**: Celebration animations on submission banner
- 🔒 **Locked States**: Sidebar days with blur effect for locked content
- 📱 **Responsive**: Desktop-first design that adapts to mobile

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Shadcn/UI** - Component library
- **Canvas Confetti** - Confetti effects
- **Lucide React** - Icons

## Getting Started

### Install dependencies

```bash
yarn install
```

### Run development server

```bash
yarn start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for production

```bash
yarn build
```

## Project Structure

```
src/
├── components/
│   ├── TopBar.tsx          # Header with logo, theme toggle, user info
│   ├── ChallengeHeader.tsx # Day navigation header
│   ├── Sidebar.tsx         # Day selector with locked/completed states
│   ├── SubmissionBanner.tsx # Celebration banner with confetti
│   ├── FeedCard.tsx        # Post card component
│   ├── ParticipantSection.tsx # Participant count section
│   └── ThemeToggle.tsx     # Light/dark mode toggle
├── data/
│   └── mockData.ts        # Mock data for posts and days
├── App.tsx               # Main app component
├── index.tsx            # Entry point
└── index.css            # Global styles and theme variables
```

## Design System

### Colors

- **Primary**: Black (#0a0a0a) / White (#ffffff)
- **Accent**: Mint Green (#E6F6EB)
- **Background**: White / Dark Gray

### Typography

- **Font**: Inter (Google Fonts)
- **Weight**: 400 (Regular)

### Animations

- Smooth transitions on all interactive elements
- Spring animations for toggles and scales
- Entrance animations with stagger effects
- Hover states with scale and color changes

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Vercel will auto-detect Create React App settings
4. Deploy!

### Build Command
```bash
yarn build
```

### Output Directory
```
build/
```

## Customization

### Theme Colors

Edit `/src/index.css` to customize the color scheme:

```css
:root {
  --accent: 142 65% 92%; /* Mint green */
  /* Add your custom colors */
}
```

### Mock Data

Edit `/src/data/mockData.ts` to customize posts, days, and participants.

## License

MIT
