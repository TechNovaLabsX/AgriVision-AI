# AgriVision AI

Keep a plant observation, preview a photo on your device, and compare visible signs against an illustrative checklist. No AI model or disease diagnosis is included.

## Run

Open `index.html` in a modern browser, or host the four static site files on an HTTPS static host. No packages, backend, API keys or sign-in are required. Opening the page never calls an external service.

## Try it

Load the fictional observation and check the sign guide. Optionally preview a local image, then download the observation as plain text. The export excludes the photo. Clear the workspace or reload to discard unfinished inputs. The guide is observational only, not diagnosis or plant treatment advice.

## Files

- `index.html`: Accessible page and controls.
- `style.css`: Responsive styling.
- `fixtures.js`: Fictional/illustrative example data.
- `script.js`: Local project behavior.
- `verify.py`: Browser smoke test. Requires Python Playwright and Chromium; run `python verify.py` (or set `CHROME_PATH` for a custom Chromium binary).

Developed by Mr E HEMANATHAN
