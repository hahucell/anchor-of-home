# Anchor of Home — Offline Android Keepsake for Papa Ramer

A minimalist, starry-navy and warm-cream **Progressive Web App (PWA)** made for **Papa Ramer** — signed *Love, Pikot and Family* — built to work **100% offline** on Android once installed.

## What's Inside
- **Featured Verse & Family Polaroid Card** — Opens with **Isaiah 60:22 (KJV)** first, followed by our heartfelt message of faith and gratitude, paired with our family Polaroid photo (tap to zoom full-screen).
- **5 "Read Me When…" Letters** — Handcrafted pastel ocean-blue badges and warm letter sheets for when Papa Ramer:
  1. Misses home (*Anchor*)
  2. Feels tired (*Calm Waves*)
  3. Feels sad (*Lighthouse*)
  4. Feels happy (*Sunrise*)
  5. Feels frustrated about work (*Compass*)
- **Meaningful Nautical Symbols (`✦`)** — Tap the sparkle button in the top bar anytime to read what each symbol represents and verify `Saved Offline ✓`.
- **Large Reading Text Toggle (`Aa`)** — Comfortable reading size for any Android screen.

---

## How to Install on Papa Ramer's Android Phone (100% Offline)

Android Chrome requires a secure `https://` link to install an offline PWA:

### 1. Host Free in 1 Minute (Netlify Drop or GitHub Pages)
- **Netlify Drop:** Go to [app.netlify.com/drop](https://app.netlify.com/drop), drag and drop the `anchor-of-home` folder, and copy the `https://...netlify.app` link.
- **GitHub Pages:** Upload the contents of `anchor-of-home/` to a repository and enable Pages on `main` / `(root)`.

### 2. Save Offline & Install Before Sailing
1. Open the `https://` link in **Google Chrome** on Papa Ramer's Android phone while connected to Wi-Fi.
2. Wait 3–5 seconds until the status badge shows **`Saved Offline ✓`**.
3. Tap **`Install App`** (or Chrome's **⋮ menu → Add to Home screen → Install**).
4. **Verify:** Turn on **Airplane Mode**, tap the **Anchor of Home** icon on his Home Screen, and confirm the featured message, family Polaroid, and all 5 letters open smoothly without internet.

---

## Updating Later
All text lives in `data/content.js`. Whenever you edit messages or replace `assets/photos/family-polaroid.jpg`, increment `cacheVersion` (e.g. `"v2"` → `"v3"`) in `data/content.js` and re-upload so his phone refreshes the offline cache next time he connects to Wi-Fi.
