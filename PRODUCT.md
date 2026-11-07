# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output). Source on GitHub; deployed to Netlify (hosting, the contact form via Netlify Forms, and redirects from the old Squarespace URLs). Content lives in Markdown; publishing is a commit.

## Users

1. **Hiring leaders and recruiters** weighing Nathan for a senior Design and Product leadership role. They scan quickly, often on a phone from LinkedIn, and need to see level, scope, track record and how he leads within a minute.
2. **Design and product peers** who may read his writing, use his agent skills, or invite him to speak, mentor or join a panel.

## Product Purpose

Personal site for Nathan Streater, Head of Design and Product at Coles (Sydney), replacing his Squarespace site at nathanstreater.au. It presents who he is, how he leads, his experience and his life outside work. Over time it becomes the home for case studies, writing and the agent skills he builds. Success: a hiring leader understands his seniority and approach within a minute, and peers have a reason to come back.

## Positioning

A design leader whose site is written for both humans and agents: every page has a plain Markdown twin (Human/Agent toggle, `/page.md`, `llms.txt`), and the planned Thinking section will publish agent skills he actually uses alongside his writing. 15 years designing for retail, e-commerce, sport, local government and household brands; leads a team of around 50 across Design and Product; works side by side; at his best on messy problems.

## Operating Context

- Hiring leaders often arrive from LinkedIn or a recruiter link, frequently on a phone.
- Peers may arrive via an agent or AI search; the Markdown twins and `llms.txt` serve them.
- Nathan maintains the site himself, partly as a way to learn agent skills and tooling.

## Capabilities and Constraints

- Pages: Home, Work, Life (with a Japan 2026 gallery), Contact and a 404. **Thinking** (writing plus agent skills) is planned but hidden from navigation until the first real piece exists.
- Work is the experience timeline, teaching, recognition and education. **No career chart:** a month grid and a staircase were both tried and removed as too complex. **Case studies come later**, subject to employer confidentiality.
- Human/Agent toggle with Markdown twins of each page and an `llms.txt`.
- Light and dark themes following the system, with a manual toggle.
- Page transitions with a reduced-motion fallback.
- Contact is a form (Netlify Forms) for two reasons to reach out: needing support, or just wanting to jam (partnering, a panel, or no agenda). No email address is published.
- Japan 2026 is curated while keeping every place visited (all five regions).
- Old Squarespace URLs redirect to their new homes (`public/_redirects`).

## Brand Commitments

- Name and domain: Nathan Streater, nathanstreater.au.
- Voice: warm, casual Australian, first person ("Let's jam", surfer, gamer, dog dad to Bindi). Plain and specific, not corporate. Full rules in `TONE.md`.
- Must not look or read "too AI". Design system in `DESIGN.md`.
- **No invented copy.** Rewrites tighten Nathan's own words; new claims need his confirmation.
- **Employer confidentiality:** describe work at the level already public; never name internal programs, unlaunched products or colleagues.

## Product Principles

1. **Evidence over claims.** Show dates, roles, recognition and real work; never pad with generic statements.
2. **No empty rooms.** A section ships only when it has real content; hide it until then.
3. **Say it once.** Each fact has one home; other pages link to it rather than repeating it.
4. **Equal for humans and agents.** Every page reads well as designed HTML and as plain Markdown.

## Accessibility & Inclusion

Target: WCAG 2.2 AA. Keyboard support, visible focus, contrast checks, reduced motion and automated axe checks in the Playwright suite (`npm test`).
