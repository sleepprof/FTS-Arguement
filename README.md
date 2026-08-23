# For the Sake of Argument – The Clutch

A mobile-first Progressive Web App for healthier disagreement. The central interaction is **The Clutch**: disengage from an automatic response, choose a conversational move, then reconnect deliberately.

## What is in this release

- Dedicated interactive **Clutch** with Question, Example, Milestone and Purpose gears
- Drag-and-snap shifter, generated click feedback and device vibration where supported
- Rotating live micro-scripts for each gear
- Before / During / Practise / After flows
- Local-only reflection history
- Installable PWA with offline caching
- iPhone home-screen icon and Android/desktop PWA icons
- Privacy page
- GitHub Pages deployment workflow

## Launch on GitHub Pages

Create a repository, place the contents of this folder at the repository root and push to the `main` branch. Then open **Settings → Pages** and set **Source** to **GitHub Actions**. The included workflow `.github/workflows/deploy-pages.yml` will deploy automatically on every push to `main`.

The site uses only relative paths, so it works both at a custom domain and at a standard GitHub Pages project URL such as `https://USERNAME.github.io/REPOSITORY/`.

## Before a public launch

The current founder/book images were prepared from reference images supplied during prototyping. Replace them with original approved image files if available. Review and approve the final educational wording and micro-scripts.

## Local test

Run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. Service workers require HTTP/HTTPS and will not work reliably when `index.html` is opened directly from the file system.

## Data and privacy

No account, server database, advertising or analytics are included. Reflections are stored in `localStorage` on the device.

## iPhone haptics

The app requests browser vibration where available. Safari on iPhone may not expose web vibration, so iPhones can still hear the generated click but may not vibrate.
