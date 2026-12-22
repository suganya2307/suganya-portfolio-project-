# Suganya M — Full Stack Developer Portfolio

A modern, responsive dark-theme developer portfolio crafted with pure **HTML, CSS, and JavaScript** featuring deep black backgrounds, glowing red/pink accents, glassmorphism cards, gradient borders, smooth scroll animations, image zoom transitions, and interactive Skills, Experience & Education tabs.

## Sections

- **Home** — Split hero layout with original transparent portrait (`background.png`), glowing red/pink rim accent, role animation, social links, and CV download.
- **About** — Original portrait (`about me image.jpeg`) with hover zoom, summary, resume metrics, and interactive **Skills**, **Experience**, and **Education** tabs.
- **Services** — Glassmorphic capability cards (Web Development, Java & Database Apps, API & AI Integration).
- **My Work** — Interactive project cards with preview zoom, hover overlay, detail modal, GitHub links, and Certifications strip.
- **Contact** — Direct contact rows with copy-to-clipboard actions, CV download, and working contact form.

## Project Files

- `index.html`, `style.css`, `script.js` — Portfolio source files (no build step required).
- `background.png` — Original hero portrait.
- `about me image.jpeg` — Original About Me portrait.
- `SUGANYA M RESUME.pdf` — Downloadable CV PDF.
- `google-apps-script.gs` — Optional Google Sheets backend for the contact form.

## Run Locally

Open `index.html` in a browser or serve the folder locally:

```bash
npx serve .
```

## Optional: Store Contact Submissions in Google Sheets

The contact form works immediately by validating input and preparing a pre-filled email draft (with one-click copy). To also log submissions directly into Google Sheets:

1. Create a Google Sheet with Row 1 headers: `Timestamp | Name | Email | Subject | Message`.
2. Open **Extensions → Apps Script**, paste `google-apps-script.gs`, and save.
3. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`).
4. Paste the `/exec` URL into `GOOGLE_SCRIPT_URL` at the top of `script.js`.
