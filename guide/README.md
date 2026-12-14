# BoardEase Presenter Guide

This folder is a self-contained, static website made with HTML, CSS, and JavaScript. It needs no React, Three.js, build step, or backend.

## Publish this folder as its own GitHub Pages site

1. Create a GitHub repository for the guide.
2. Upload the **contents** of this folder to the repository root. Keep the `.github` folder; it contains the Pages workflow.
3. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the source.
4. Push to the `main` branch, or run **Publish presenter guide** from the Actions tab.

The workflow publishes the guide files and the `public/images` screenshots. The relative paths support GitHub Pages project URLs such as `https://username.github.io/repository/`.

## Preview locally

Serve this folder over HTTP with a static file server (for example, the VS Code Live Server extension). Opening `index.html` directly as a file may block the JavaScript module import.

## Folder contents

- `index.html`, `guide.css`, `guide.js`: the responsive full-screen guide.
- `src/data.js`: speaker assignments, steps, and screenshot mappings.
- `public/images/boardease/`: selected BoardEase app screenshots.
- `public/images/phpmyadmin/`: input and output screenshots for SQL items 1–20.
- `public/images/report/`: report figures and SQL evidence.

Keep the filenames and lowercase folder names as provided. GitHub Pages runs on a case-sensitive filesystem.
