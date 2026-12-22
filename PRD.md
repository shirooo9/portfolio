# PRD — Personal Engineering Portfolio

## 1. Objective

Build a fast, clean, single-page technical portfolio inspired by the layout structure, typography, and structured-code aesthetic in `references/`. The site must present engineering projects with clarity and credibility for recruiters, engineering managers, and collaborators.

## 2. Visual System

- **Reference Basis:** Follow the visual hierarchy, section spacing, border subtlety, and surface contrast from `references/01-hero.png` through `04-stack-contact.png`.
- **Typography:**
  - Headings & Body: Clean geometric/neo-grotesque sans-serif (`Inter` or `Plus Jakarta Sans`).
  - Technical Labels, Indices, Tags & Code/Terminal Blocks: Monospace (`JetBrains Mono`).
- **Color Direction:** High-contrast minimalist palette (default dark or clean light with optional theme toggle—match the primary tone shown in `references/`). Use 1 restrained accent color for active states, status dot, and links.
- **Layout:** Centered max-width container (`max-w-5xl` or `max-w-6xl`), consistent vertical section rhythm, crisp `1px` dividers/borders.

## 3. Section-by-Section Requirements

### A. Sticky Navbar

- Left: Minimal brand/name monogram or handle.
- Center/Right: Anchor links (`About`, `Expertise`, `Work`, `Stack`, `Contact`) with active-section highlight on scroll.
- Mobile: Clean collapsible menu drawer without layout shift.

### B. Hero (`references/01-hero.png`)

- Top availability indicator pill (subtle pulsing green dot + status text).
- Bold display name & focused role headline.
- 1–2 line positioning statement.
- Primary CTA (`View Selected Work` smooth scroll) + Secondary CTA (`Contact / Copy Email` or `Download CV`).
- Compact horizontal stats/metrics strip at the bottom of the hero (3–4 concise items).

### C. About & Expertise (`references/02-about-expertise.png`)

- **About & Now:** Two-column layout on desktop—concise engineering narrative on the left, a compact `"Now"` status card on the right showing current focus and location.
- **Expertise:** Structured grid or interactive tab/card layout highlighting core domains (e.g., Industrial Digitalization & IIoT, Full-Stack Web Systems, Embedded & Hardware Interfacing, Computer Vision & Automation), each with a crisp description and 3–4 monospace tech tags.

### D. Selected Work (`references/03-work.png`)

- Showcase 4 core projects styled with a subtle terminal / structured-JSON or technical-spec card aesthetic matching `references/03-work.png`.
- Each project card displays:
  - Index number (`01`, `02`, ...), project title, category badge, and year.
  - Short problem-and-solution summary.
  - Key technical highlights / architecture bullet points (3–4 crisp lines).
  - Monospace tech stack pills.
  - Optional action links (GitHub / Case Study / Live Demo — render cleanly only if URL is provided).
- Optional subtle category filter (`All`, `Full-Stack`, `IIoT / Industrial`, `Hardware & Vision`) if it fits cleanly without clutter.

### E. Tech Stack (`references/04-stack-contact.png`)

- Grouped cleanly by technical category (Languages, Web & Backend, Industrial & Data Pipelines, Hardware & Embedded, Infrastructure & Tools).
- Scannable badge/list layout with subtle hover states—no gimmicky percentage skill bars.

### F. Contact & Footer (`references/04-stack-contact.png`)

- Direct contact section with a one-click **"Copy Email"** button (shows `"Copied!"` toast/inline feedback).
- Clean social/profile icon links (GitHub, LinkedIn, Email).
- Minimal footer with copyright year and subtle `"Back to top"` anchor.

## 4. Non-Functional Requirements

- Responsive across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).
- Smooth anchor scrolling and keyboard-accessible focus states.
- Zero console warnings and clean production build (`npm run build`).
