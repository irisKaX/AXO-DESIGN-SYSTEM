# IRI-58 ImageCompare Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans for the approved user scope. Do not commit or add a test framework.

**Goal:** Shared, accessible, drag-only Before/After image comparison and an interactive catalog example.

**Architecture:** Fixed coincident image layers; clip only the before layer. A pointer-captured divider rail and keyboard slider share one position. Controlled value provides reset; uncontrolled defaultValue supports standalone use. CSS glow and purpose-specific AXO token aliases replace the reference's animation dependencies.

**Tech Stack:** Existing React, TypeScript, CSS, Lucide, Vite; no dependencies.

**Spec:** User request IRI-58 and https://21st.dev/@manuarora700/components/compare. Drag only, default 50%, range 0–100%, persistent position, mouse/touch/capture, arrows/Home/End, optional localized labels, both themes, reduced motion. Preserve all current uncommitted work; no AXO-SCREENS, conversion, Dialog, commit, push or deployment.

## Files and verification

- Shared `components/image-compare.tsx`: image sources/alts, value/defaultValue/onValueChange, labels, shared fit/alignment, aspectRatio/style/className, localizable slider name/value. Native pointer capture; only the divider rail starts a drag. Grip offset prevents a jump. A 48px rail keeps the 40px visible handle reachable, including at endpoints.
- `tokens/semantic/image-compare.css` and `styles/image-compare.css`: scoped semantic aliases, vertical light strip/glow, round handle, hover/drag/focus, static reduced motion and forced colors; register through styles.css and public index.ts.
- `catalog/examples/ImageCompareDemo.tsx` and registry.ts: actual shared component; reset, direct numeric position as a single-pointer alternative, container ratios, labels, cover/contain, mismatched source ratio. Three local static images and attribution README.
- `docs/IMAGE_COMPARE.md`: API, geometry, host responsibilities, behavior and actual verification results.

## Tasks

- [x] Read AGENTS and current components/tokens/catalog; record baseline hashes; inspect the reference.
- [x] Implement the shared controlled/uncontrolled comparison and scoped token/CSS layers, preserving old files.
- [x] Add real catalog example and attributed local demo data.
- [x] Verify real mouse/touch/capture/cancel, hover persistence, endpoints/reset/keyboard, image geometry, themes/mobile, reduced motion, TypeScript/ESLint and CSS HMR.
- [x] Review diff and original-file hashes; record limitations and stop for visual approval.

## Review focus

- Grabbing off-center or dragging outside the image must retain the grip and capture; cancellation retains the last position.
- Controlled resets and uncontrolled defaults must agree; range clamping and repeated arrow input must remain valid.
- Cover/contain and mismatched source aspect ratios must never resize either image as the divider moves.
- Endpoints must reveal all of one image while keeping the handle/focus target inside the container.
- Pointer movement without a drag must do nothing; effects must never animate the position or steal pointer input.

## Results

82 targeted Chrome assertions passed, including native pointer capture/cancel/lost-capture, controlled/uncontrolled API, geometry, full range, focus modality, keyboard/ARIA, light/dark/system, responsive layouts, reduced motion, forced colors and actual CSS HMR. Both TypeScript configurations, ESLint and diff checks passed. Read-only review findings (inherited ref type and forced-color pseudo-element) were corrected. Existing pending IRI-47/48/49/50 work was preserved; original-file hashes changed only for the three intended integration files. Contrast results and physical-device/screen-reader limitations are recorded in `docs/IMAGE_COMPARE.md`. No new dependencies, test framework, build, commit, push or deployment; awaiting user visual approval.
