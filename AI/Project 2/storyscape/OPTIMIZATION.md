# Portfolio Performance Optimization Guide

This document outlines the root causes of lag and choppy rendering and provides **concrete, ordered steps** to make the site buttery smooth and snappy.

---

## Root causes (why it feels laggy)

| Cause | Impact | Why you see "blocks" / incomplete pixels |
|-------|--------|------------------------------------------|
| **Global `* { transition: all 0.3s ease }`** | Every element animates size/position/color on any change → constant reflows and repaints during scroll and layout. | Layout thrashing and delayed paints. |
| **Scroll-driven work every frame** | `EnhancedScrollProgress` (bar + % + infinite scale animation), parallax (`useParallax`, `useScrollOpacity`, `useScrollBlur`), ParallaxBlobs with scroll-linked opacity. | Main thread busy; frames drop; you see incomplete paints. |
| **Heavy filters** | `backdrop-filter: blur(20px)` on project cards, `filter: blur(80px)` on ParallaxBlobs, scroll-driven blur in ParallaxBackground. | Blur is expensive; compositor and paint are stressed. |
| **No section lazy loading** | All sections (About, Experience, Skills, Projects, Contact) mount and run effects at once. | Large initial tree; many motion/scroll listeners; first paint and scroll feel heavy. |
| **Particles** | Full-page `ParticleSystem` (canvas + rAF) and Hero `InteractiveParticles` (mouse + rAF). | Constant JS and canvas repaint. |
| **No image optimization** | No `next/image`; images (e.g. avatar) not optimized or lazy-loaded. | Unnecessary decode and layout. |
| **Many framer-motion springs/transforms** | `useSpring` on scroll progress and parallax; many `whileInView` and scroll-linked `style={{ y, opacity, filter }}`. | Extra work every scroll frame. |

---

## Optimization steps (in order)

### Phase 1: Quick wins (do first)

1. **Remove global transition (critical)**  
   - **File:** `src/app/globals.css`  
   - **Change:** Remove the block `* { transition: all 0.3s ease; }`.  
   - **Optional:** If you want transitions, add them only on specific elements (e.g. `button`, `.card`) with explicit properties like `transition: transform 0.2s ease, box-shadow 0.2s ease` (never `all`).

2. **Simplify scroll progress bar**  
   - **File:** `src/components/effects/EnhancedScrollProgress.tsx`  
   - **Changes:**  
     - Use a single scroll-driven value for the bar (e.g. `useScroll` + `useTransform` only, no spring for the bar).  
     - Remove the infinite `scale: [1, 1.2, 1]` animation on the percentage.  
     - Use a static gradient for the bar instead of scroll-driven color.  
   - **Result:** Less work per scroll frame; no constant scale animation.

3. **Turn off particles by default**  
   - **File:** `src/data/portfolioData.ts`  
   - **Change:** Set `showParticles: false` in the default config.  
   - **Optional:** Reduce Hero `InteractiveParticles` count (e.g. from 12 to 6) where it’s used when you do enable particles.

4. **Reduce blur on project cards**  
   - **File:** `src/app/sections/ProjectsSection/ProjectCard.tsx`  
   - **Change:** Replace `backdropFilter: 'blur(20px)'` with a solid background or a much smaller blur (e.g. `blur(8px)`), or remove blur and use a solid semi-transparent background.  
   - **Result:** Less compositor/paint cost, especially with many cards.

---

### Phase 2: Section lazy loading (use with caution — can cause scroll jumps)

5. **Lazy-load below-the-fold sections**  
   - **File:** `src/app/page.tsx`  
   - **Approach:**  
     - Keep Hero (and optionally About) in the initial bundle.  
     - Use `next/dynamic` with `ssr: false` or `ssr: true` (your choice) for: Experience, Skills, Projects, Contact, and Footer.  
     - Wrap each lazy section in a small wrapper that uses Intersection Observer (or a single shared “viewport sensor”) to only render the dynamic component when the section is near the viewport (e.g. root margin so it loads slightly before it’s visible).  
   - **Result:** Smaller initial JS and DOM; fewer effects and listeners until the user scrolls; less “blocks rendering” because less is on the first paint.

