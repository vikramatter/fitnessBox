# UI Library Development Guide

## 🎯 Overview

This guide explains how to work with the BackstagePass UI library that's separated from the main frontend application.

## 📂 Project Structure

```
/app/
├── backstagepass-ui/          # UI Component Library
│   ├── src/
│   │   ├── components/       # All UI components
│   │   └── index.js         # Main export file
│   ├── dist/                # Built files (generated)
│   ├── package.json         # Library dependencies
│   └── rollup.config.js     # Build configuration
│
└── frontend/                 # Main Application
    ├── src/
    │   ├── App.js           # Uses components from @backstagepass/ui
    │   ├── data/           # Mock data (stays in frontend)
    │   └── index.css       # Styles
    └── package.json        # Includes @backstagepass/ui dependency
```

## 🔄 How It Works

### Current Setup (Local Development)

The frontend consumes the UI library via file protocol:

```json
// frontend/package.json
{
  "dependencies": {
    "@backstagepass/ui": "file:../backstagepass-ui"
  }
}
```

### After Publishing to npm

Once published, you'll use the npm registry:

```json
{
  "dependencies": {
    "@backstagepass/ui": "^1.0.0"
  }
}
```

## 🛠️ Development Workflow

### Making Changes to UI Components

1. **Edit Component**
   ```bash
   cd /app/backstagepass-ui/src/components
   # Edit any component file
   ```

2. **Rebuild Library**
   ```bash
   cd /app/backstagepass-ui
   yarn build
   ```

3. **Frontend Auto-Updates**
   - Frontend hot-reloads automatically
   - Changes reflect immediately

### Adding New Components

1. **Create Component**
   ```bash
   cd /app/backstagepass-ui/src/components
   # Create NewComponent.js
   ```

2. **Export Component**
   ```javascript
   // /app/backstagepass-ui/src/index.js
   export { NewComponent } from './components/NewComponent';
   ```

3. **Build**
   ```bash
   cd /app/backstagepass-ui
   yarn build
   ```

4. **Use in Frontend**
   ```javascript
   // frontend/src/App.js
   import { NewComponent } from '@backstagepass/ui';
   ```

## 📦 Publishing Workflow

### Option 1: Private npm Registry (Recommended for Teams)

1. **Login to npm**
   ```bash
   npm login
   ```

2. **Publish**
   ```bash
   cd /app/backstagepass-ui
   npm publish
   ```
   (Package is private by default)

3. **Install in Frontend**
   ```bash
   cd /app/frontend
   yarn remove @backstagepass/ui
   yarn add @backstagepass/ui
   ```

### Option 2: GitHub Packages

1. **Update package.json**
   ```json
   {
     "name": "@your-github-username/backstagepass-ui",
     "publishConfig": {
       "registry": "https://npm.pkg.github.com"
     }
   }
   ```

2. **Authenticate**
   ```bash
   npm login --registry=https://npm.pkg.github.com
   ```

3. **Publish**
   ```bash
   npm publish
   ```

### Option 3: Keep Local (Current Setup)

Continue using `file:../backstagepass-ui` - works great for single-repo setups.

## 🔄 Version Management

### Updating Library Version

```bash
cd /app/backstagepass-ui

# Bug fixes
npm version patch  # 1.0.0 -> 1.0.1

# New features
npm version minor  # 1.0.0 -> 1.1.0

# Breaking changes
npm version major  # 1.0.0 -> 2.0.0

# Publish
npm publish
```

### Updating Frontend Dependency

```bash
cd /app/frontend
yarn upgrade @backstagepass/ui
```

## 🎨 Styling Considerations

### What Stays in Frontend
- Global styles (`index.css`)
- Theme CSS variables
- Tailwind configuration

### What's in the Library
- Component logic
- Component structure
- Tailwind classes usage

### Important Notes

⚠️ **The library components use Tailwind classes**, so the frontend MUST have:
1. Tailwind CSS installed
2. Proper Tailwind configuration
3. CSS variables defined for themes

## 🧪 Testing Changes

### Test Locally Before Publishing

```bash
# 1. Make changes to UI library
cd /app/backstagepass-ui
# Edit files...

# 2. Build
yarn build

# 3. Frontend automatically picks up changes
# 4. Check browser at http://localhost:3000

# 5. If everything works, publish
npm version patch
npm publish
```

## 🚀 Deploying Frontend

### Using Local Library (Current)

```bash
cd /app/frontend
yarn build
# Deploy the build/ folder
```

### Using Published Library

```bash
# 1. Update to use npm version
cd /app/frontend
yarn remove @backstagepass/ui
yarn add @backstagepass/ui@latest

# 2. Build and deploy
yarn build
# Deploy the build/ folder
```

## 🔧 Troubleshooting

### Frontend Not Picking Up Library Changes

```bash
# 1. Rebuild library
cd /app/backstagepass-ui
yarn build

# 2. Clear frontend cache
cd /app/frontend
rm -rf node_modules/.cache

# 3. Restart frontend
yarn start
```

### Build Errors in Library

```bash
cd /app/backstagepass-ui

# Check for syntax errors
yarn build

# Clean and rebuild
rm -rf dist node_modules
yarn install
yarn build
```

### Import Errors in Frontend

```bash
# Reinstall library
cd /app/frontend
yarn remove @backstagepass/ui
yarn add file:../backstagepass-ui
```

## 📋 Quick Reference

### Common Commands

```bash
# UI Library
cd /app/backstagepass-ui
yarn build          # Build the library
yarn dev            # Watch mode
npm version patch   # Bump version
npm publish         # Publish to npm

# Frontend
cd /app/frontend
yarn start          # Start dev server
yarn build          # Production build
yarn upgrade @backstagepass/ui  # Update library
```

### File Locations

```
Components:     /app/backstagepass-ui/src/components/
Built files:    /app/backstagepass-ui/dist/
Frontend app:   /app/frontend/src/App.js
Mock data:      /app/frontend/src/data/mockData.js
```

## ✅ Best Practices

1. **Always rebuild library after changes**
   ```bash
   cd /app/backstagepass-ui && yarn build
   ```

2. **Test locally before publishing**
   - Make changes
   - Build library
   - Test in frontend
   - Then publish

3. **Version appropriately**
   - Patch: Bug fixes
   - Minor: New features
   - Major: Breaking changes

4. **Keep data in frontend**
   - Don't put mock data in library
   - Components accept data as props

5. **Document component APIs**
   - Update README with new components
   - Include prop types and examples

## 🎯 Next Steps

1. ✅ Library created and working locally
2. 📝 Document all components (Done)
3. 🧪 Add tests (Optional)
4. 📦 Publish to npm registry (When ready)
5. 🔄 Set up CI/CD for auto-publishing (Advanced)

---

**Current Status:** ✅ Library working with local file: protocol  
**Next Milestone:** Publish to npm for team collaboration
