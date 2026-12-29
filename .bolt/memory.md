# Project memory

## Product intent & audience

- **Meritas Evidence** — five-page site (Home, Services, About, Publications, Contact) for a boutique real-world evidence (RWE) / HEOR consultancy founded by Mahek Garg, PhD, MS (Gurugram, India).
- Audience: pharmaceutical/biotech professionals needing observational study support from concept to manuscript. Site must feel like a credible, established, premium scientific consultancy — clarity and scientific credibility over visual gimmicks.
- Services covered: study concept/protocol, feasibility, cohort/endpoint definitions, RWD analysis, manuscript support, senior study review. Engagement models, four-stage approach, and therapy areas (infectious diseases, oncology) are site content.
- Founder's Merck/Genentech/Novartis history is personal career background only — never presented as Meritas clients. Company does not own or provide the third-party datasets it works with.

## Brand personality & voice

- Professional, confident, precise, understated; scientifically accurate but understandable; no generic filler, no exaggeration, no AI/tech-startup framing.
- Content integrity rules: no invented clients, testimonials, awards, DOIs/URLs, contact details, or publication metrics; use clearly labelled placeholders when info is missing. Metrics "14 publications / 26" are pending founder confirmation.

## Visual design & UX direction

- Palette: deep navy + warm white with refined accent tones; DM Serif Display (headings) + Manrope (body).
- Editorial aesthetic: generous whitespace, consistent section spacing, card designs, button styles, border radii; restrained hover effects (colour transitions, small arrow movement, gentle elevation, underline transitions); no exaggerated animation.
- Scroll animations: fade-up sections, staggered card reveals, subtle image movement — all respecting `prefers-reduced-motion`.
- Sticky nav that gains backdrop on scroll, functional mobile hamburger menu, active page indication, smooth scrolling; all buttons must have real destinations.
- **Hero visual**: 3D parallax scene (replaced the earlier abstract data-network graphic) with evidence-themed layers — background data grid, patient-pathway curves connecting data points, glowing cohort target with orbiting rings, floating gold patient data points. Layered depth reacts to mouse/touch tilt; background moves least, foreground most; eases back to flat on cursor exit.
- Floating result cards in hero show real study outputs (e.g. "Cohort identified — n = 12,470", hazard ratio with CI); the study-lifecycle pill (Question → Design → Analysis → Evidence) floats on the front layer. Scene is decorative (`aria-hidden`) and respects reduced motion.
- No stock photos; founder portrait is a typographic placeholder until a photo is supplied.
- Publications rendered as elegant editorial cards (title, journal, year, authors) with a "View Publication" button slot reserved for future DOIs/URLs.
- Accessibility: contrast, keyboard nav, visible focus states, labelled form fields, semantic HTML.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react; no extra UI/icon packages beyond what `.bolt/prompt` allows; `@/` path alias for all modules; react-router for the five routes.
- Hero parallax built in code (no extra libraries) to honor the minimal-dependency constraint; strength of tilt left adjustable pending user feedback.
- Contact form persists enquiries to a Supabase `enquiries` table (secure, non-public read), with confirmation on success, error state on failure, privacy note, and clearly documented integration-ready behaviour.
- SEO: per-page titles, meta descriptions, Open Graph, canonical tags, semantic headings, natural use of RWE/HEOR/pharmacoepidemiology terms — no keyword stuffing.
- Performance: lazy-loaded images, minimal dependencies, lightweight animations, no layout shifts.
- Pre-completion QA checklist: all links, CTAs, mobile menu, form behaviour, responsive layouts, broken images, console errors, per-page content.

## Open questions & assumptions

- Official contact email and LinkedIn URL needed (shown as labelled placeholders in footer/contact).
- Founder photograph: awaiting asset if one will be used.
- Founder metrics (14 publications, 26 presentations/posters figure) pending confirmation; 2011 founding/career year assumed.
- Publication DOIs/URLs to be added later — slot reserved, none fabricated.
- Final domain unknown, so canonical URLs use a placeholder pending confirmation.
- Hero parallax tilt intensity not yet user-validated (couldn't be visually previewed); awaiting feedback on stronger vs. gentler motion.