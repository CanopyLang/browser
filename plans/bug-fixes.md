# canopy/browser — Upstream Bug Fixes

From elm-janitor/browser stack-1.0.2 and lydell/browser (safe branch).

---

## Debugger Crash on Large Collections (HIGH)

- [ ] **Rewrite Debugger/Expando.elm to use lazy expansion.** (elm/browser#145, elm/compiler#2133, elm/browser#90, #104, #132, #120)
  Large collections (lists with thousands of items) cause the debugger and the entire application to freeze or crash with stack overflow. Fix: only expand the first 100 items with a "view more" button. Use `Unexpanded` type wrapper to avoid eagerly expanding the entire data structure. (+194/-282 in Expando.elm)

## requestAnimationFrame Error Loop (MEDIUM)

- [ ] **Break the infinite rAF loop on virtual DOM crash.** (elm/browser#138)
  When the virtual DOM crashes during rendering, the app gets stuck in an infinite `requestAnimationFrame` loop flooding the console. Also fix timing issue where `update` and `view` could be 1 frame out of sync when using `Browser.Events.onAnimationFrame`.

## Per-App Draw Queue (MEDIUM)

- [ ] **Make the draw queue per app instance, not global.** (elm-janitor)
  The draw queue was global, causing issues when multiple Elm app instances are on the same page.

## Debugger Pause Button (MEDIUM)

- [ ] **Make the pause button actually work.** (elm/browser#142, #141)
  The debugger's pause button was always acting as play.

## Virtualization Support (MEDIUM)

- [ ] **Enable `<a>` click listeners during virtualization.** (elm/browser#137, #105)
  Required for SSR hydration — anchor elements need their click listener for `Browser.application` routing set up during the virtualization phase. Expose `_VirtualDom_divertHrefToApp` during virtualization.
- [ ] **Fix debugger virtualization.** (elm/browser#140)
  Debugger didn't work with the new virtualization approach. Change `_VirtualDom_virtualize(document)` to `_VirtualDom_virtualize(document.body)`.

## Debugger Dark Mode (LOW)

- [ ] **Fix debugger popup in dark mode.** (elm/browser#139, #136, #34, #55, #64)
  In Firefox dark mode, `about:blank` (used by the debugger popup) has a dark background, making text unreadable. Set an explicit white background color.

## Non-ASCII Custom Type Variants in Debugger (LOW)

- [ ] **Display non-ASCII custom type variants correctly.** (elm/browser#144, #143)
  Custom type variants starting with non-ASCII characters didn't display in the main debugger view.

## Links Without href (LOW)

- [ ] **Don't produce `LinkClicked` for `<a>` elements without `href`.** (elm/browser#34, #55, #64)

## Cleanup

- [ ] **Remove unused `Redirect` type from Browser.js kernel.**
