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
- Editorial aesthetic: generous whitespace, consistent section spacing; restrained hover effects; no exaggerated animation.
- **User feedback on animation**: the earlier 3D mouse-tilt parallax hero "was not looking good" — replaced with an "Evidence Orbit" concept: glowing teal/navy core labelled "Real-World Evidence", slowly rotating dashed orbit with four stage pills (Question, Design, Analysis, Evidence) staying upright as they circle, gold pulse traveling the ring, pulsing satellite dots, floating lifecycle card. Slow continuous motion (not reactive) chosen so it always looks composed; respects reduced motion. User has license to let assistant pick hero animation concepts freely.
- **Modern card style** (explicit user request): buttons ("Discuss a Project", "Explore Our Services", all buttons) use generous rounded corners, subtle gradient, soft shadow that deepens/lifts on hover. Same rounded + shadowed treatment on the About/Introduction flowchart (MindMap) boxes — four branch boxes and central navy box — with gentle hover lift.
- Scroll animations: fade-up sections, staggered card reveals — respecting `prefers-reduced-motion`.
- Sticky nav with backdrop on scroll, functional mobile hamburger menu, active page indication; all buttons have real destinations.
- No stock photos; founder portrait is a typographic placeholder until a photo is supplied.
- Publications rendered as editorial cards (title, journal, year, authors) with a "View Publication" button slot reserved for future DOIs/URLs.
- Accessibility: contrast, keyboard nav, visible focus states, labelled form fields, semantic HTML.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react; no extra UI/icon packages beyond what `.bolt/prompt` allows; `@/` path alias for all modules; react-router for the five routes.
- Hero animation built in code (no extra libraries) to honor the minimal-dependency constraint.
- Contact form persists enquiries to a Supabase `enquiries` table (secure, non-public read), with success/error states, privacy note, and documented integration-ready behaviour.
- SEO: per-page titles, meta descriptions, Open Graph, canonical tags, semantic headings, natural use of RWE/HEOR/pharmacoepidemiology terms.
- Performance: lazy-loaded images, minimal dependencies, lightweight animations, no layout shifts.
- Pre-completion QA checklist: all links, CTAs, mobile menu, form behaviour, responsive layouts, broken images, console errors, per-page content.

## Open questions & assumptions

- Official contact email and LinkedIn URL needed (shown as labelled placeholders in footer/contact).
- Founder photograph: awaiting asset if one will be used.
- Founder metrics (14 publications, 26 presentations/posters) pending confirmation; 2011 founding/career year assumed.
- Publication DOIs/URLs to be added later — slot reserved, none fabricated.
- Final domain unknown; canonical URLs use a placeholder.
- Evidence Orbit speed may need tuning — user to review and can request faster/slower in one step.