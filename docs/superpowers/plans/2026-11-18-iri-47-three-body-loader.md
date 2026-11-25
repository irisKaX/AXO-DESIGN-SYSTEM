# IRI-47 – Three Body Loader Implementation Plan

> Execution: inline; final review of the scoped implementation.

**Goal:** Add the requested Three Body loading effect to the shared design system and interactive catalog.

**Architecture:** Extend the existing SVG Spinner with `variant="three-body"`; keep its default appearance and callers intact. Loading States remains a composition, not another loader implementation. Public exports already include Spinner.

**Tech Stack:** React, TypeScript, SVG, isolated CSS animations, existing AXO semantic tokens and Tailwind sizing utilities.

**Spec:** User task IRI-47: three orbiting dots with staggered position/scale/opacity; approximately 35px, 0.8s dot cycle and 2s rotation; Iris Purple, Light/Dark, reduced-motion, accessible contextual labeling. No dependencies, test framework, CI, commit, push or deployment. Do not change AXO-SCREENS or unrelated components.

## Decisions

- Reuse Spinner rather than create a separate Loader: preserves SVG props, accessibility conventions and public imports without a duplicate abstraction.
- Preserve default Spinner sizes 12/16/32px; Three Body uses 24/36/48px from existing AXO spacing. A 36px default matches the requested approximate size.
- Keep motion in namespaced SVG groups/circles. Animate transform/opacity only; the outer SVG reserves its size.
- Respect reduced-motion with three static dots; hide decorative SVG groups from assistive technology and label the host in context.
- Extend the existing Spinner catalog entry/demo with variant and size controls and usage guidance. Do not add a separate catalog page or copy of the effect.

## Tasks

- [x] Record the existing Spinner baseline and confirm the new variant is absent.
- [x] Extend Spinner's typed variant/size API; add scoped CSS and semantic motion tokens to the shared style entry.
- [x] Update catalog examples and API/accessibility guidance.
- [x] Verify animation, both themes, all sizes, stable bounds, reduced-motion and accessible names in the local preview. Check default Spinner and LoadingButton compatibility.
- [x] Run TypeScript, ESLint, Vite HMR and review the final scoped diff. Record limitations and stop.

## Review focus

Default SVG prop/ref/className compatibility; no changes to LoadingButton; one accessible status per loader; static reduced-motion fallback including toggling the preference at runtime; smooth cyclic animation without layout changes; no source imports from catalog/playground into the design system.


## Verification results

- Existing catalog initially had no Three Body variant. Default Spinner keeps its original 12/16/32px CSS sizes and rotating Lucide artwork; LoadingButton still uses its original hidden 16px Spinner.
- 19 browser cases passed with no runtime errors: both themes, both variants and all sizes, sampled motion, 2s rotation/0.8s dot cycle continuity and full 4s combined-loop continuity, stable 36px host bounds and contained dots, one named status with all dot artwork hidden from the accessibility tree, reduced-motion and runtime preference changes, and a 390px mobile viewport.
- Visual inspection of Light/Dark motion frames and the static three-dot fallback passed. The 36px default uses existing AXO spacing rather than an isolated 35px size.
- TypeScript and ESLint passed. HTTP/Vite HMR connected; a stylesheet timestamp update also produced a real CSS hot update without losing the selected catalog variant or throwing runtime errors.
- Read-only final review found no important source defect. No other component, palette, package, workflow or AXO-SCREENS file changed. No commit, push or deployment was performed.
- Limitation: browser verification used local Chrome and its accessibility tree; audible output in physical screen readers and other browser engines was not tested. Callers supply the operation-specific accessible name or use aria-hidden alongside a single visible status message.
