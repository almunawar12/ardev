# Portfolio Redesign: Brutalist Terminal Design

## Goal
Redesign the portfolio's visual/interaction layer away from the current generic dark-indigo/glassy-SaaS Tailwind look toward a distinctive brutalist/terminal-developer aesthetic, with two new interactive features: a fake-terminal hero and a Cmd+K command palette. Content and data are unchanged.

## Scope
- Visual redesign only: colors, typography, borders, animation style, component chrome.
- Two new interactive components: `TerminalHero`, `CommandPalette`.
- No new routes, no content/copy changes, no changes to `data/projects.ts`.

## Design Tokens (`app/globals.css`)
- Background: `#0a0a0a` (unchanged).
- Foreground: white / `slate-400` for secondary text (unchanged tone).
- Accent: acid lime `#d4ff00`, replacing all indigo/violet (`#6366f1`, `#8b5cf6`) accent usage.
- Borders: solid 1-2px, no soft glow (`glow-indigo` utility removed).
- Remove `.text-shimmer` gradient text and `.anim-glow-pulse`; add a lime scan-line/flicker hover utility instead.
- Corners: sharp or minimal radius (brutalist), replacing `rounded-2xl`/`rounded-full` card treatments where used for panels/cards. Pills (tech tags, nav CTA) may keep small radius if it doesn't read as soft-SaaS.
- Keep existing keyframe-based scroll-reveal system (`AnimateIn`, `.anim-*` utilities) but shorten durations/easing for a snappier feel.

## Typography
- JetBrains Mono (already imported): navbar, headings, labels, badges, buttons, terminal UI text, command palette.
- New sans font (Geist or Inter via `next/font`): body paragraphs (About description, project descriptions, Contact copy).
- Headings: larger scale, tighter tracking; labels use uppercase + letter-spacing.

## Components

### TerminalHero (replaces `components/sections/Hero.tsx`)
- Renders a fake terminal window: title bar with 3 dots + path label (`rifki@dev:~`), scrollable body.
- Boot sequence typed into the terminal: `whoami` → name, `cat role.txt` → role rotator (reuses existing `TypingText` rotating-role logic), `ls projects/` → list of section links.
- The `ls projects/`-style output doubles as nav: each listed command/section name (`about`, `projects`, `contact`) is clickable and smooth-scrolls to that section.
- Blinking lime block cursor. No blurred glow/floating avatar; avatar (if kept) gets a square hard border, no float/glow animation.
- Must remain a client component (`"use client"`) since it retains typing-effect state.

### CommandPalette (new, global)
- Mounted once in `app/layout.tsx` so it's available on every page.
- Opens on `Cmd+K` / `Ctrl+K`; navbar shows a `[⌘K]` hint pill that also opens it on click.
- Centered overlay/dialog: hard border, lime focus ring, monospace list, dark scrim behind it.
- Actions list: jump to each section (Hero/About/Projects/Contact), jump to each featured/more project (scroll to its card, or open its `liveUrl`/`githubUrl` in a new tab if scrolling isn't applicable), copy-email action.
- Keyboard interaction: type to fuzzy-filter, `↑`/`↓` to move selection, `Enter` to activate, `Esc` to close. Traps focus while open; closes on backdrop click.

## Other Sections (Navbar, About, FeaturedProjects, MoreProjects, Contact)
- Content unchanged.
- Cards/panels: replace glow/blur borders with solid 1-2px borders; hover state becomes a lime border flash + small translate/skew instead of glow-blur.
- Navbar: mono font throughout, adds `[⌘K]` hint pill next to existing nav links.

## Out of Scope
- No changes to `data/projects.ts` content.
- No new pages/routes.
- No backend/API changes.
- No changes to deployment/Docker config.

## Testing
- Manual: run dev server, verify each section renders, terminal hero boot sequence completes and nav links scroll correctly, Cmd+K opens/closes and filters/navigates correctly on desktop; spot-check mobile layout (hamburger menu, terminal hero stacking).
- No automated test suite currently exists in this project; none added as part of this visual redesign.
