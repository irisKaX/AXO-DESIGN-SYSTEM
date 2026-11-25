# IRI-48 – Day/Night Switch

**Spec:** [IRI-48](https://linear.app/axolotl-workspace/issue/IRI-48/pridat-daynight-switch-s-animovanym-mesicem-a-sluncem), its recorded HTML/CSS reference and the current user instruction authorizing implementation. Reference: purple pill, yellow inset-shadow crescent morphing into a filled sun, horizontal movement and 0.5s transition.

**Architecture:** Add `variant="day-night"` to the existing Radix Switch. A wrapper would need to override its private thumb styling; a variant shares one root, thumb and behavior. Default IRI-49 appearance, existing public props, controlled/uncontrolled logic and global ThemeProvider remain intact. Checked means Sun, unchecked means Moon. No global theme side effect.

**Visual decision:** Keep the approved shared 60×30 / 48×24px geometry instead of introducing the reference's separate ~59.5×34px sizing. Use three purpose-specific effect roles referencing existing purple-900, purple-700 and amber-500 primitives, plus a 500ms effect duration. Only the inset-shadow artwork needs new scoped CSS; no overriding stylesheet for the default variant. Reduced-motion uses the shared reset; the catalog can also preview an instance with a zero-duration token.

## Tasks

- [x] Read AGENTS.md, Git changes, IRI-48 and comments; preserve a source manifest and the IRI-49 visual baseline.
- [x] Extend the shared Switch with isolated variant classes, decorative moon/sun artwork and semantic effect roles.
- [x] Extend the existing Switch catalog entry/demo with Day/Night, state labels and a local reduced-motion preview.
- [x] Verify default Switch regression, Day/Night motion/morph, Dark/Light, sizes, keyboard/focus, disabled, controlled/uncontrolled/forms, reduced-motion, mobile, no global theme changes and preservation of IRI-47/IRI-49 work.
- [x] Check TypeScript, ESLint, Vite/HMR on localhost:5173 and the final scoped diff. No dependencies, framework, CI, commit, push, deployment, AXO-SCREENS or subsequent component work. Stop for visual review.


## Verification results

- The standard Switch passed its 53 state/frame cases again. All measured geometry, colors, shadows, durations, focus, disabled and thumb styles exactly match the saved IRI-49 baseline; its 300ms behavior remains unchanged.
- Day/Night passed 55 browser cases without runtime errors: both themes/sizes, Moon/Sun, hover, active, focus, disabled, five sampled slide/morph transition frames per theme and a completed return transition, local reduced-motion preview, system reduced-motion taking precedence, keyboard/label semantics, decorative artwork hidden from accessibility, and mobile touch. Shapes and intermediate frames were visually inspected.
- Native ref, controlled/uncontrolled state and callback, form submission/reset, pointer-vs-keyboard focus, the existing mobile Profile pattern and live Three Body Spinner checks passed. Theme/mode before and after Day/Night interaction stayed equal.
- Normal accent/background contrast: Moon 11.1390:1, Sun 6.2104:1. Disabled retains the existing inactive opacity; active-state ratios are not claimed for disabled presentation.
- Review found and reproduced a real forced-colors defect: the browser suppresses box-shadow, which initially removed the symbol. A variant-only media treatment now preserves just the shape in ButtonText/GrayText while leaving the control and focus under automatic system adjustment. Eight light/dark forced-palette cases passed; active symbol/background contrast was 21:1. See [CSS Color Adjustment](https://www.w3.org/TR/css-color-adjust-1/#forced-colors-properties).
- TypeScript, ESLint, diff whitespace, localhost:5173 and Vite HMR connection checks passed. Existing files outside the five intended integration paths stayed byte-for-byte unchanged. Existing effect tokens and style imports were preserved, and the IRI-47 registry entry is unchanged.
- No independent switch logic, ThemeProvider, palette primitives, dependencies, testing framework, CI, commit, push, deployment or AXO-SCREENS change. Public exports remain unchanged; the existing Switch exposes its optional new variant.
- Scope/limitations: retain approved 60×30 / 48×24px proportions rather than the reference's separate ~59.5×34px sizing. Browser verification used local Chrome, including its accessibility tree; other engines and physical screen-reader audio were not tested. Final appearance awaits the user's visual approval.
