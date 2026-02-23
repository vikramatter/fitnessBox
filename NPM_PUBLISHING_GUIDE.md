# Publishing BackstagePass UI to npm

Step-by-step guide to publish your UI library to npm as a private package.

## 🎯 Prerequisites

1. npm account ([Sign up](https://www.npmjs.com/signup))
2. Email verified on npm
3. npm CLI installed (comes with Node.js)

## 📝 Pre-Publishing Checklist

- [ ] Library builds successfully (`yarn build`)
- [ ] README.md is complete
- [ ] package.json has correct details
- [ ] Version number is set (starts at 1.0.0)
- [ ] All components are exported in src/index.js
- [ ] Tested locally with frontend

## 🔐 Step 1: npm Authentication

### Login to npm

```bash
npm login
```

You'll be prompted for:
- Username
- Password
- Email
- One-time password (if 2FA is enabled)

### Verify Login

```bash
npm whoami
```

Should show your username.

## 📦 Step 2: Prepare Package

### Update package.json

```bash
cd /app/backstagepass-ui
```

Verify package.json:

```json
{
  "name": "@backstagepass/ui",
  "version": "1.0.0",
  "description": "BackstagePass UI Component Library",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "publishConfig": {
    "access": "restricted"  // For private package
  }
}
```

### Build the Package

```bash
yarn build
```

Verify `dist/` folder is created with:
- index.js
- index.esm.js
- Source maps

## 🚀 Step 3: Publish

### For Private Package (Requires npm Pro/Teams)

```bash
cd /app/backstagepass-ui
npm publish
```

**Note:** Private packages require a paid npm account.

### For Public Package (Free)

If you want to make it public:

```bash
npm publish --access public
```

### For Scoped Public Package

```bash
# Update package.json name to include your username
"name": "@your-npm-username/backstagepass-ui"

# Publish
npm publish --access public
```

## 🎉 Step 4: Verify Publication

### Check on npm

Visit: `https://www.npmjs.com/package/@backstagepass/ui`

### Test Installation

```bash
# Create test directory
mkdir test-install
cd test-install
npm init -y

# Install your package
npm install @backstagepass/ui

# Verify
ls node_modules/@backstagepass/ui
```

## 🔄 Step 5: Update Frontend

### Switch from Local to npm Registry

```bash
cd /app/frontend

# Remove local version
yarn remove @backstagepass/ui

# Add from npm
yarn add @backstagepass/ui

# Or for private package
yarn add @backstagepass/ui --registry https://registry.npmjs.org/
```

### Verify Import Still Works

```javascript
// Should work the same
import { TopBar, Sidebar } from '@backstagepass/ui';
```

### Test the App

```bash
yarn start
# Verify everything works
```

## 📈 Version Updates

### Publishing Updates

```bash
cd /app/backstagepass-ui

# Make your changes
# ... edit files ...

# Build
yarn build

# Bump version
npm version patch   # 1.0.0 -> 1.0.1 (bug fixes)
npm version minor   # 1.0.0 -> 1.1.0 (new features)
npm version major   # 1.0.0 -> 2.0.0 (breaking changes)

# Publish
npm publish
```

### Updating in Frontend

```bash
cd /app/frontend

# Update to latest
yarn upgrade @backstagepass/ui

# Or specific version
yarn upgrade @backstagepass/ui@1.0.1
```

## 🔒 Private Package Access

### Grant Access to Team Members

```bash
# Add team member
npm owner add username @backstagepass/ui

# List owners
npm owner ls @backstagepass/ui

# Remove owner
npm owner rm username @backstagepass/ui
```

### Team Member Installation

```bash
# They must login first
npm login

# Then install
npm install @backstagepass/ui
```

## 🌐 Alternative: GitHub Packages

### Why GitHub Packages?
- Free for private packages
- Integrates with GitHub repos
- No npm Pro required

### Setup GitHub Packages

1. **Update package.json**

```json
{
  "name": "@your-github-username/backstagepass-ui",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/your-username/backstagepass-ui.git"
  }
}
```

2. **Create GitHub Token**
- Go to GitHub Settings → Developer settings → Personal access tokens
- Generate token with `write:packages` scope

3. **Authenticate**

```bash
npm login --registry=https://npm.pkg.github.com
# Username: your-github-username
# Password: your-github-token
# Email: your-email
```

4. **Publish**

```bash
npm publish
```

5. **Install from GitHub Packages**

```bash
# Create .npmrc in frontend/
echo "@your-username:registry=https://npm.pkg.github.com" >> .npmrc

# Install
yarn add @your-username/backstagepass-ui
```

## 🐛 Troubleshooting

### "You must be logged in"

```bash
npm login
npm whoami  # Verify
```

### "Package name already exists"

Change package name:
```json
"name": "@your-username/backstagepass-ui"
```

### "Permission denied"

For private packages, ensure you have npm Pro/Teams.

### "ENOENT: no such file or directory, open 'dist/index.js'"

```bash
yarn build  # Build before publishing
```

### "Invalid package.json"

Validate:
```bash
npm pkg fix
```

## 📊 npm Commands Reference

```bash
# Publishing
npm publish                    # Publish to npm
npm publish --access public    # Public scoped package
npm unpublish <package>@<version>  # Remove version

# Versioning
npm version patch              # 1.0.0 -> 1.0.1
npm version minor              # 1.0.0 -> 1.1.0
npm version major              # 1.0.0 -> 2.0.0

# Package Info
npm info @backstagepass/ui     # View package details
npm view @backstagepass/ui versions  # List all versions

# Access Control
npm owner add <user> <package>
npm owner rm <user> <package>
npm owner ls <package>

# Registry
npm config set registry https://registry.npmjs.org/
```

## ✅ Success Checklist

- [ ] Package published to npm
- [ ] Package visible at npmjs.com/package/your-package
- [ ] Frontend updated to use npm version
- [ ] Frontend builds and runs correctly
- [ ] All components work as before
- [ ] Team members can install (if private)

## 🎯 Next Steps After Publishing

1. **Add README badge**
   ```markdown
   ![npm version](https://img.shields.io/npm/v/@backstagepass/ui)
   ```

2. **Set up CI/CD**
   - Auto-publish on git tags
   - Run tests before publishing

3. **Add CHANGELOG.md**
   - Document version changes

4. **Create GitHub releases**
   - Tag versions
   - Release notes

---

**Congratulations!** 🎉 Your UI library is now published and can be consumed by any project!

**Package URL:** https://www.npmjs.com/package/@backstagepass/ui
