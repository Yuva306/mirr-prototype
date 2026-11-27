# Mirr — clickable prototype

Built from Figma file `ikm1yHQDxgWjNpL1FZ4xyk`, page **Inmobi - Prototype** (37 frames). Every screen in
`screens/*.tsx` is the Figma Dev Mode code for its node (`data-node-id` attributes are kept), with the
interactions added on top. All images and icons were downloaded from Figma into `assets/`.

## Run

```
./run.sh
```

Then open http://localhost:5180. It needs only the Python 3 that comes with macOS (Node isn't installed on
this machine, so React + TypeScript are compiled in the browser by the bundled Babel). Fonts (DM Sans,
Inter, Playfair Display) load from Google Fonts, so you need an internet connection to get the exact type.

- The prototype starts on the Splash screen. `#<route>` in the URL opens any screen directly.
- The panel to the left of the phone (a dropdown on narrow windows) jumps to any screen, including the
  OS surfaces: **Lock Screen** (the notification in place, the 3 nudges, the banner card) and **Home Screen**
  (widgets in place, plus each widget and the proactive chat card on its own).

## Interactions

- **Tap**: every link from the brief's navigation map. Back arrows slide back; forward taps push in.
- **Hover / press**: every button, chip, icon, card and row brightens on hover and scales down (0.96) on
  press, springing back on release.
- **Swipe to rate** (Suggested Styles card and the For You hero card): drag left or right. Past ~90 px, or
  with a fast flick, the card flies off with spring physics. A shorter drag springs back to the centre. The
  thumbs-up and thumbs-down buttons run the same exit animation. On For You the next look card rises from
  behind; on Suggested Styles the exit lands on For You.
- **Lock-screen nudges**: swipe between the 3 variants. The page dots follow the active one, and each
  variant's tap goes to its own screen.
- **Home Widget – Large**: the look thumbnails sit in a draggable carousel with momentum and rubber-band
  edges.
- **Composers / inputs**: "Your name" is a real text field with a focus state. The "Ask Mirr" composers show
  focus (caret plus border and background change) and then open their linked chat screen.
- Long screens (For You feed, Product, Settings, Your Styles, Likes, Midchat) scroll inside the phone.

## Structure

- `index.html`: loads the vendored React 18, Babel and Tailwind (browser build), then the screens.
- `app.tsx`: route table (the state machine), device frame, transitions, navigator panel.
- `screens/lib.tsx`: spring integrator, `SwipeCard`, `Pager`, `DragCarousel`, `Composer`, `MaskIcon`.
- `styles.css`: hover, press, focus and transition styles.
- `tools/localize.py`: downloads the Figma asset URLs in a screen file and rewrites them to `assets/`.
- `tools/serve.py`: static server with caching turned off.

## Hosting on GitHub Pages

The prototype is plain static files (no build step), so GitHub Pages can serve it as-is:

1. Push this folder to a GitHub repository (branch `main`).
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pick `main` and `/ (root)`, and click **Save**.
3. After a minute or two it's live at `https://<your-username>.github.io/<repo-name>/`.
   Deep links work too, e.g. `…/<repo-name>/#forYou`.

`.nojekyll` tells Pages to serve the files exactly as they are.
