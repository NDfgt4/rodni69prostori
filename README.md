# Rodnye 69 Prostory — Local project

This workspace contains a minimal Vite + React scaffold for the provided HTML template.

Quick start:

1. Open terminal in this folder: `c:\Users\Danie\Desktop\6969\rodmi 69`
2. Install dependencies:

```bash
npm install
```

3. Run development server:

```bash
npm run dev
```

Notes:
- The project uses Tailwind via CDN for quick setup. To fully integrate Tailwind with PostCSS, I can add configuration if you want.
- Put your poster/logo image into `public/poster.jpg` (replace placeholder).

Quick import and optimization helper:

1. Copy image manually to `public/poster.jpg`, OR run the helper script:

```bash
# Install sharp for optimization (optional)
npm install --save-dev sharp

# Run the import script (path to your local image)
node scripts/import-poster.js "C:\path\to\your\quad.jpg"
```

The script will copy the image to `public/poster.jpg` and resize/optimize it if `sharp` is installed.
