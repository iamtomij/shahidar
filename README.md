# Shahidar – Denim Laser Designer Portfolio

## Run
```
npm install
cp .env.example .env     # add EmailJS keys
npm run dev
npm run build            # production build in /dist
```

## Edit content
All text, image paths, videos, gallery, skills and education live in `src/data/content.js`.
Anything marked `[EDIT: ...]` is a placeholder. Missing images show a denim placeholder box.

- Images: put files in `public/images/` (hero.jpg, portrait.jpg, design-1..6.jpg, video-1..3.jpg, gallery-1..6.jpg)
- CV: replace `public/cv/Shahidar-CV.pdf`
- Videos: set `youtube` (video ID) or `file` (e.g. `/videos/print-1.mp4`)
- Skill bars appear only when you add `level: 0-100` to a skill

## EmailJS setup
1. Create a free account at emailjs.com, add an Email Service (Gmail) and a Template.
2. In the template use these variables: `{{from_name}}`, `{{from_email}}`, `{{company}}`, `{{subject}}`, `{{message}}`. Set "To email" to the owner's Gmail and Reply-To to `{{reply_to}}`.
3. Put Service ID, Template ID and Public Key in `.env`. (Public key is meant for browsers; never use a private key here.)
4. Add the same variables in your host's environment settings (Netlify/Vercel) before deploying.
