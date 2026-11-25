# IRI-50 – Animated Download Button design QA

final result: passed

Internal implementation QA passed; final visual acceptance remains with the user.

## Current sizing revision — 2026-11-25

The user approved the original design and requested only smaller sizes/proportions. The current geometry below supersedes the original reference-scale measurements recorded later in this report.

| Size | Idle / Error pill | Loading / Done circle | Inner disc | Icon | Text |
|---|---|---|---|---|---|
| `default` | 180×48px | 48×48px | 38×38px | 20px | 14px |
| `lg` (Large) | 220×56px | 56×56px | 44×44px | 24px | 16px |

Geometry uses existing AXO spacing, border, icon and typography tokens. The reserved frame now has the selected fixed height rather than the old 8:3 aspect ratio. Disc centering and the orbit radius derive from that height; they no longer depend on the pill width. Colors, state handling, motion keyframes/durations and completion announcements are unchanged.

Verification passed for 24 state/size/theme/mobile combinations, plus five sampled shrink frames per size/theme, centered icon/square, fixed neighboring layout, actual orbit/fill movement, keyboard focus, busy activation guards, disabled, reduced-motion, host completion, error/retry, a 320px viewport and real CSS HMR. TypeScript and ESLint passed with no browser runtime errors. Final small-size captures were inspected in Light/Dark. No other components or existing pending work changed.

## Original reference-scale review — 2026-11-18

## Comparison target and evidence

Source: the three user-supplied screenshots in this conversation: graphite Download pill, circular downloading indicator, and green Open pill. The last screenshot is reference material only: the user's written requirement replaces that stage with a permanently circular Done state, no Open and no automatically added check.

Implementation: the actual shared DownloadButton in the existing catalog, using the native shared Button. Inspected focused Idle/Downloading/Done/Error captures in both Light and Dark, five intermediate shrink frames, native keyboard focus, system contrast palettes, and mobile widths 390/320px. Small component captures were used because they expose the outline, arrow, dot, square and fill clearly.

## Findings and fixes

- Resolved P1: a status-change-only activation latch could deadlock a retry when React batched an immediate error back to the same error state. The latch now guards one activation turn; controlled downloading/done props own the ongoing lock. Both synchronous duplicate clicks and a subsequent same-error retry passed.
- Resolved P2: the first library arrow had a noticeably short shaft. MoveDown now supplies the closer long-stem reference silhouette, with approximately 37px visible height at the reference size. No handcrafted icon or raster approximation was added.
- Resolved P2: a forced-color fill can be lighter than its base disc. The square and orbital dot now have a system-colored outline, so their boundary stays distinguishable on both base and filling backgrounds. Both forced palettes passed.
- No remaining actionable P0/P1/P2 mismatch within the approved scope.

## Required fidelity surfaces

- **Typography:** Download remains the exact idle copy. The label is 34px, regular weight 400, using the existing AXO system font; vertical centering and measured start position match the supplied composition. The platform system font and library arrow head differ slightly from the screenshot; classified P3, preserving the existing design system and icon library.
- **Spacing/layout:** 320×120px idle pill, 90px disc with 15px inset, 28px square, 16px orbital point and a 120×120px busy/done circle. The fixed 8:3 outer footprint prevents surrounding layout shifts through the width transition. At 390px/320px viewports the frame scales to 292px/222px; the circular targets remain 109.5px/83.25px and no horizontal overflow occurs.
- **Colors/tokens:** AXO graphite and white replace raw screenshot colors. The flat violet-blue accent mixes existing Iris Purple and O2 Blue; the darker inner disc derives from that accent and graphite. Done uses AXO success green, error uses the existing danger accent. These are intentional token mappings, not a new palette. Normal label contrast is 15.55:1, white icon/square contrast is at least 5.33:1 in active download fills, and the retry arrow is 3.87:1 against its danger disc (non-text). Disabled presentation retains the existing inactive opacity exception.
- **Image/icon quality:** This is native UI geometry with CSS state animation, not a raster illustration. The arrow is from the existing Lucide library. Circles, clipping, outlines and the square remain sharp when responsive; no screenshot is used as a fake interactive control and no generic Spinner replaces the reference motion.
- **Copy/content:** Download in idle; localized retry on error. Downloading has the center square and orbital dot without a Stop action. Done stays round, has no Open/check, receives the accessible name Staženo and updates one polite status region. The catalog clearly identifies its optional simulation and exposes reset/manual completion/error controls.

## Behavior and accessibility

47 targeted state/layout/lifecycle/mobile cases passed. Native keyboard/ref/form checks, focus preservation during shrinking and completion, aria-disabled busy/done guards, same-turn duplicate protection, immediate-error retries and undefined-message fallbacks passed. Reduced-motion uses an immediate shape change, static half-fill and no animated orbit; it does not fake completion. Eight forced-color state cases passed with explicit contrast checks for the square against both base and fill. CSS HMR preserved the active downloading state. No runtime errors were observed.

## Implementation checklist

- [x] Real shared Button composition; application-owned status and completion.
- [x] Reference pill/circle proportions, orbit, square and filling animation.
- [x] Round green Done; no Open/check or production completion timer.
- [x] Retry, native disabled, keyboard/focus, one live announcement, reduced-motion and system contrast fallback.
- [x] Clearly marked catalog-only simulation and repeatable playback.
- [x] TypeScript, ESLint, source scope and local preview/HMR verified.
- [x] Existing IRI-47/48/49, Button and LoadingButton preserved.

## Follow-up polish and limits

P3: AXO palette and platform font adaptation intentionally prevent a pixel-identical recreation of the screenshot colors and glyph metrics. The wrapper reserves the idle footprint even when the visible button is circular; callers can place it with frameClassName. Error is a designed retry state because no error screenshot was provided. Verification used local Chrome and its accessibility tree, not physical screen-reader audio or a full browser-engine matrix. No transfer, backend, dependencies, test framework, CI, deployment, commit or push was added.