6. **Optional: Simple section placeholder**  
   - While a section is not yet in view, render a same-height placeholder (e.g. min-height + background) to avoid layout shift when the section loads.

---

### Phase 3: Reduce scroll-linked and parallax work

7. **Simplify or remove ParallaxBlobs in Hero**  
   - **File:** `src/app/sections/HeroSection.tsx`  
   - **Options (pick one):**  
     - Remove one or both ParallaxBlobs.  
     - Or keep one blob and remove scroll-driven opacity (use fixed opacity).  
     - Or replace with a static gradient/CSS background.  
   - **File:** `src/components/effects/ParallaxBackground.tsx`  
   - **Change:** For ParallaxBlob, avoid `useScrollOpacity` so the blob doesn’t update every scroll frame; use a constant opacity.

8. **Reduce springs in scroll hooks**  
   - **File:** `src/hooks/useScrollAnimations.ts`  
   - **Change:** For scroll progress used by the bar, use `useTransform` only (no `useSpring`) so you get one value per scroll position without ongoing spring simulation.  
   - Keep springs only where you really want a smooth “follow” effect (e.g. one or two key elements), not for every parallax element.

9. **Limit scroll-driven blur**  
   - **File:** `src/components/effects/ParallaxBackground.tsx`  
   - **Change:** If you use ParallaxBackground with `blur={true}`, consider disabling it or using a very small max blur; prefer opacity over blur for scroll effects.

---

### Phase 4: Images and data

10. **Use Next.js Image for avatar and project images**  
    - **Files:** Wherever you use `<img>` or `component="img"` (e.g. Navigation, Hero profile).  
    - **Change:** Use `next/image` with appropriate `width`, `height`, and `priority` for above-the-fold avatar; use default lazy loading for below-the-fold images.  
    - **Result:** Optimized decode and size; less layout shift; better LCP.

11. **Avoid loading all portfolio data up front if it grows**  
    - Currently `portfolioData` is one module; if it becomes very large, consider splitting (e.g. projects in a separate JSON or module) and loading projects when the Projects section is about to enter the viewport (same as section lazy loading).

---

### Phase 5: Animation and motion (tune to taste)

12. **Respect `prefers-reduced-motion`**  
    - **File:** `src/app/globals.css` (or a global wrapper).  
    - **Change:**  
      - `@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }`  
    - Or, in JS, detect `window.matchMedia('(prefers-reduced-motion: reduce)')` and skip or simplify framer-motion and particles when true.

13. **Reduce `whileInView` usage**  
    - Prefer one `whileInView` per section or card group instead of per element where possible; use simpler variants (e.g. opacity only, or opacity + small translateY) and `once: true` to avoid re-running.

14. **Simplify Navigation scroll behavior**  
    - Navigation already uses IntersectionObserver; ensure you’re not also running heavy framer-motion on every scroll (e.g. avoid scroll-linked transforms in the nav bar if not needed).

---

## Summary checklist

- [ ] Remove `* { transition: all 0.3s ease }` from `globals.css`.
- [ ] Simplify `EnhancedScrollProgress` (no infinite animation; static bar color; minimal scroll work).
- [ ] Set `showParticles: false` in config; reduce InteractiveParticles count when enabled.
- [ ] Reduce or remove project card `backdrop-filter` blur.
- [ ] Lazy-load Experience, Skills, Projects, Contact, Footer with `next/dynamic` + viewport trigger.
- [ ] Simplify or remove ParallaxBlobs; remove scroll-driven opacity/blur where possible.
- [ ] Use `useTransform` only (no spring) for scroll progress bar.
- [ ] Use `next/image` for avatar and project images.
- [ ] Add `prefers-reduced-motion` handling.
- [ ] Reduce `whileInView` and scroll-linked effects to the minimum needed for a snappy feel.

After Phase 1 and 2, the site should feel noticeably smoother and snappier; Phases 3–5 refine further and prevent regressions as you add content.
