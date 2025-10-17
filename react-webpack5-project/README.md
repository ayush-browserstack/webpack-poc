# React Webpack 5 Project

This is a React application configured with Webpack 5.

## Installation

```bash
npm install
```

## Development

To start the development server:

```bash
npm start
```

The app will open at http://localhost:3000

## Build

To create a production build:

```bash
npm run build
```

The build files will be in the `dist` folder.

## Features

- React 18
- Webpack 5
- Babel for transpiling
- CSS loader
- Hot Module Replacement
- Development server
- Asset Modules (built-in to Webpack 5)
- Content hash for cache busting
- Filesystem caching for faster rebuilds
- Code splitting optimization

## Key Differences from Webpack 4

1. **Asset Modules**: No need for file-loader or url-loader - Webpack 5 has built-in asset modules
2. **Persistent Caching**: Faster rebuilds with filesystem caching
3. **webpack serve**: Uses `webpack serve` instead of `webpack-dev-server`
4. **Clean Plugin**: Built-in output cleaning with `clean: true`
5. **Better Tree Shaking**: Improved dead code elimination
6. **Module Federation**: Support for micro-frontends (can be configured)
