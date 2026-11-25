# IRI-50 – Animated Download Button

**Spec:** User request IRI-50, Linear issue and the three supplied screenshots. The green Open pill is explicitly excluded; done stays circular, with AXO Success Green and no added check icon.

**Architecture:** Export a controlled `DownloadButton` composition of the existing Button. Required `status: idle | downloading | done | error` and `onDownload` let the application own the operation, completion and reset. No production timers, download/backend logic, estimated percentages or fake Stop action. A synchronous activation latch prevents duplicate clicks before the host updates status. Idle/error are actionable; downloading/done are aria-disabled while keeping keyboard focus; explicit disabled is native.

**Current sizing — revision 2026-11-25:**

| Size | Idle / Error pill | Loading / Done circle | Inner disc | Icon | Text |
|---|---|---|---|---|---|
| `default` | 180×48px | 48×48px | 38×38px | 20px | 14px |
| `lg` (Large) | 220×56px | 56×56px | 44×44px | 24px | 16px |

The outer frame reserves the selected pill width and fixed height through every state; only the real button shrinks to the circle. Artwork derives from that height, preserving centering and preventing neighboring layout shifts. Downloading uses a violet-blue inner disc, clipped indeterminate fill, white center square and perimeter dot, not Spinner. Done stays circular with success green; error returns an actionable retry pill. Colors remain purpose-specific roles referencing AXO tokens, not a second palette.

**Historical reference:** The initial implementation matched an approximately 320×120px screenshot with an 8:3 frame and 120px circle. That geometry was superseded by the sizing revision above and is not the current API default. The historical review is retained in `design-qa.md`, below its current sizing section.

**Scope:** Shared component/CSS/semantic roles and exports; one catalog example and entry. Existing IRI-47/49/48 changes and all base Button behavior stay intact. Keep localhost:5173/HMR. No dependencies, framework, CI, deployment, commit, push, AXO-SCREENS or subsequent component.

## Tasks

- [x] Read AGENTS.md, Git changes, Button/LoadingButton, tokens and all supplied visual targets; snapshot current working files.
- [x] Implement the shared controlled composition, namespaced motion and accessible status announcement.
- [x] Add all state previews, explicit catalog-only simulation and reset/manual completion/error controls.
- [x] Check visual fidelity, lifecycle, duplicate activation, focus/keyboard, disabled/reduced-motion, both themes, mobile, stable layout and no production completion timer. Run targeted TypeScript/ESLint and actual local preview/HMR checks.
- [x] Review scoped changes, preserve prior work, record design QA and stop for visual approval.


## Results

- Implemented and exported controlled DownloadButton/DownloadStatus/DownloadButtonMessages/DownloadButtonProps over the existing Button; the basic Button and LoadingButton source is unchanged.
- Added one component role sheet and two motion roles. No palette primitive changed. CSS is feature-scoped; all prior imports/effects and IRI-47/48/49 sources are preserved.
- The original reference-scale review passed 47 visual/state/lifecycle/mobile checks and focused native API/keyboard/ref/announcement checks. The current sizing revision passed 24 state/size/theme/mobile combinations plus sampled shrink frames and interaction checks, recorded in `design-qa.md`. The button now shrinks 180→48px or 220→56px while the corresponding outer frame and next element position stay fixed. CSS activity persists beyond its animation cycle until the host reports a result.
- The activation guard releases in a microtask so same-turn duplicate clicks are blocked without deadlocking a React-batched immediate error; committed busy/done props provide the ongoing lock. The same-error retry case passed.
- All four states, native disabled, system reduced-motion, optional catalog-only success/error simulation and cancelling that simulation via reset passed. No production completion timer, percentage estimate, fake Stop or automatic Done→Open/pill transition exists.
- Eight forced-color cases passed, including symbol-boundary checks against both base and fill. The system-color outline keeps the square visible on a bright forced fill. Default/disabled colors outside forced palettes remain unchanged.
- TypeScript, ESLint and diff checks passed; localhost:5173 responds and a real CSS HMR update preserves downloading. Read-only source review found no remaining important defect after the retry fix.
- Internal design QA is recorded in design-qa.md; final appearance is pending user approval. Local Chrome/accessibility-tree checks do not claim physical screen-reader audio or all browser engines. No commit, push, deployment or later Todo task was performed.
