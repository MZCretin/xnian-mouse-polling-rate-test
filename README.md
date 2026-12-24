# Mouse Polling Rate Test

Move your mouse to estimate the event rate in Hz. Inspect sample count and average time between browser movement events.

**[Try the live online demo](https://xnian.app/tests/mouse-polling-rate-test/?utm_source=github&utm_medium=referral&utm_campaign=mouse_polling_rate_test)**

## Run locally

Download this repository, extract it, and serve its directory with Python 3.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. Keep all repository files together. The application is ready to use without a build step. A current browser is required. Camera and microphone tools require browser permission and a secure origin such as localhost or HTTPS. Video features depend on browser codec support and available memory.

## Source

- index.html contains the English interface.
- app.js contains the readable application logic and bundled dependencies.
- styles.css contains the responsive styling.

## Privacy

Files are processed on your device. The standalone tool contains no analytics or upload endpoint. Demo links open XNian Studio with GitHub referral parameters.

## How to estimate mouse polling rate

1. **Move continuously.** Make quick small circles inside the pad. Keep the pointer away from the edges to avoid gaps.
2. **Compare settings.** Reset after switching the mouse profile. Use the same browser, speed and surface for both runs.

## Frequently asked questions

### Why is the result below the advertised rate?

Browsers can batch movement samples or limit timestamp precision. This measures delivery to the page. It cannot verify the hardware USB configuration.

### Why does the reading change when I stop?

The test needs continuous motion. A pause separates sample runs so idle time does not lower the next reading.

## License

MIT © 2026 MZCretin. See [LICENSE](LICENSE).
