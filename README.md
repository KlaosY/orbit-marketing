# ORBIT

> Growth that pays back.

A demo website for **ORBIT**, a fictional performance marketing agency in Brooklyn. Five hand-coded HTML pages with **deep midnight navy + aurora gradients + glass-morphism cards + animated stat counters**.

**Live:** [orbit-marketing.vercel.app](https://orbit-marketing.vercel.app)

---

## The brief

Performance marketing agency websites typically fall into two failure modes: bland corporate (SaaS-template clones) or over-stylized portfolio dribbble (no copy, no metrics, no booking process). ORBIT had to look like a serious agency that actually moves numbers — without looking like a SaaS landing or a design studio.

Aesthetic direction: **deep midnight navy** primary BG with subtle **aurora gradient glow** (violet→cyan→pink radial gradients), **glass-morphism cards** (`backdrop-filter: blur`), **chunky modern display** (Bagel Fat One) over **modern variable sans** (DM Sans), with **pixel-style monospace** (Doto) for indices and labels. **Big animated stat counters** that tick up on viewport entry. The visual feels confidently tech-forward — Linear-adjacent but louder, with the gradient/glow vocabulary of a 2026 agency that ships its own case studies in code.

This is the fifth and final piece of a portfolio that deliberately covers four contrasting aesthetics — see the [palette tracker](#palette-tracker) below.

---

## Pages

| Page | Notes |
|---|---|
| **Home** (`/`) | Aurora hero with animated stat strip (`$240M moved · +340% lift · 4.2x ROAS · 42 brands`), 6 client logos, 4 service channels in glass cards, 3 featured case studies with metric chips, manifesto pull-quote, big-CTA card |
| **Work** (`/work.html`) | Page hero, filter chips (DTC/B2B/Paid social/Search/Email/CRO), 8 case study cards each with overlay metric chip and 2-3 stats (Revenue/ROAS/CAC/LTV/Churn) |
| **Capabilities** (`/capabilities.html`) | 5 channel sections each with platforms (tags) + KPI columns (target ROAS, creatives/week, etc.) |
| **Studio** (`/studio.html`) | Manifesto + "what we don't do" checklist, 3-phase process, 4-person team with gradient avatars, awards list, 2x big CTAs |
| **Contact** (`/contact.html`) | Contact info card with email/address/booking status, 6-field pitch form with success state, 6-question FAQ, Organization schema.org structured data |

Plus a sticky glass header with **pulsing ONLINE status indicator**, a colophon footer with the brand mark watermarked at 6% opacity, mobile responsive at 980px and 560px breakpoints.

---

## Stack

- **HTML5** semantic
- **CSS** — custom properties, `backdrop-filter` for glass, `clamp()` for fluid type, CSS-only animated aurora background, gradient `-webkit-background-clip: text` for the headlines
- **Vanilla JS** (`main.js`) — about 80 lines:
  - `IntersectionObserver`-driven count-up animation (works on any `[data-count]` element, supports prefix `+` / `$` and suffix `%` / `x` / `M`)
  - Aurora layer (CSS keyframes, no JS)
  - Mobile nav, active link marking, form success transition, work filter chips, live clock
- **Google Fonts** — Bagel Fat One (display), DM Sans variable (body), Doto (mono/labels)
- **schema.org Organization** on the Contact page

Zero dependencies. Five HTML files + one CSS + one JS. Loads under a second.

---

## Design system

| Token | Value |
|---|---|
| BG primary | `#0A0F2E` (deep midnight navy) |
| BG secondary | `#13182E` |
| BG deep (footer) | `#06091F` |
| Glass surface | `rgba(255, 255, 255, 0.04)` with `backdrop-filter: blur(20px)` |
| Ice white text | `#E8ECFF` |
| Slate muted | `#7B82A3` |
| Border | `#252B4A` |
| Accent — violet | `#7C3AED` |
| Accent — cyan | `#00E5FF` |
| Accent — pink | `#EC4899` |
| Accent — green | `#10F5A3` |
| Display | **Bagel Fat One** |
| Body | **DM Sans** (variable) |
| Mono | **Doto** |

The aurora is built from three radial gradients (violet top-left, cyan bottom-right, pink center) animated with a 28-second `ease-in-out infinite alternate` translate + scale. Headlines use `linear-gradient` clipped to text with `-webkit-background-clip: text`. Cards get a subtle gradient stroke via a `::before` pseudo with masked-composite trick.

Full tokens in [`styles.css`](styles.css) under `:root`.

---

## Local development

```bash
git clone https://github.com/KlaosY/orbit-marketing.git
cd orbit-marketing
open index.html
```

Or with any static server:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

That's it.

---

## Palette tracker

This is one of five portfolio demos, each in a deliberately different aesthetic family:

| # | Background | Display | Vibe |
|---|---|---|---|
| 1 [Closer.ai](https://github.com/KlaosY/closer-ai-landing) | Warm cream paper | Instrument Serif italic | Editorial newspaper |
| 2 [Latitude Coffee](https://github.com/KlaosY/latitude-coffee) | Bone white | Bricolage Grotesque | Modernist e-com |
| 3 [Sediment](https://github.com/KlaosY/sediment-wine-bar) | Deep oxblood (dark **warm**) | Fraunces variable serif | Late-night cellar |
| 4 [HEATER](https://github.com/KlaosY/heater-studio) | Acid lime (bright light) | Anton ultra-condensed | Contemporary acid punk |
| **5 ORBIT** | **Deep midnight navy (dark COOL)** | **Bagel Fat One + Doto pixel** | **Tech-confident performance** |

---

## About

Designed and built by **[Klaos](https://github.com/KlaosY)** as a portfolio demo. Available for freelance work on agency websites, brand systems, and hand-coded marketing pages.

- 📨 [klaossy@gmail.com](mailto:klaossy@gmail.com)
- 🐙 [github.com/KlaosY](https://github.com/KlaosY)

---

## License

Code: [MIT](LICENSE) — fork, learn, remix. The brand "ORBIT", the team bios, the case studies (Stellar Outdoors, Halcyon Tea, etc.), the metrics, and the copy are demo content for this portfolio piece; please don't pass them off as your own work.
