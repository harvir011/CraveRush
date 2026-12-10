# CraveRush React

This is the supplied CraveRush project launched from a React + Vite application. The original site files are kept unchanged in `public/legacy` so the design, interactions, Promise-based checkout flow, localStorage data, and navigation remain as supplied.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the `CraveRush-React` folder in VS Code.
3. Open a terminal in this folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
npm run preview
```

## Note on preserving the original

The React entry point hosts the original HTML pages in a same-origin iframe. This deliberate compatibility approach avoids changing the supplied HTML/CSS/JavaScript and keeps existing inline event handlers and page-specific scripts working. The original files are in `public/legacy`.
