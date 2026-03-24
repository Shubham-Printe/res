# Look & Feel Improvement Guide

Suggestions based on your current Storyscape portfolio (Hero, About, Experience, Skills, Projects, Contact, Footer). All references point to real files in the repo.

---

## 1. Typography — Move beyond Inter

**Current:** `layout.tsx` uses **Inter** for the whole site via `next/font`. It’s readable but very common and makes the site feel generic.

**Suggestions:**

- **Hero & section titles:** Add a **display font** only for headings (e.g. **Clash Display**, **Syne**, **Sora**, or **Plus Jakarta Sans** from Google Fonts). Keep Inter (or a neutral sans) for body.
- **Where:**  
  - `src/app/layout.tsx` — add a second font and a CSS variable, e.g. `--font-display`.  
  - `HeroTitle.tsx`, section headers (AboutHeader, ProjectsHeader, etc.) — use the display font for `h1` / section titles.
- **Body:** Slightly increase body line-height in `globals.css` (e.g. 1.65–1.7) for long About/Contact text.

---

## 2. Color & contrast

**Current:** Purple–pink gradient (`#8B5CF6` → `#EC4899`) everywhere; dark mode uses deep navy/slate; light mode is light gray.

**Suggestions:**

- **One accent, used sparingly:** Use the gradient for 2–3 key elements only: hero title, primary CTA, and maybe one blob or nav accent. Elsewhere use solid accent (e.g. `#8B5CF6`) or neutral text so the gradient feels intentional.
- **Section backgrounds:** Give each section a slight identity instead of the same gray gradient:
  - Hero: keep as is (strongest).
  - About: very subtle tint (e.g. dark: `#0f0f14`, light: `#fafafa`).
  - Experience / Skills: neutral dark/light.
  - Projects: very subtle opposite tint (e.g. cool in dark, warm in light) so cards “sit” in a different plane.
- **Text contrast:** In dark mode, ensure body text is at least `rgba(255,255,255,0.85)` and headings `rgba(255,255,255,0.95)` so it passes WCAG.

---

## 3. Section rhythm & spacing

**Current:** Sections use `py: { xs: 8, md: 12 }` and `Container maxWidth="lg"`. Good base; you can tighten the system.

**Suggestions:**

- **Single spacing scale:** Define one vertical rhythm (e.g. 4/6/8/12/16 in theme spacing) and use it for:
  - Section padding (`py`).
  - Gaps between section title and content.
  - Gaps inside cards and between cards.
- **Section titles:** Add a small “section label” above the main title (e.g. “About” / “Experience”) in smaller, uppercase or caps, muted color + letter-spacing. That gives hierarchy and a more editorial feel (see `AboutHeader`, `ProjectsHeader`, etc.).
- **Max width:** Keep `maxWidth="lg"` for main content; consider `maxWidth="md"` for long text blocks (About, Contact) so line length stays ~60–70 chars.

---

## 4. Cards & surfaces (Projects, CTAs)

**Current:** `ProjectCard.tsx` uses semi-transparent background + `backdropFilter: blur(6px)`, border, hover lift, and `AnimatedCard` with glow.

**Suggestions:**

- **One card style:** Decide either “glass” (current) or “solid”. For solid: use `background: surface.primary` (or a theme color) and a subtle border; drop blur for performance and clarity.
- **Hover:** Keep a small lift (e.g. `translateY(-4px)`) and one clear shadow; remove or soften the glow so it doesn’t compete with the gradient elsewhere.
- **Primary buttons (Hero, Contact):** Same style as project “View”/“Code” — one primary style (filled gradient or solid) and one secondary (outline or ghost). Reuse in `HeroActions` and Contact CTA.

---

## 5. Navigation & footer

**Current:** `Navigation.tsx` uses MUI AppBar, scroll hide, mobile drawer, and section highlighting. Footer has gradient logo box and links.

**Suggestions:**

- **Nav:**  
  - When scrolled, use a clear background (e.g. dark: `rgba(15,15,20,0.95)` + backdrop blur, or solid) so it doesn’t blend with hero.  
  - Active section: underline or small pill behind the label instead of only color change.  
  - Remove any `console.log` in `scrollToSection` before production.
- **Footer:**  
  - Align footer background with the “section identity” idea (e.g. same as Contact or a notch darker).  
  - Make “Resume” / main CTA stand out (same primary style as Hero).  
  - Social icons: one hover state (e.g. color or scale) and consistent size.

---

## 6. Motion & micro-interactions

**Current:** Framer Motion on hero (left/right fade), cards (whileInView), and some buttons. You’ve already reduced heavy effects.

**Suggestions:**

- **Stagger:** Keep stagger on project cards and skill chips; use small delays (0.05–0.1s) so it feels crisp, not slow.
- **Buttons:** One subtle scale on press (e.g. `scale(0.98)`) and a clear hover state (brightness or border), no extra glow unless it’s the single “primary” CTA.
- **Section in-view:** Prefer `once: true` and short duration (0.4–0.6s); avoid re-running on every scroll into view.

---

## 7. Content hierarchy & readability

**Current:** MUI Typography variants (h3, h5, body1, etc.) and gradient on hero title.

**Suggestions:**

- **Section titles:** Slightly larger and bolder than body; use the display font and, in dark mode, near-white. Add the small “section label” above as in §3.
- **Project cards:** Title (h5) as the main hook; description in 2–3 lines max; technologies as chips; “View” / “Code” as the main actions. Ensure status chip doesn’t dominate.
- **About / Contact:** Short paragraphs (2–4 lines); bullet lists for interests/skills so they’re scannable.

---

## 8. Small polish

- **Images:** Use `next/image` for avatar (`HeroProfile`, `Navigation`) and any project images; set `priority` for above-the-fold avatar and explicit dimensions to avoid layout shift.
- **Focus:** You have `:focus-visible` in `globals.css`; ensure nav links and buttons get a visible focus ring (e.g. 2px outline in accent color).
- **Favicon / meta:** Add a favicon and, if you have a logo, an OG image so shares look good.
- **Scroll progress:** You already have a slim top bar; keep it minimal so it doesn’t compete with content.

---

## Quick wins (do first)

1. Add a display font and use it only for hero + section titles.  
2. Use the gradient in 2–3 places only; use solid accent elsewhere.  
3. Add a small “section label” above each section title.  
4. Unify button styles (one primary, one secondary) across Hero and Contact.  
5. Give nav a clear scrolled background and a clear active-section state.  
6. Remove `console.log` from `scrollToSection` in `Navigation.tsx`.

---

## Summary

- **Typography:** Display font for headings; keep body font; improve line-height.  
- **Color:** One strong accent (gradient used sparingly); section tints; better contrast.  
- **Rhythm:** Consistent spacing; section labels; controlled line length.  
- **Cards/buttons:** One card and one primary/secondary button system.  
- **Nav/footer:** Clear scrolled nav; visible active section; strong CTA in footer.  
- **Motion:** Short, once-only animations; subtle hovers.  
- **Polish:** `next/image`, focus states, favicon/OG.

If you tell me which area you want to tackle first (e.g. “typography” or “cards”), I can suggest exact code changes in the relevant files.
