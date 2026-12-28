# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TgeBrowser is an Electron-based browser client application built with React and TypeScript. It provides browser environment management, proxy handling, fingerprinting, and automation capabilities.

**Tech Stack:**

- Electron 38.0.0 (main + renderer architecture)
- React 19 + TypeScript
- electron-vite for building
- Ant Design Pro Components for UI
- TypeORM + Drizzle ORM for database
- better-sqlite3 for local storage
- Puppeteer for browser automation

## Development Commands

```bash
# Install dependencies
yarn

# Development (Windows)
yarn dev

# Development (macOS/Linux)
yarn dev:mac
yarn dev:linux

# Type checking
yarn typecheck              # Check both main and renderer
yarn typecheck:node         # Check main process only
yarn typecheck:web          # Check renderer only

# Linting and formatting
yarn lint                   # Check for issues
yarn lint:fix               # Auto-fix issues
yarn format                 # Format with Prettier

# Testing
yarn test                   # Run Jest tests
yarn test:watch             # Watch mode
yarn test:coverage          # With coverage report

# Building
yarn build:win              # Build for Windows
yarn build:mac              # Build for macOS
yarn build:linux            # Build for Linux

# Native modules
yarn build:native           # Rebuild native addons with node-gyp
```

## Architecture

### Main Process (`src/main/`)

The main process runs Node.js and manages the Electron application lifecycle. Key modules:

- **`index.ts`** - Application entry point, window management, IPC handlers
- **`server/`** - Primary HTTP API server (Express, default port 50326)
  - Provides local API endpoints for the renderer
  - Auto-detects available ports
  - Middleware: CORS, rate limiting, security headers, API key auth
- **`private/`** - Secondary Express server (port 30001) with TypeORM
  - Uses TypeORM with decorators (`reflect-metadata` required)
  - Models, services, controllers, routes pattern
  - Database config in `private/config/database.config.ts`
- **`db/`** - Primary database layer using Drizzle ORM
  - better-sqlite3 backend
  - Schema in `db/schema.ts`
  - Handles browser environments, extensions, bookmarks
- **`service/`** - Core services (websocket, sync, extension, bookmark, etc.)
- **`proxy/`** - Proxy management and network handling
- **`fingerprint/`** - Browser fingerprinting logic
- **`api/`** - API client for external services
- **`native/`** - Native C++ addons (built with node-gyp)

### Renderer Process (`src/renderer/src/`)

React application with TypeScript:

- **State Management**: Zustand stores in `stores/`
- **Routing**: React Router in `routes/`
- **UI Components**: Ant Design Pro Components
- **i18n**: i18next with locales in `locales/` (zh-CN, en, ru)
- **Key Pages**:
  - `pages/envs/` - Browser environment management
  - `pages/proxy/` - Proxy configuration
  - `pages/extension/` - Extension management
  - `pages/settings/` - Application settings
  - `pages/team/` - Team collaboration
  - `pages/upgrade-plan/` - Subscription management

### TypeScript Configuration

- **`tsconfig.node.json`** - Main process config
  - Enables decorators: `experimentalDecorators`, `emitDecoratorMetadata`
  - Required for TypeORM
- **`tsconfig.web.json`** - Renderer process config
  - React JSX support
  - Path alias: `@renderer/*` → `src/renderer/src/*`

## Critical Build Considerations

### TypeORM Compatibility

The private server uses TypeORM with decorators. The build configuration (`electron.vite.config.ts`) has special settings to prevent breaking TypeORM:

- **Terser minification**: Preserves class names and function names
- **No property mangling**: Protects decorator metadata
- **Reserved names**: TypeORM decorators (Entity, Column, etc.) and reflect-metadata
- **Bytecode compilation disabled**: Would break decorator metadata

**When modifying build config, never:**

- Enable `toplevel: true` in terser mangle options
- Enable property mangling
- Remove `keep_classnames` or `keep_fnames`
- Enable bytecode compilation for TypeORM files

### Code Obfuscation

Production builds use `javascript-obfuscator` for the main process only. Renderer is not obfuscated to avoid breaking React. Configuration in `electron.vite.config.ts` includes TypeORM-safe settings.

## Database Architecture

**Two database systems:**

1. **Drizzle ORM** (`src/main/db/`) - Primary database
   - Used for browser environments, extensions, bookmarks
   - Schema-first approach with migrations
   - better-sqlite3 backend

2. **TypeORM** (`src/main/private/`) - Private server database
   - Used for user data, teams, sync, logs
   - Decorator-based models
   - Requires `reflect-metadata`

## Code Style

- **Prettier**: Single quotes, no semicolons, 100 char width (`.prettierrc.yaml`)
- **ESLint**: Electron toolkit config (`eslint.config.mjs`)
- **Git Hooks**: Husky + lint-staged for pre-commit checks
- **Commits**: Conventional commits enforced by commitlint

## Testing

Jest is configured for testing scripts (`jest.config.js`):

- Test environment: Node.js
- Tests in `scripts/**/__tests__/`
- Coverage threshold: 80% for branches, functions, lines, statements

## Common Patterns

### IPC Communication

