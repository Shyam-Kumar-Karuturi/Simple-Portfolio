# Simple-Portfolio: Full Code Audit & Improvement Plan

A comprehensive review of every source file. Improvements are grouped by severity.

---

## 🐛 Bug Fixes

### 1. `onClick` placed on `<img>` inside a `disabled` `<button>` — Projects.js

**File**: [src/pages/Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js) (lines 79–88, 123–141)

`disabled` blocks click events on the `<button>`, but the `onClick` is on the *child `<img>`*, so the arrow still fires when it should be blocked.

**Fix**: Move `onClick` from `<img>` to `<button>`.

```diff
- <button disabled={visibleProjects[0] === 0}>
-   <img ... onClick={() => setVisibleProjects(...)} />
- </button>
+ <button disabled={visibleProjects[0] === 0} onClick={() => setVisibleProjects(...)}>
+   <img ... />
+ </button>
```

---

### 2. `window.innerWidth` called synchronously during render — [SkillSets.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/SkillSets.js), [Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js), [About.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/About.js), [BubbleEffect.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/BubbleEffect.js)

`useState(window.innerWidth <= 768)` and `useState(getCardsToShow())` are evaluated on the *initial render*, which throws in SSR/test environments and runs unconditionally even when the window hasn't mounted yet.

**Fix**: Use a lazy initializer for `useState`:
```js
// Before
const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

// After
const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);
```

---

### 3. `<textarea>` has `type="text"` attribute — [ContactForm.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/ContactForm.js) (line 138)

`<textarea>` doesn't accept a `type` attribute; it's a no-op but wrong HTML.

**Fix**: Remove `type="text"` from the `<textarea>`.

---

### 4. `email` input uses `type="text"` instead of `type="email"` — [ContactForm.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/ContactForm.js) (line 110)

Custom regex validation is used, but the input field itself lacks `type="email"`, which means browsers won't show their native email keyboard on mobile and won't provide autofill hints.

**Fix**: Change to `type="email"` (regex can stay as extra validation).

---

## ⚡ Logic & Performance

### 5. `fadeInParams` constant defined inside the component on every render — [Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js) (lines 13–18)

It's a plain object that never changes. Currently recreated on every render, which also makes the `useMemo` for `fadeIn` pointless since it takes `fadeInParams` from the outer scope anyway.

**Fix**: Move `fadeInParams` outside the component.

```js
const FADE_IN_PARAMS = { direction: "right", type: "spring", delay: 0, duration: 0.75 };
```

---

### 6. `fadeIn` wrapped in `useMemo` with empty deps but called inline — [Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js) (lines 46–62)

`fadeIn` is `useMemo`-wrapped, but it returns a *function*, not the final animation variant object. The result is called as `fadeIn(fadeInParams)` inside JSX every render anyway, so the memoisation provides no value.

**Fix**: Either memoize the *result* (the variant object), or just move the function outside the component entirely since it has no closure over component state.

```js
// Outside the component:
const getFadeInVariants = ({ direction, type, delay, duration }) => ({
  hidden: { x: direction === "left" ? 100 : direction === "right" ? -100 : 0, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { type, delay, duration, ease: "easeOut" } },
});
```

---

### 7. Duplicate `window.resize` hook logic across 4 components — [About.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/About.js), [BubbleEffect.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/BubbleEffect.js), [SkillSets.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/SkillSets.js), [Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js)

