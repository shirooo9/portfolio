# AGENTS.md

## Role & Source of Truth

You are building a personal engineering portfolio web application.
Before writing code, always consult:

1. `PRD.md` for architecture, sections, and interaction requirements.
2. `content.md` for all copy, project details, and links. Never invent placeholder text or fake metrics.
3. `references/` screenshots for visual hierarchy, spacing rhythm, typography contrast, and component structure.

## Tech Stack (Locked)

- Framework: React + Vite + TypeScript (strict mode)
- Styling: Tailwind CSS
- Icons: `lucide-react`
- Motion: `framer-motion` (subtle, purposeful transitions only)
- Do NOT install extra UI libraries (MUI, Chakra, Bootstrap, etc.) without explicit approval.

## Code Architecture

- Keep all portfolio text, stats, projects, skills, and links inside `src/data/portfolio.ts` mapped directly from `content.md`.
- Build one modular component per page section under `src/components/sections/` (`Navbar.tsx`, `Hero.tsx`, `AboutExpertise.tsx`, `Work.tsx`, `TechStack.tsx`, `ContactFooter.tsx`).
- Keep components clean, typed, and responsive (mobile-first, tested at 375px and 1440px).

## Visual & Design Guardrails

- Match the crisp, technical-minimalist aesthetic in `references/`: generous whitespace, subtle 1px hairline borders, strong typographic hierarchy, and monospace accents for labels, indices, status badges, and technical metadata.
- FORBIDDEN: generic AI gradients (neon purple/blue blobs), heavy drop shadows, cluttered cards, bouncy/excessive animations, or unstyled default scrollbars.
- Respect `prefers-reduced-motion` for all animations.

## Execution & Verification Rules

- Follow `PLAN.md` strictly, one phase/section at a time. Never jump ahead to build the entire site in one pass.
- After completing any phase or edit, ALWAYS run:
  - `npm run build` (must succeed with zero TypeScript or Vite errors)
- Report what files changed, confirm the build passed, and wait for review before moving to the next phase.
