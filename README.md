# Cover King website

Plain HTML, CSS and JavaScript. No build step.

## Where things are (inside public/)
- index.html: page text and layout
- css/styles.css: colours and design
- js/config.js: WhatsApp number, contact details, form link, gallery and slideshow photos
- js/services.js: service pop-ups and request forms
- js/: the other files run page switching, slideshow, contact, gallery and effects
- images/, icons/, assets/videos/: media

## Files to add (not included)
- assets/videos/hero.mp4 and hero.webm
- icons/whatsapp.webp
- images/brand/services-banner.jpg

## Preview
In the public folder run: python -m http.server  then open http://localhost:8000

## Deploy to Vercel
Framework preset: Other. No build command. Vercel serves the public folder.
- GitHub: replace the old files with public/ and README.md, commit and push.
- CLI: run "vercel link" (choose your existing project), then "vercel --prod".
- Vercel Drop: upload the zip. This makes a NEW project with a new link.
