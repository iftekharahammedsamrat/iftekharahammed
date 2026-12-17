# Handoff — UK plumber AI receptionist website

Prepared: 17 December 2026
Owner: Iftekhar Ahammed Samrat

This package contains the static website for **iftekharahammedsamrat.com** plus the current instruction file (`website-all-fixes-compact.md`). The site is plain HTML/CSS/JS. There is no build step. Open `index.html` or run `python serve.py` for a local preview.

## What the site is

A trust-first, demo-led sales website for a managed AI voice receptionist aimed at UK plumbing and heating firms with roughly 2–5 engineers. Public content is UK English. The owner deploys by uploading files to GitHub `main`; Vercel deploys automatically.

## Current status of the 14 compact changes

Applied in this package:

1. Charge wording changed to “states the charge before booking is confirmed” / “charge agreed before booking”.
2. Gas safety block and FAQ answer print 0800 111 999, leave the property, call from outside, “No booking, no details taken.”
3. “Share your view” survey link removed.
4. Footer copyright and name use “Iftekhar Ahammed Samrat”.
5. Demo is labelled a recorded demo, 3:13, with the required disclosure sentence, poster, native controls, no autoplay/loop, scenario timestamps (gas from about 2:30), and no invented transcript.
6. Homepage mobile header is a compact single line with a visible one-row section navigation; the hero WhatsApp button is smaller on mobile; sticky offsets are set so the fixed header does not cover anchored content.
7. Repetition reduced: fictional/no-testimonial honesty appears in hero, demo and footer; owner-control content is merged into “How it works”; FAQ trimmed to 7; copy targets 2–5-engineer firms.
8. Founding pilot strip sits directly after the demo with the exact supplied wording and a flippable status line.
9. Pilot mechanics cover cap behaviour, continuation rate in writing, day-7 review areas and no automatic-pause promise.
10. Fictional job-sheet panel added with the required fields and “Fictional example” label.
11. Small honest comparison added for voicemail, missed-call text-back and human answering services, with no statistics.
12. WhatsApp prefills ask for trade, service area and one call scenario; same number; email is shown in the hero.
13. Answering mode/routing, Google Calendar as the demonstrated diary, other systems checked before a pilot, and data processors (Retell AI, Twilio, n8n, Google Calendar, Airtable) are stated plainly.
14. OG/Twitter metadata, canonical URLs, favicon/apple touch icon, Service + FAQ JSON-LD, responsive founder photo, woff2 fonts, semantic headings, visible focus, reduced-motion support and no analytics/tracking.

Secondary pages were also brought into line on 17 December 2026: blog WhatsApp prefills and 2–5-engineer wording, Twitter cards and apple-touch icons, article gas/diary wording, privacy processors/routing/diary statements and dates, terms pilot wording, sitemap dates and llms.txt audience/recorded-demo wording. Re-run the checks below after any edit.

## Hard rules — do not break these

- Do not invent prices, statistics, testimonials, client results, support hours, reply-time promises, retention periods or contract terms.
- **SwiftPipe is a fictional demo firm** and must stay clearly labelled fictional. The **£65 including VAT** charge is SwiftPipe’s demo example, not the owner’s price.
- Keep the current design, colours, URLs, demo video, WhatsApp number, email, blog/privacy/terms pages and founder photo. Do not redesign.
- Canonical host is `https://www.iftekharahammedsamrat.com` (use `www` everywhere).
- WhatsApp: `+8801572939017`. Email: `iftekhar@iftekharahammedsamrat.com`.
- The old Gmail address must not appear.
- No analytics, advertising trackers, cookie banner, conversion-event hooks or remote font requests.
- The founding pilot is one place for the first suitable firm: 7 days free, up to 60 minutes of live customer calls, subject to fit and availability, then a waiting list. Never advertise an open free trial for everyone.
- The demo is a recording, not a live call. Do not add captions or a verbatim transcript unless accurately transcribed from the audio.

## Key files

- `index.html` — homepage
- `styles.css` — all styling
- `script.js` — WhatsApp links, pilot status, demo seek, email dialog, mobile menu, reveal animations
- `site-config.js` — WhatsApp number/message, email, `pilotStatus: "open" | "taken"`
- `blog/` — blog index and article
- `privacy.html`, `terms.html`
- `sitemap.xml`, `robots.txt`, `llms.txt`, `favicon.svg`
- `assets/` — demo video, poster, founder photo and responsive variants, apple touch icon, fonts

## Pilot status switch

In `site-config.js`, set `pilotStatus: "taken"` when the place is filled. The homepage status line, chip, note and CTA labels switch to waiting-list wording. Default is `"open"`.

## Deployment

Upload the changed files to the GitHub repository’s `main` branch using the GitHub web interface. Vercel will rebuild automatically. After deployment, hard-refresh and check the homepage, blog, privacy and terms pages, plus the WhatsApp and email links.

## Useful checks

- `python serve.py` starts a local preview (default port 4173).
- Validate JSON-LD, canonical URLs, internal links and FAQ schema/text parity after any edit.
- Check there is no horizontal overflow at 390 px, the section navigation stays on one row, and anchored sections are not hidden under the fixed header.
