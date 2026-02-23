# @backstagepass/ui

A React component library for BackstagePass fitness challenge applications.

## 📦 Installation

### For Development (Local)

The library is currently linked locally using file protocol:

```bash
cd frontend
yarn add file:../backstagepass-ui
```

### For Production (npm Registry)

Once published to npm:

```bash
yarn add @backstagepass/ui
# or
npm install @backstagepass/ui
```

## 🚀 Usage

### Import Components

```javascript
import { 
  TopBar, 
  ChallengeHeader, 
  Sidebar, 
  SubmissionBanner,
  FeedCard,
  ParticipantSection,
  ThemeToggle
} from '@backstagepass/ui';
```

### Example

```javascript
import React from 'react';
import { TopBar, Sidebar } from '@backstagepass/ui';

function App() {
  const days = [
    { id: 1, day: 1, isCompleted: true, isLocked: false },
    { id: 2, day: 2, isCompleted: false, isLocked: true },
  ];

  return (
    <div>
      <TopBar />
      <Sidebar days={days} currentDay={1} />
    </div>
  );
}
```

## 📚 Components

### TopBar

Displays the main header with logo, theme toggle, streak counter, notifications, and user avatar.

**Props:** None

```javascript
<TopBar />
```

### ChallengeHeader

Shows the challenge navigation with back button, current day, and info.

**Props:**
- `currentDay` (number) - Current active day
- `totalDays` (number) - Total number of days in challenge

```javascript
<ChallengeHeader currentDay={1} totalDays={9} />
```

### Sidebar

Day selector with locked/unlocked states and blur effects.

**Props:**
- `days` (array) - Array of day objects with structure:
  ```javascript
  {
    id: number,
    day: number,
    isCompleted: boolean,
    isLocked: boolean
  }
  ```
- `currentDay` (number) - Currently active day

```javascript
<Sidebar 
  days={[
    { id: 1, day: 1, isCompleted: true, isLocked: false },
    { id: 2, day: 2, isCompleted: false, isLocked: true }
  ]} 
  currentDay={1} 
/>
```

### SubmissionBanner

Celebration banner with confetti animation.

**Props:** None

```javascript
<SubmissionBanner />
```

### FeedCard

Post card component displaying user submissions.

**Props:**
- `post` (object) - Post data with structure:
  ```javascript
  {
    id: string,
    author: string,
    avatar: string,
    timestamp: string,
    content: string,
    image?: string,
    likes: number,
    comments: number,
    isPinned?: boolean
  }
  ```
- `index` (number) - Card index for stagger animation

```javascript
<FeedCard 
  post={{
    id: '1',
    author: 'John Doe',
    avatar: 'https://example.com/avatar.jpg',
    timestamp: '2h ago',
    content: 'Completed today\'s challenge!',
    likes: 18,
    comments: 5
  }}
  index={0}
/>
```

### ParticipantSection

Shows participant avatars and count.

**Props:**
- `participants` (array) - Array of participant objects:
  ```javascript
  {
    id: number,
    avatar: string
  }
  ```
- `participantCount` (number) - Total participant count (default: 85)

```javascript
<ParticipantSection 
  participants={[
    { id: 1, avatar: 'https://example.com/1.jpg' },
    { id: 2, avatar: 'https://example.com/2.jpg' }
  ]}
  participantCount={100}
/>
```

### ThemeToggle

Toggle button for switching between light and dark themes.

**Props:** None

```javascript
<ThemeToggle />
```

## 🎨 Styling

This library requires Tailwind CSS to be configured in your project.

### Tailwind Setup

1. Install Tailwind CSS in your project
2. Add the library path to your `tailwind.config.js`:

```javascript
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
    "./node_modules/@backstagepass/ui/dist/**/*.js" // Add this
  ],
  // ... rest of config
}
```

### Required CSS Variables

Add these CSS variables to your global styles:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 10%;
  --card: 0 0% 100%;
  --card-foreground: 0 0% 10%;
  --primary: 0 0% 10%;
  --primary-foreground: 0 0% 100%;
  --secondary: 0 0% 96%;
  --accent: 142 65% 92%;
  --border: 0 0% 90%;
  --muted: 0 0% 96%;
  --muted-foreground: 0 0% 45%;
}

.dark {
  --background: 0 0% 10%;
  --foreground: 0 0% 100%;
  --card: 0 0% 15%;
  --primary: 0 0% 100%;
  --accent: 142 30% 25%;
  /* ... etc */
}
```

## 🔧 Peer Dependencies

Make sure your project has these installed:

```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "framer-motion": "^12.0.0",
  "lucide-react": "^0.507.0",
  "canvas-confetti": "^1.9.4"
}
```

## 🛠️ Development

### Building the Library

```bash
cd backstagepass-ui
yarn install
yarn build
```

### Development Mode

Watch mode for active development:

```bash
yarn dev
```

### Testing Changes

After making changes:

1. Rebuild the library: `yarn build`
2. The frontend will automatically pick up changes (linked via file:)
3. Frontend will hot-reload

## 📦 Publishing to npm

### 1. Set Up npm Authentication

```bash
npm login
```

### 2. Publish as Private Package

```bash
cd backstagepass-ui
npm publish
```

The package is configured as private by default (`"access": "restricted"` in package.json).

### 3. Publish as Public Package

If you want to make it public:

```bash
npm publish --access public
```

### 4. Update Frontend to Use Published Package

After publishing, update frontend:

```bash
cd frontend
yarn remove @backstagepass/ui
yarn add @backstagepass/ui
```

## 🔄 Versioning

Follow semantic versioning:

```bash
# Patch release (bug fixes)
npm version patch
npm publish

# Minor release (new features)
npm version minor
npm publish

# Major release (breaking changes)
npm version major
npm publish
```

## 📁 Library Structure

```
backstagepass-ui/
├── src/
│   ├── components/
│   │   ├── TopBar.js
│   │   ├── ChallengeHeader.js
│   │   ├── Sidebar.js
│   │   ├── SubmissionBanner.js
│   │   ├── FeedCard.js
│   │   ├── ParticipantSection.js
│   │   └── ThemeToggle.js
│   └── index.js              # Main exports
├── dist/                     # Built files
│   ├── index.js             # CommonJS
│   └── index.esm.js         # ES Module
├── package.json
├── rollup.config.js
└── README.md
```

## 🤝 Contributing

1. Make changes in `src/components/`
2. Build: `yarn build`
3. Test in frontend
4. Commit and version bump
5. Publish

## 📝 License

MIT

## 🔗 Links

- **Repository:** Your Git repo URL
- **Issues:** Your issues URL
- **Documentation:** Your docs URL

---

**Version:** 1.0.0  
**Built with:** React, Framer Motion, Lucide Icons  
**Maintained by:** BackstagePass Team
