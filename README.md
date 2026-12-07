# Trickspotter

**Live site: [trickspotter.org](https://trickspotter.org)**

Online safety for kids, teens, parents and teachers.

A free, open source website that teaches kids (9 to 12) and teens (13+) how to recognise online dangers such as grooming, sextortion, AI deepfakes, scams and bullying, and what to do about them. With a practical guide for parents and ready-to-use lesson plans for teachers.

- No ads, no cookies, no tracking, no accounts, no external scripts or fonts
- Progress (badges) is stored only in the visitor's own browser
- Plain HTML, CSS and JavaScript, no build step
- Quick exit button on every page (or press Escape three times)
- "Read to me" button using the browser's built-in voice, for younger or struggling readers

## Pages

| Page | For | What's in it |
| --- | --- | --- |
| `index.html` | Everyone | Start page, choose your path, 5 golden rules |
| `kids.html` | Ages 9 to 12 | 9 levels with practice situations, badges and a printable certificate |
| `teens.html` | Ages 13+ | 10 topics: manipulation, sextortion, deepfakes, relationships, privacy, security, scams, algorithms, helping friends, action plan |
| `parents.html` | Parents and carers | Conversation starters by age, how to react, warning signs, settings by age, family tech agreement |
| `teachers.html` | Teachers, youth workers | Safeguarding guidance and 8 lesson plans |
| `tools.html` | Everyone | Image removal, reporting, parental controls, DNS filters, password tools, age ratings |
| `help.html` | Anyone in trouble | Immediate steps, helplines, image removal |
| `about.html` | Everyone | Teaching approach, privacy, licence |

## Repository layout

| Folder | What's in it |
| --- | --- |
| `site/` | The live website, exactly as it is published. Shared CSS and JavaScript are in `site/assets/`. |
| `build/src/<lang>/` | Source files for each page and language. Edit these, not the generated pages. |
| `build/build.py` | Turns the source files into the pages in `site/`, with header, footer, language switcher, SEO tags, `sitemap.xml` and `robots.txt`. |
| `build/check.py` | Optional browser test (Playwright): opens pages, plays all levels, reports JavaScript errors. |
| `netlify.toml` | Hosting settings: publish `site/`, no build step, security headers. |

## Run locally

Open `site/index.html` in a browser. That's it.

## Making changes

1. Edit a page in `build/src/<lang>/`, or a file in `site/assets/`.
2. Run `python3 build/build.py` (Python 3, no packages needed).
3. Commit both the source and the regenerated `site/` folder. Netlify publishes `site/` automatically.

## Editing content

- Kids and teen levels live in the `window.TRACK` object inside `build/src/<lang>/kids.html` and `teens.html`. Each level has an intro, a list of points, a rule, optional "power moves" and "things you can say", and practice `scenarios` with one best answer and feedback for every option.
- Answer options are shuffled every time, so the best answer is never in a fixed position.
- The quest engine is `site/assets/quest.js`. Shared art (original SVG characters) and the quick exit are in `site/assets/common.js`.

## Languages

The site is available in English (root), Dutch (`/nl/`), German (`/de/`), French (`/fr/`) and Spanish (`/es/`). Each language folder has the same eight pages, with helplines and reporting services for the countries where that language is spoken. Interface text for the quest engine (buttons, feedback) lives in `window.I18N` in `site/assets/common.js`.

The pages are generated from simple source files with `build.py` (in `build/`). The build adds the shared header, language switcher, `hreflang` and canonical tags, and writes `sitemap.xml` and `robots.txt`.

To add a language:

1. Add a folder `build/src/<code>/` with the eight pages, translated from `build/src/en/`.
2. Add the interface strings for that language to `window.I18N` in `site/assets/common.js` and the header strings to `build/build.py`.
3. Replace the helplines and reporting services with ones for that language's countries, checked against official sources.
4. Keep the language simple, calm and never graphic. Have a native speaker review it.

## Content principles

- Teach patterns and warning signs, never detailed scripts that could be misused.
- Never frighten. Fear makes children hide problems instead of telling.
- Always repeat: it is never the child's fault, and telling an adult is always right.
- Never advise anyone to save or screenshot sexual images, even as evidence.
- Check helplines and links at least twice a year.
- **Have new or changed content reviewed by a child protection professional before publishing.**

## Contributing

Found a mistake, an outdated helpline or a broken link? Please [open an issue](https://github.com/freedomappsprivacy/trickspotter/issues). Translations and reviews by native speakers or child protection professionals are very welcome.

An initiative by the team of Farel Jasin Abba.

## Licence

Code: MIT. Content (text and illustrations): CC BY-SA 4.0. See `LICENSE`.
