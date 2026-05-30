# TICL Academy Digital Certificates @AI

A static webpage that lets workshop attendees of **TICL Academy** generate and download their own digital certificate for the *AI Practical Tools Workshop* hosted by **Prof. Kevin Parekh**.

## Features
- Clean two-column layout (form + live preview) inspired by modern course portals
- Live certificate preview as you type
- One-click PDF download in **A4 landscape**, print-ready
- 100% static — works on GitHub Pages, Netlify, Vercel, or any web host

## Deploy on GitHub Pages
1. Create a new GitHub repository (e.g. `ticl-certificates`).
2. Upload these three files to the root:
   - `index.html`
   - `style.css`
   - `app.js`
3. Go to **Settings → Pages**, select branch `main` / root, and save.
4. Share the resulting URL with workshop attendees.

## Local Preview
Just open `index.html` in any modern browser — no build step needed.

## Customisation
- Change the default workshop title in `index.html` (`#workshopTitle` input value).
- Edit colours / fonts in `style.css` (`:root` variables at top).
- Update signature name or role in the certificate footer markup.

---
© TICL Academy · Designed for Prof. Kevin Parekh
