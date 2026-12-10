# Meshack Cheruiyot — Developer Portfolio

A responsive React + Tailwind CSS portfolio built with Vite.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy on Render (Static Site)

1. Push this project to a GitHub repository.
2. In Render, choose **New + → Static Site** and connect the repository.
3. Use these settings:
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
4. Deploy.

No backend is required for this portfolio. The contact button uses the visitor's email application (`mailto:`).

## Personalize before publishing

Search for `TODO` and `[Company Name]` in `src/main.jsx`.

- Replace the email, GitHub and LinkedIn URLs in the `PROFILE` object.
- Replace each project GitHub URL with the correct repository. Set `demo` to your live URL when available.
- Update the attachment company, dates, responsibilities and achievements with accurate details.
- Add your CV as `public/Meshack-Cheruiyot-CV.pdf` or change the `cv` path if you use a different filename. The CV link is ready to add when you choose to display it.
- Review project descriptions so they accurately reflect what you personally implemented.
- Add real project screenshots if you want to replace the CSS mock previews.

## Structure

```text
meshack-developer-portfolio/
├── public/
├── src/
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```
