# ImageCompare — IRI-58

Shared component exported from `src/design-system/index.ts`. Import the existing design system stylesheet once at the host root; no catalog or playground dependency.

```tsx
import { useState } from 'react'
import { Button, ImageCompare } from '@/design-system'

export function Comparison() {
  const [position, setPosition] = useState(50)
  return <>
    <ImageCompare
      beforeSrc="/original.jpg" afterSrc="/processed.jpg"
      beforeAlt="Původní fotografie krajiny" afterAlt="Upravená fotografie krajiny"
      beforeLabel="Před" afterLabel="Po"
      aria-label="Porovnání fotografie krajiny"
      getValueText={value => `${Math.round(value)} % původního obrázku`}
      value={position} onValueChange={setPosition}
      aspectRatio="16 / 9" fit="cover"
    />
    <Button onClick={() => setPosition(50)}>Reset na 50 %</Button>
  </>
}
```

For uncontrolled use, omit `value` and use `defaultValue={50}`. `onValueChange` receives the clamped percentage, including fractional values during drag. `value` is the percentage of the **before** image on the left. At 0% only after is visible; at 100% only before is visible. Do not switch between controlled and uncontrolled usage after mounting. To reset through the public API, use controlled value as above.

## Geometry and sizing

- Responsive width 100%, default aspect ratio 16:9. `aspectRatio`, `className` and `style` control the root. A parent-owned fixed height can be passed as `style={{ height: 320, aspectRatio: 'auto' }}`; percentage heights require a definite parent height. Minimum width/height is 48px to preserve the interaction area.
- Both images occupy the entire same frame; only the full-size before layer is clipped. No image is translated or resized during interaction. Both use the same `fit` (`cover` default or `contain`) and `objectPosition` (`center` default).
- Different source aspect ratios share the frame, not an inferred crop or feature alignment. `cover` independently crops both images to fill the frame. `contain` preserves each whole image, showing AXO inset surface in the remaining space. For a pixel-aligned comparison, prepare sources with the same crop, orientation and dimensions. ImageCompare does no conversion or registration.
- At 0/100 the divider remains exactly on the edge. The handle and its 48px-wide drag rail stay inside the frame, with the handle center constrained by 24px. This preserves the entire reveal range without clipping the control or its focus outline.
- Labels are optional and localizable strings; they identify fixed left/right sides and stay visible at endpoints. Omit both for an unlabeled view. Both images retain their supplied alternative text in the accessibility tree.

## Interaction and accessibility

- Start a drag on the full-height divider rail or the round handle. Pointer Events and capture retain the gesture outside the frame. An off-center grip is preserved to avoid snapping. Release, cancellation, loss of capture and pointer leave never reset the value. Hover over the photo does nothing.
- One horizontal ARIA slider, range 0–100, localizable `aria-label` or `aria-labelledby`, `aria-describedby`, `getValueText`. Arrow Right/Up increases by 1%, Left/Down decreases by 1%; Shift changes the step to 10%. Home/End select 0/100. The 40px visible handle is within a 48px-wide, full-height pointer target; pointer gestures focus the keyboard control.
- The single global AXO focus outline is unchanged. A neutral backing isolates its contrast from arbitrary photo content. No additional ring or focus border is drawn. Labels and handle use opaque AXO surface/text roles rather than translucent text over photos.
- Drag has no position transition, lag or autoplay. Only light intensity and slight handle press size transition. Reduced motion removes these transitions; all functionality remains available. Forced colors removes decorative glow and uses system control colors.
- **Host responsibility:** offer a single-pointer alternative to dragging under [WCAG 2.2 SC 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html), such as the catalog's directly editable numeric position field or increment/decrement buttons controlling `value`. Keyboard support alone is not this criterion's alternative. Name the slider for its actual comparison context and provide meaningful image alternatives. Arbitrary supplied images require content-specific review; decorative glow is not a contrast guarantee for image contents. Slider semantics follow the [WAI-ARIA Slider Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/).

## Visual reference and deliberate differences

[21st.dev / Aceternity Compare](https://21st.dev/@manuarora700/components/compare): vertical luminous divider and central grip. AXO uses its existing purple/blue and theme-aware surfaces, a round horizontal-motion handle, and a restrained CSS glow. No sparkles, motion library, hover position updates or automatic playback. A larger hit area and an inward handle at endpoints prioritize access without limiting the reveal range.

Demo assets are local static renditions of one licensed photograph. Attribution and exact rendition URLs are in `public/demo/image-compare/README.md`. The differently cropped portrait source explicitly demonstrates the limits of automatic alignment.

## Verification

Verified on 2026-11-25 using isolated local Chrome and temporary scripts outside the repository; no new test framework or dependencies.

- 82 targeted browser assertions passed: native mouse/touch drag, pointer capture outside the frame, release/cancel/lost-capture persistence, no hover movement, off-center grip, endpoints and reset; keyboard/ARIA tree; public controlled/uncontrolled value and callbacks, parent sizing, localization and out-of-range defaults.
- Light/Dark/System, four frame aspect ratios, cover/contain with different source ratios, optional labels, 320/390/768px viewports, reduced motion and forced colors passed. Both images keep identical full-frame element rectangles throughout drag. The 48px-wide rail and 40px visible handle remain available on mobile and at endpoints.
- Native pointer navigation does not force keyboard focus styling; actual keyboard navigation shows the existing single 2px AXO outline with 1px offset. The browser may show focus for the first programmatically focused control in a fresh tab; its `:focus-visible` heuristic is preserved rather than masked with CSS.
- Default, hover/active, keyboard focus, edge, light/dark and mobile screenshots were visually inspected against the reference. CSS glow is concentrated around the grip and fades toward the edges; no decorative animation or sparkles are used.
- Actual Vite CSS HMR update preserved the comparison value. No browser runtime/console errors were recorded. TypeScript application and Node configurations, ESLint and `git diff --check` passed.
- Original file hashes confirm only `src/catalog/registry.ts`, `src/design-system/index.ts` and `src/design-system/styles.css` changed among the files present before IRI-58. All other existing pending work, shared components, palettes, ThemeProvider and package files remain unchanged.

Contrast calculated using WCAG relative luminance from the resolved AXO colors:

| Pair | Light | Dark |
| --- | --- | --- |
| Text / icon on opaque handle and label surface | 17.62:1 (`#141922` / `#FFFFFF`) | 13.94:1 (`#F5F7FB` / `#202736`) |
| Focus on its opaque neutral backing | 6.20:1 (`#6834F4` / `#FFFFFF`) | 6.06:1 (`#B592FF` / `#202736`) |
| Handle border against its surface | 3.93:1 (`#768195` / `#FFFFFF`) | 3.80:1 (`#768195` / `#202736`) |

These text pairs exceed 4.5:1; control and focus pairs exceed 3:1. Decorative glow over arbitrary photo pixels is not an essential control boundary. The opaque, bordered handle and its icon provide the control independently of image content.

**Limits:** native touch events were exercised through Chrome emulation, not a physical device. Safari/Firefox, VoiceOver/TalkBack speech and touch assistive-technology gestures require host/device verification before production. Browser accessibility-tree checks are not a complete screen-reader audit. Final AXO visual approval remains with the user. No AXO-SCREENS, conversion, Dialog, commit, push or deployment work was performed.
