# nathanstreater.au

The personal site of Nathan Streater, Head of Design and Product at Coles in Sydney. Live at [nathanstreater.au](https://nathanstreater.au).

It's a small, static site written for both people and agents: every page has a plain Markdown twin (try the Agent toggle in the nav, or add `.md` to any URL), and [`/llms.txt`](https://nathanstreater.au/llms.txt) points AI tools at them.

## How it's built

- **[Astro](https://astro.build)**, static output, no framework on the client. A few small scripts handle the nav, theme, Agent view and contact form.
- **Type:** Brygada 1918 and Schibsted Grotesk, self-hosted via Fontsource, on an 8px type and spacing system.
- **Design system:** [`DESIGN.md`](DESIGN.md) records the tokens, components and rules ("The Field Notebook": cool paper, blue-black ink, one ultramarine highlighter, crayon stickers as the only warmth).
- **Voice:** [`TONE.md`](TONE.md) is the writing guide every page follows.
- **Hosting:** Netlify, with Netlify Forms for contact, `public/_redirects` for old URLs and `public/_headers` for security headers.
- **Made with:** Claude Code and the [Impeccable](https://impeccable.style) design skills, from Nathan's own copy, photos and drawings.

## Run it

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm test           # Playwright: every page at phone, tablet and desktop, axe accessibility checks, screenshots
npm run test:update  # accept new screenshots after an intended visual change
```

Copy `.env.example` to `.env` to set the address the contact form's local fallback opens (there's no Netlify locally).

## Structure

```text
src/pages/        pages (Home, Work, Life, Japan 2026, Contact, 404) and their .md twins
src/content/      the Markdown twins
src/components/   nav, closing, cursor
src/data/         career dates, Japan photo regions and alt text
src/styles/       tokens and shared page grammar
public/           stickers, logos, icons, share images, llms.txt, redirects, headers
tests/            Playwright suite and screenshot baselines
```

## Licence

Code is MIT. Content (writing, photos, stickers and drawings, design notes) is © Nathan Streater, all rights reserved. See [LICENSE](LICENSE).
