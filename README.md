# PDFForge

**Eight free, privacy-first PDF tools from PixelForge Studio.**

[Open PDFForge](https://abdulsami026-crypto.github.io/pdfforge/) · [PixelForge Studio](https://abdulsami026-crypto.github.io/pixelforge-web/)

## Tools

- Merge or split PDFs.
- Compress PDFs with non-rasterizing lossless optimization or image compression.
- Convert JPEG/PNG images to PDF and export PDF pages as PNG images.
- Rotate or reorder pages, extract or delete pages, and add text watermarks.

## Privacy and offline use

PDFForge processes documents in the browser without uploading them. PDF libraries, render workers, font data and character maps are bundled during deployment. After a successful initial visit and service-worker cache setup, offline use is designed to work on compatible browsers. Browser storage limits or clearing site data can prevent offline access.

Lossless mode preserves selectable text without rasterizing the pages, but not every PDF can be made smaller. Rewriting may invalidate digital signatures. Image compression may flatten pages and remove interactive content. Password-protected PDFs and very large documents may not work in all tools.

## Local development

Requires Node.js and npm. Run:

```sh
npm install --ignore-scripts --omit=optional
npm run build
npx http-server dist
```

Deploy the generated `dist/` folder over HTTPS, or test locally. GitHub Actions builds and publishes the app automatically on changes to the main branch.

## Credits

Created by PixelForge Studio. Uses pdf-lib, PDF.js and JSZip; their respective licenses apply to the bundled third-party libraries.
