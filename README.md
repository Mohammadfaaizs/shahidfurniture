# Shahid furniture — Premium Luxury Furniture Frontend

A premium, original luxury furniture storefront built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Fastest way to run on Windows

1. Extract the ZIP.
2. Open the `atelier-nord-premium-frontend` folder.
3. Double-click `START_PROJECT.bat`.
4. Open `http://localhost:3000`.

The start file installs the locked dependencies from the public npm registry when `node_modules` is missing, then starts the Next.js development server.

## Manual commands

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Full verification

```powershell
npm run verify
```

This runs the TypeScript compiler check and a complete optimized Next.js production build.

## Clean reinstall on Windows

Double-click:

```text
CLEAN_INSTALL_AND_CHECK.bat
```

Or run manually:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
npm cache verify
npm ci
npm run check
npm run dev
```

## Main routes

- `/`
- `/furniture`
- `/furniture/sofas`
- `/furniture/chairs`
- `/furniture/tables`
- `/furniture/storage`
- `/furniture/beds`
- `/furniture/lighting`
- `/furniture/outdoor`
- `/furniture/accessories`
- `/product/[slug]`
- `/rooms`
- `/rooms/[slug]`
- `/inspiration`
- `/inspiration/[slug]`
- `/design-service`
- `/stores`
- `/wishlist`
- `/cart`
- `/about`
- `/contact`
- `/customer-service`

## Important

The project uses a project-level `.npmrc` configured for `https://registry.npmjs.org/`. The release lockfile contains no private OpenAI package registry URLs.

The ZIP intentionally excludes `node_modules`, `.next`, and local build caches so it remains portable between computers and operating systems.
