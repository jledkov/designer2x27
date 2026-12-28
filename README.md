# Designer2X27

Will you still be a designer in 2027? A roast forecast for product designers: six brutal questions, one archetype, a chance of still being a designer, and a square card to share. English and Russian. Answers stay in your browser.

A PWA built on [LEDS](https://github.com/jledkov/ledkov-design/tree/main/leds): plain HTML and CSS, no build step.

## Run

```bash
python3 -m http.server 8000   # then open http://localhost:8000/
```

## Data

Language, theme, quiz progress and the last result stay in this browser (`localStorage` and `sessionStorage`, keys start with `designer2x27.`). Quiz answers are not sent anywhere. Page views are counted with Vercel Web Analytics. Settings can delete the local data.

## Release

Bump the version in `CHANGELOG.md` and Settings, bump `CACHE` in `sw.js`, run the LEDS PWA check, deploy to `https://designer2x27.ledkov.design/`.

## License

MIT