Main process handlers are registered in `src/main/index.ts` using `ipcMain.handle()`. Renderer invokes via `window.electron.ipcRenderer.invoke()`.

### Service Initialization

Services are initialized in `src/main/service/` and exported through index. Most services follow a singleton pattern with init functions.

### API Routes

- Main server routes: `src/main/server/routes/`
- Private server routes: `src/main/private/routes/`
- Both use Express with middleware chains

### Error Handling

- Main process: `electron-log` for logging
- Custom logger in `src/main/utils/logger.ts`
- Renderer: Sentry integration in `SentryErrorBoundary.tsx`

## Native Modules

Native addons in `src/main/native/` are built with node-gyp:

```bash
yarn build:native
```

This rebuilds native modules and copies them to the correct location.

## Hot Updates

The renderer supports hot updates without full app reinstall:

- Managed by `src/main/service/rendererHotUpdate.ts`
- Version tracked in `package.json` (`rendererVersion` field)
- Build command: `yarn build:renderer-update`

## Server Architecture

The application runs **three HTTP servers**:

1. **Main API Server** (port 50326, configurable)
   - Entry: `src/main/server/index.ts`
   - Routes in `src/main/server/routes/`
   - Serves local API endpoints for renderer
   - Middleware: CORS, rate limiting, API key auth, security headers
   - Auto-detects available ports if default is occupied

2. **Private Server** (port 30001)
   - Entry: `src/main/private/server.ts`
   - Uses TypeORM with Express
   - Handles user data, teams, sync operations
   - Started on-demand, not automatically with app

3. **Static/Dash Server**
   - Entry: `src/main/dash/index.ts`
   - Serves static documentation and web assets
   - Routes in `src/main/dash/routes/`

## Development Mode

Set `TGEBROWSER_DEV_MODE=1` environment variable to enable development features:

- Windows: `set TGEBROWSER_DEV_MODE=1` (already in `yarn dev`)
- macOS/Linux: `export TGEBROWSER_DEV_MODE=1` (already in `yarn dev:mac/linux`)
- Disables anti-debug protection
- Enables additional logging

## Key Services

Services are initialized in `src/main/service/` and follow a singleton pattern:

- **WindowService** - Window management and lifecycle
- **ProxyService** - Proxy configuration and network routing
- **SyncService** - Cloud synchronization
- **ExtensionService** - Browser extension management
- **BookmarkService** - Bookmark operations
- **WebSocketService** - Real-time communication
- **CoreService** - Core browser automation logic
- **DeployService** - Deployment and updates
- **GlobalShortcutService** - Keyboard shortcuts

## Debugging Tips

### Main Process

- Logs via `electron-log` (check app data directory)
- Custom logger: `src/main/utils/logger.ts`
- Use `console.log` in development (stripped in production)

### Renderer Process

- React DevTools available in development
- Sentry error tracking in production
- Check browser console in DevTools

### Database Issues

- Drizzle DB location: User data directory
- TypeORM DB location: Configured in `private/config/database.config.ts`
- Use `initializeDB()` to reset database state

### Build Issues

- If TypeORM breaks after build, check terser/obfuscator settings
- Native modules require rebuild: `yarn build:native`
- Clear `dist/` directory if encountering stale build artifacts

## Utility Scripts

The `scripts/` directory contains build and maintenance utilities:

- **`build-renderer-update.js`** - Build renderer hot update package
- **`generate-update-json.js`** - Generate update manifest for auto-updater
- **`copy-native.js`** - Copy native addons to correct locations
- **`optimize-fonts.js`** - Optimize font files for production
- **`optimize-package-size.js`** - Analyze and optimize package size
- **`generate-integrity-manifest.js`** - Generate integrity checksums
- **`test-integrity.js`** - Verify integrity checksums

Run scripts with: `node scripts/<script-name>.js`

## Electron Builder Configuration

Build configuration in `electron-builder.yml`:

- **Output**: `release/` directory
- **Targets**:
  - Windows: NSIS installer + ZIP (x64)
  - macOS: DMG + ZIP (arm64)
  - Linux: AppImage, snap, deb
- **ASAR**: Enabled with `resources/` and `*.node` files unpacked
- **Size Optimization**: Aggressive filtering of node_modules (excludes tests, docs, type definitions, source maps)
- **Hooks**:
  - `afterPack`: Trims 7zip-bin and generates integrity manifest
  - `afterSign`: Code signing for macOS

## Pre-commit Hooks

Husky + lint-staged configured in `.husky/pre-commit` and `.lintstagedrc.js`:

- **TypeScript/JavaScript files**: ESLint fix → Prettier format → Type check
- **Scripts directory**: Prettier only (no linting)
- **JSON/Markdown/CSS**: Prettier format
- **Exclusions**: `scripts/` and `resources/assets/web/` excluded from linting

Commit messages must follow conventional commits format (enforced by commitlint).

## Important File Paths

- **User Data**: `app.getPath('userData')` - Stores databases, logs, settings
- **Resources**: `process.resourcesPath` (packaged) or `resources/` (dev)
- **Logs**: electron-log writes to platform-specific log directory
- **Private Server Data**: Configured via `privateServerPath` in electron-store
- **Cache**: Managed by cache services in `src/main/cache/`
