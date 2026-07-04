# THE KORNGYMBRO BLUEPRINT — Landing Page

Premium single-page site for the korngymbro personal brand. Static HTML/CSS/JS — no build step, no dependencies. Ready for GitHub Pages.

## Structure

```
index.html            # the whole page
.nojekyll             # tells GitHub Pages to serve files as-is
assets/
  css/styles.css      # all styling (dark luxury theme)
  js/main.js          # nav, scroll reveals, before/after sliders, parallax
  img/                # images (placeholders you will replace) + the LINE QR
```

## Deploy to GitHub Pages

1. Create a new repository on GitHub (e.g. `korngymbro-blueprint`).
2. Upload **everything inside this folder** to the root of the repo
   (so `index.html` sits at the top level, not inside a subfolder).
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Pick branch **main** and folder **/ (root)**, then **Save**.
6. Wait ~1 minute. Your site is live at
   `https://<your-username>.github.io/<repo-name>/`

Using the command line instead:

```bash
git init
git add .
git commit -m "Launch KORNGYMBRO BLUEPRINT"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
# then enable Pages in Settings as above
```

## Replacing the placeholder images

Every image in `assets/img/` is a placeholder marked **REPLACE**. Drop your
real photo in with the **same filename** and the site updates automatically —
no code changes needed.

| File                          | What goes here                          | Suggested size |
|-------------------------------|-----------------------------------------|----------------|
| `hero.jpg`                    | Hero background (your transformation)   | ~1600×2100     |
| `og-cover.jpg`                | Social-share preview image              | 1200×630       |
| `story-14.jpg`                | Age 14 photo                            | ~900×1200      |
| `story-21.jpg`                | Age 21 photo                            | ~900×1200      |
| `me-before.jpg` / `me-after.jpg` | Your before/after (slider)           | ~1100×1300     |
| `student-1-before.jpg` … `student-3-after.jpg` | Student before/after   | ~1000×1200     |
| `avatar-1.jpg` … `avatar-3.jpg` | Testimonial photos                    | 400×400        |

For the before/after sliders, keep each pair the **same dimensions** and the
subject in a similar position so the wipe lines up.

## The LINE QR code

`assets/img/qr-line.png` is a **real, generated QR** pointing to
`https://line.me/ti/p/~mungkorn997`. All LINE buttons and the QR link to that
URL. If you change the LINE ID, regenerate the QR (any QR tool works) and
replace the file. **Tip:** scan-test it once on a phone before going live.

## Editing content / prices

Text lives directly in `index.html` — search for the Thai copy or a price like
`990` / `8,990` to edit. Colors and fonts are CSS variables at the top of
`assets/css/styles.css` (`--red`, `--bg`, fonts, etc.).