All four components implement the same `useEffect + addEventListener("resize", ...)` pattern. Two of them ([About](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/About.js#12-72) and [BubbleEffect](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/BubbleEffect.js#12-72)) even copy-paste the exact same `ICON_SIZES` object and `updateSize` callback.

**Fix**: Extract a shared custom hook.

```js
// src/hooks/useResponsiveSize.js
import { useState, useCallback, useEffect } from "react";

export function useWindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}
```
This eliminates 4 separate resize listeners and replaces ~20 lines of duplicated code in each file.

---

### 8. `GalaxyAnimation` rendered once per section — [Section.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/layout/Section.js) (line 14)

`<Pages.GalaxyAnimation />` is placed inside each section's render. If there are 5 sections, 5 independent galaxy instances are mounted. Only one is ever visible, so the other 4 waste GPU resources.

**Fix**: Lift `<GalaxyAnimation />` to a single fixed-position background layer in [App.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/App.js) and remove it from [Section.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/layout/Section.js).

---

## 🧹 Code Quality & Structure

### 9. Massive blocks of commented-out code — [Skills.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Skills.js), [Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js) (constants)

[src/constants/Skills.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/constants/Skills.js) has ~100 lines of commented-out skill entries. [src/constants/Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/constants/Projects.js) has an inline commented-out technology badge. These should either be deleted (use git history to recover) or tracked in a separate file/config.

**Fix**: Remove all dead comment blocks. If items may return, use a `// TODO: re-enable X` one-liner rather than leaving full objects commented out.

---

### 10. Mixed file extensions [.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/App.js) and [.jsx](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/3d/AstronautFlying.jsx) for React components

[AstronautFlying.jsx](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/3d/AstronautFlying.jsx) exists alongside [AstronautCanvas.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/3d/AstronautCanvas.js), [BubbleEffect.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/BubbleEffect.js), etc. Every other component is [.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/App.js).

**Fix**: Standardize to [.jsx](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/3d/AstronautFlying.jsx) for all React component files (or keep [.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/App.js) — pick one and be consistent).

---

### 11. `isCorporate` check hard-coded by array position — [ProjectCard.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/ProjectCard.js) (line 16)

```js
const isCorporate = technologies[0]?.name === CORPORATE_PROJECT;
```

This assumes `"Corporate project"` is always the **first** badge. If data order ever changes, the logic silently breaks. Also forces all corporate markers to be placed first.

**Fix**: Use `Array.prototype.some` for correctness:
```js
const isCorporate = technologies.some(t => t.name === CORPORATE_PROJECT);
```

---

### 12. `gsapIcon` imported but never used — [Icons.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/constants/Icons.js) (line 12)

GSAP is commented out from [Skills.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Skills.js), but its SVG import still exists in [Icons.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/constants/Icons.js), adding a dead import.

**Fix**: Remove the `gsapIcon` import from [Icons.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/constants/Icons.js).

---

## ✅ Proposed Changes Summary

| # | File | Change Type | Impact |
|---|------|-------------|--------|
| 1 | [pages/Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js) | Bug Fix | `onClick` on correct element |
| 2 | [pages/Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js), [SkillSets.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/SkillSets.js), [About.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/About.js), [BubbleEffect.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/BubbleEffect.js) | Bug Fix | Lazy `useState` initializer |
| 3 | [components/ui/ContactForm.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/ContactForm.js) | Bug Fix | Remove invalid `type` on textarea |
| 4 | [components/ui/ContactForm.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/ContactForm.js) | Bug Fix | Use `type="email"` |
| 5 | [pages/Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js) | Perf | Move constant out of component |
| 6 | [pages/Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js) | Perf | Fix pointless `useMemo` |
| 7 | [About.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/About.js), [BubbleEffect.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/BubbleEffect.js), [SkillSets.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/SkillSets.js), [Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/pages/Projects.js) | Refactor | Extract `useWindowWidth` custom hook |
| 8 | [Section.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/layout/Section.js), [App.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/App.js) | Perf | Single shared GalaxyAnimation background |
| 9 | [constants/Skills.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/constants/Skills.js), [constants/Projects.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/constants/Projects.js) | Cleanup | Remove dead comment blocks |
| 10 | [components/3d/AstronautFlying.jsx](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/3d/AstronautFlying.jsx) | Cleanup | Standardize file extensions |
| 11 | [components/ui/ProjectCard.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/components/ui/ProjectCard.js) | Bug Fix | Use `.some()` for corporate check |
| 12 | [constants/Icons.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/constants/Icons.js) | Cleanup | Remove unused `gsapIcon` import |

---

## Verification Plan

### Automated Tests

The project has a default CRA test setup ([App.test.js](file:///Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio/src/App.test.js) with `renders learn react link` placeholder). No meaningful unit tests currently exist. No test command needs updating.

```bash
cd /Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio
npm test -- --watchAll=false
```
This just confirms the app renders without crashing before and after changes.

### Build Check (no TypeScript errors / import failures)

```bash
cd /Users/xaiuser/Local_Projects/Portfolio/Simple-Portfolio/portfolio
npm run build
```
A clean build with no warnings confirms all imports, JSX, and syntax are valid.

### Manual Verification

1. **Arrow navigation bug (Fix #1)**: Run `npm start`, go to Projects section. Click the right-arrow multiple times until it's disabled (grayed out). Then click it again — the page should NOT advance further. Before the fix, it would still advance because `onClick` was on the `<img>` child.

2. **Contact form (Fixes #3 & #4)**: Open the Contact section. On mobile, tap the email field — you should see a native email keyboard. Try submitting an invalid email — the red error should appear. Try submitting a valid form — the success toast should appear.

3. **Performance (Fix #8 - Galaxy)**: Open DevTools → Performance tab. Record 2 seconds on the About page. Verify only one WebGL canvas is active (check Elements panel for `<canvas>` count).
