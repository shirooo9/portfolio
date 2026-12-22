# Imam Riyanto’s portfolio build plan

## Visual direction

Use [Soumya’s live portfolio](https://soumya-portfolio.pages.dev/) to clarify the eight desktop screenshots in `references/Screenshot 2026-12-22 HHMMSS.png`. Times below identify each capture. Follow `PRD.md` for scope and behavior and `content.md` for portfolio content.

- **Palette.** Use the live site's dark CSS values for background `#0C0D10`, panels `#141619`, primary text `#F4F5F7`, muted text `#8E929A`, blue accents `#5C9EFF`, and availability `#2CC69A`. Apply `#313338` at 40–60% opacity for 1px dividers.
- **Typography.** The reference pairs Clash Display with Geist Mono and uses Telma for the script accent. Follow the PRD with Plus Jakarta Sans and JetBrains Mono. Keep tight display headings, faint outline lettering, and widely tracked 11–12px uppercase labels.
- **Layout and motion.** Center content within 72rem. Aim for 96–120px between desktop sections and 24–32px inside panels. Start mobile with 16–20px gutters and 64px section gaps. Adapt the reference's long pinned sequences into brief transitions with normal scrolling and a static reduced-motion layout.

## Five phases

1. **Project scaffold.** Set up Vite, React, strict TypeScript, Tailwind CSS, Framer Motion, and Lucide React. Define fonts, design tokens, focus styles, and scrollbar styling. Map `content.md` into typed `src/data/portfolio.ts`. Omit unresolved CV and project URLs.

2. **Sticky Navbar + Hero** (`01-hero` · 141351, 141411). Build `Navbar.tsx` and `Hero.tsx`. Use a translucent rounded navbar with five anchors, an active underline, and a mobile drawer without layout shifts. On desktop, let the terminal panel settle from a slight tilt. Include availability, name, role, tagline, View Selected Work, Contact, and a four-stat bottom strip. Below 768px, use a flat single column, full-width actions on phones, and 2×2 stats.

3. **About & Expertise** (`02-about-expertise` · 141420 and [live Expertise](https://soumya-portfolio.pages.dev/#expertise)). Build `AboutExpertise.tsx` with separate anchors. Pair the bio with a compact Now panel for activities and location. On desktop, use four keyboard-accessible domain tabs on the left and a description with monospace tags on the right. Stack the details on mobile.

4. **Selected Work** (`03-work` · 141436, 141441). Build `Work.tsx` with four expandable rows. Keep index, title, category, and year visible. Use buttons with `aria-expanded` to reveal the summary, three highlights, and tags. Borrow the terminal styling from the reference’s Open Source section. Show actions only for supplied public URLs.

5. **Tech Stack + Contact/Footer and polish** (`04-stack-contact` · 141446, 141454, 141458). Build `TechStack.tsx` and `ContactFooter.tsx`. Arrange five badge groups in one column on phones, two on tablets, and subtly offset cards on desktop. Center the contact panel with Copy Email, accessible Copied! feedback, and GitHub, LinkedIn, and email links. Finish with copyright and Back to top. Verify anchors, focus, reduced motion, and zero console warnings.

## Review between phases

Wait for approval before Phase 1. Keep section components in `src/components/sections/`. After each edit or phase, run `npm run build`. Check implemented layouts at 375, 768, and 1440px. Report changed files and verification results, then wait for approval before advancing.
