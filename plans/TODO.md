# canopy/browser — TODO

## Status: Production Ready (v1.0.0)

Direct port of Elm's browser package. All modules complete: Browser, Browser.Dom, Browser.Events, Browser.Navigation. Two effect managers properly implemented (Events, AnimationManager).

---

## Plans

- [Bug Fixes](bug-fixes.md) — 8 upstream fixes from elm-janitor/lydell (debugger crashes, rAF loop, etc.)
- [Features](features.md) — New Browser.Dom and Browser.Events additions
- [Tests](tests.md) — Test coverage improvements

## References

- elm-janitor/browser stack-1.0.2: ~10 patches across Elm source + kernel JS
- lydell/browser (safe branch): debugger fixes + virtualization support
- antew/browser: performance instrumentation (view/diff/patch timing via CustomEvents)
