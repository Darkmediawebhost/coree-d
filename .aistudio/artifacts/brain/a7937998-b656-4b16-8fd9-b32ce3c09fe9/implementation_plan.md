# CORE-D — Follow the Signal (Updated Phase 1 Design Plan)

An art-directed digital infrastructure website for CORE-D (Al-Khobar, Saudi Arabia) built around one continuous visual idea: **a single live signal travelling through real physical infrastructure**—trench → fiber → building → rack → camera → control room—drawn with one unified isometric technical line-art system.

---

## User Review & Critical Decisions

> [!IMPORTANT]
> **Runtime Alignment & Existing Foundation**: This workspace runs **React 19 + Vite 8 + Tailwind CSS v4 + Express (`server.ts`)** rather than Next.js App Router. The Phase 2 foundation (`@theme` tokens, `Saira` / `IBM Plex Sans` / `IBM Plex Sans Arabic` / `IBM Plex Mono`, 3-zone sticky header, quiet footer, EN/AR RTL routing, SEO metadata, and company profile PDF download) is already in place and compiles cleanly; approving this plan moves directly into building **Phase 3 (Home with the Follow the Signal scenes)** on top of it.

- **Confirmed — Hero & Connect Direction**: **Architectural Cutaway with full cross-section** (Direction 1 below).
- **Confirmed — Scope Builder Placement**: Link from Home Contact band to `/contact`, plus an **inline Scope Builder** on `/contact` and each service page (Connect, Compute, Secure) that pre-fills the inquiry form—no pricing.
- **Confirmed — Mobile Tap-to-Call**: **Subtle bottom action on mobile scroll only** (respecting the 15% mobile sticky viewport cap together with the 56px top bar).
- **Confirmed — Surface Rhythm**: **Void (`#010109`) and Paper (`#F5F7FB`) / White (`#FFFFFF`) alternation** (~70% neutrals).
- **Open Asset Request**: Official white-on-dark and black-on-light **CORE-D SVG logo files** remain requested (marked placeholder stays active until supplied). Real site photography remains tracked as visible TODOs—no rendered PDF artwork will be reused.

---

## 1. Three Hero & Connect Scene Directions

| Direction | Hero Visual | Connect Scene | Assessment |
| :--- | :--- | :--- | :--- |
| **1. Architectural Cutaway** *(Selected & Recommended)* | Left-aligned headline on Void; right side draws an isometric campus slice (roof, riser, wall entry, trench) where the three traces leave the logo mark, bend 45°, and enter the ground. | Full-width ground cross-section on Paper: hatched soil strata, concrete manhole, duct bank, fiber pull, brief splice spark, ODF termination, test & certify callouts. | **Strongest storytelling.** Reads in 5 seconds, establishes one shared isometric drafting language from pixel one, and connects Hero directly into Connect underground. |
| **2. Blueprint Split Horizon** | Full-width horizon split: dark facility elevation above ground, hatched soil below. | Zoomed manhole chamber with interactive 5-step scrubber (`Pull → Splice → Terminate → Test → Certify`). | Dramatic, but splits focus from the headline above the fold on 1280px–1440px laptops. |
| **3. Single-Axis Technical Ribbon** | Typography dominant with a slim vertical isometric riser along the right edge. | Two-column technical plate with a smaller cross-section beside a step ledger. | Ultra-calm, but underplays CORE-D's physical civil/OSP execution scale. |

---

## 2. Visual Identity, Drawing Language & Tokens

### Color Tokens (`@theme`)
Neutrals govern ~70% of each viewport. The Blue → Violet gradient is strictly a **live signal** (active trace, pulse dot, one accented headline word per dark screen, primary button, keyboard focus).

- **Neutrals**: Void `#010109`, Void Elevated `#0A0D1E`, Paper `#F5F7FB`, White `#FFFFFF`, Ink `#0B0F2A`, Slate Light `#A4AEC4`, Slate Dark `#464E6B`, Hairline Rules (`14%` white on dark, `12%` ink on light).
- **Capability Coding**: Connect → Sky `#5E9BFE` / Blue `#2C6EFE` (`#1F57D6` on light) · Compute → Indigo `#4760D8` (`#3349B8` on light) · Secure → Violet `#8C51FE` / Orchid `#B98FE6` (`#6D2FE0` on light). Every color cue pairs with plain text labels.

### Fluid Type Scale
- **Display / Headings**: `Saira` (`500`, `600`, `700`), `text-wrap: balance`.
- **Body**: `IBM Plex Sans` (`400`, `500`, `600`), floor `16px`, measure `60–72ch`.
- **Arabic RTL**: `IBM Plex Sans Arabic` swapped automatically via `[dir="rtl"]`.
- **Site Tags & Dimensions**: `IBM Plex Mono` (`tabular-nums`) strictly for real tags (`OSP`, `MDF`, `ODF`, `RACK`, `PDU`, `CCTV`, `SOC`, `42U`) and drafting dimensions—never decorative `//` code comments.

| Role | Fluid Size (`clamp()`) | Line Height | Tracking |
| :--- | :--- | :--- | :--- |
| Hero Display | `clamp(2.4rem, 5.2vw, 4.75rem)` | `1.04` | `-0.025em` |
| Page H1 | `clamp(2.1rem, 4.2vw, 3.75rem)` | `1.08` | `-0.02em` |
| Section H2 | `clamp(1.65rem, 2.8vw, 2.65rem)` | `1.14` | `-0.015em` |
| Subhead H3 | `clamp(1.2rem, 1.6vw, 1.5rem)` | `1.25` | `-0.01em` |
| Lead | `clamp(1.0625rem, 1.35vw, 1.25rem)` | `1.55` | `0` |
| Body / Meta | `1rem` (`16px`) / `0.8125rem` (`13px`) | `1.62` / `1.4` | `0` / `+0.04em` |

### Unified Isometric Line-Art System
Every technical graphic on Home, Services, and Industries shares **one engineering drafting specification**:
- **Projection**: True `30°` isometric axis (`2:1` pixel-ratio grid) with orthogonal vertical risers and `45°` tray elbows for the three signal traces.
- **Stroke Hierarchy**: `2px` primary structural outlines · `1px` internal ribs, rack slots, and leader lines · `0.75px` `45°` hatch fills for underground soil/concrete cross-sections.
- **Annotations**: Hairline callout leaders terminating in tiny open circles (`r=2.5`) + unboxed mono site tags (`OSP`, `MH-01`, `ODF`, `42U`, `CCTV`, `SOC`).
- **Live Signal**: Only the active pathway receives the single Blue → Violet gradient stroke and a slow, screen-gated travelling pulse.
- **Static Parity**: Every drawing reads completely as a crisp technical illustration even with motion disabled.

---

## 3. Home Storyboard & Wireframes (8 Distinct Layouts)

A slim **Side Progress Rail** (`Connect · Compute · Secure`) sits on the desktop logical `end` edge (click to jump, active node fills subtly). Mobile converts the rail into a compact top horizontal jump bar below the header only inside the services band, keeping sticky chrome ≤ `15%` height.

### Desktop (1440px)

```text
┌────────────────────────────────────────────────────────────────────────┐
│ [CORE-D]        Services ▾  About  Industries  Quality   [Discuss project] │ Void 72px
├────────────────────────────────────────────────────────────────────────┤
│ 1. HERO (Void)                                              Side Rail  │
│ CONNECT. COMPUTE. SECURE.              ┌──────────────────┐   · Conn   │
│                                        │ Isometric campus │   · Comp   │
│ Building digital                       │ cutaway: roof,   │   · Secu   │
│ infrastructure.                        │ riser, wall      │            │
│                                        │ entry, 45° elbow │            │
│ We deliver the physical systems...     └──┬──┬──┬─────────┘            │
│ [Discuss your project] Download PDF ↓     │  │  │  enters ground       │
├───────────────────────────────────────────┼──┼──┼──────────────────────┤
│ 2. CONNECT (Paper) — Ground Cross-Section │  ▼  │                      │
│  Digital connectivity infrastructure.     │     │   01 Pull · 02 Splice│
│  ┌────────────────────────────────────────┴─────┴────────────────────┐ │
│  │ //// GROUND HATCH ////   [MH-01]          ╭──[spark]──╮  [ODF]    │ │
│  │ ═══════════════════════  Manhole ═════════╪═══ duct ══╪═══▸ Test  │ │
│  │      ←── OSP dimension line ──→           ╰───────────╯   Certify │ │
│  └───────────────────────────────────────────────────────────────────┘ │
├────────────────────────────────────────────────────────────────────────┤
│ 3. COMPUTE (Void) — Pinned #1 (max 1.8 screens) · [Skip scene →]       │
│  Precision at rack level.            ┌────────────────────┐            │
│  Discipline at facility scale.       │  Overhead tray     │            │
│                                      │  U39-42 Patch/ODF  │ ← unit by  │
│  Active step list (01..06)           │  U31-38 Switches   │   unit     │
│  + High-density & AI note            │  U15-30 Servers    │   + aisle  │
│  (positioning capability only)       │  U05-14 PDU/Store  │   closes   │
├────────────────────────────────────────────────────────────────────────┤
│ 4. SECURE (Paper) — Pinned #2 (max 1.8 screens) · [Skip scene →]       │
│  Physical security infrastructure.   ┌─────────────────────────┐       │
│                                      │   04 Control (SOC)      │ ← tap │
│  Hover/tap layer detail panel:       │     03 System (VMS/ACS) │   or  │
│  [cameras · readers · sensors...]    │       02 Connectivity   │  scroll│
│                                      │         01 Field Layer  │       │
├────────────────────────────────────────────────────────────────────────┤
│ 5. LIFECYCLE (Void) — Horizontal Project Rail                          │
│  Plan ── Engineer ── Mobilize ── Install ── Integrate ── Test ── Handover ── Support
│       ▲ moving marker + active step detail below                       │
├────────────────────────────────────────────────────────────────────────┤
│ 6. WHY CORE-D (White) — Asymmetric Spec Sheet (no cards)               │
│  5 cols: heading + outcome strip   │ 01 Specialized focus              │
│  (Fewer interfaces · Coordination  │ 02 Certified scalable resources   │
│   Faster deployment · Accountab.)  │ ... 07 Single accountability      │
├────────────────────────────────────────────────────────────────────────┤
│ 7. INDUSTRIES (Paper) — Interactive List + Shared Redrawn Diagram      │
│  01 Data centers & cloud   [active]│ ┌───────────────────────────────┐ │
│  02 Telecommunications             │ │ Shared isometric site drawing │ │
│  03 Government & smart cities      │ │ redraws highlighted scope per │ │
│  04 Oil, gas & industrial          │ │ selected industry             │ │
│  05 Commercial & enterprise        │ └───────────────────────────────┘ │
│  06 Critical infrastructure        │                                   │
├────────────────────────────────────────────────────────────────────────┤
│ 8. CONTACT (Void) — Three Lines Converge Into One Node                 │
│  Partnering for a smarter, safer, connected future.                    │
│  ──────────────╲                                                       │
│  ───────────────● [ Discuss your project ]  + Scope Builder link       │
│  ──────────────╱  Download company profile (PDF) ↓                     │
├────────────────────────────────────────────────────────────────────────┤
│ Quiet Footer (Void) · Al-Khobar HQ · EN / العربية                      │
└────────────────────────────────────────────────────────────────────────┘
```

### Mobile (390px Portrait)

```text
┌───────────────────────────────────────┐
│ [CORE-D]                        [Menu]│ 56px sticky
├───────────────────────────────────────┤
│ │ Building digital infrastructure.    │ Single vertical cable spine
│ │ Subhead copy                        │ on logical start
│ │ [Discuss your project]              │ Compact cutaway below text
│ │ Download company profile ↓          │ (no hover/pin required)
│ │ [isometric cutaway diagram]         │
├───────────────────────────────────────┤
│ ├── CONNECT: Cross-section diagram    │ Stacked horizontal scroll-free
│ │   Pull > Splice > Term > Test > Cert│ steps (full clarity static)
├───────────────────────────────────────┤
│ ├── COMPUTE: 42U Rack schematic       │ Unpinned stacked unit list
│ │   Tap unit group to inspect         │
├───────────────────────────────────────┤
│ ├── SECURE: 4-Layer accordion stack   │ Unpinned Field → Control tabs
├───────────────────────────────────────┤
│ LIFECYCLE (vertical 01..08 rail)      │
│ WHY CORE-D (01..07 spec rows)         │
│ INDUSTRIES (tabs + redrawn diagram)   │
│ CONTACT (3 lines meet CTA node)       │
├───────────────────────────────────────┤
│ Quiet Footer · EN / العربية           │
├───────────────────────────────────────┤
│           [ Call +966 13... ]         │ Subtle mobile-only scroll pill
└───────────────────────────────────────┘ (<= 44px; top+bottom <= 15% vh)
```

---

## 4. Motion Storyboard (Scrubbed, Reversible, Zero Hijack)

| Scene | Start State | Scroll / Input Trigger | End State | Duration / Budget | Reduced Motion / Mobile |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Cutaway** | Headline readable (`opacity: 1`); schematic strokes hidden (`strokeDashoffset = 1`) | On mount | Cutaway draws cleanly; 3 traces enter ground; slow signal pulse begins while visible | `1.1s` ease `cubic-bezier(0.22,1,0.36,1)` | Instant drawn state, no pulse |
| **Connect Cross-Section** | Soil hatch & duct outline visible; fiber unpulled | Scroll into section (unpinned scrub) | Fiber line extends through manhole, brief splice spark opacity peak (`250ms`), reaches ODF → Test → Certify | Scrubbed `0 → 100%` over section height | Full fiber drawn + interactive 5-step tabs |
| **Compute 42U Rack** | Empty framed 42U cabinet with open aisle rails | Desktop `≥ 1024px` pin (**max 1.8 screens**); *Skip* button jumps past | Rails, patch panels, switches, servers, PDUs populate unit by unit; cables dress; containment glass outline closes aisle | Scrubbed reversible pin | Unpinned stacked rack inspector |
| **Secure Exploded View** | Compressed 4-layer stack | Desktop `≥ 1024px` pin (**max 1.8 screens**) + click/hover; *Skip* button | Layers translate along isometric Y axis to exploded spacing; active layer highlights its subsystems | Scrubbed reversible pin / `200ms` tap transition | Unpinned interactive 4-layer tabs |
| **Lifecycle Rail** | Marker at `01 Plan` | Scroll progression + click any step | Marker slides (`transform`) `01 Plan → 08 Support`; active summary updates | `220ms` snap | Vertical clickable timeline |
| **Industries Shared Diagram** | `01 Data centers & cloud` highlighted | Click/keyboard select sector | Active sector strokes crossfade and redraw matching nodes on the shared site schematic | `280ms` ease | Instant state highlight |
| **Contact Convergence** | 3 parallel lines approaching submit area | Scroll into view | Lines converge at `45°` into one circular junction node framing primary CTA | Scrubbed `~0.6 screen` | Static converged diagram |
| **Signal Pulses** | Idle when off-screen (`IntersectionObserver`) | Only while section is in viewport | One gentle gradient dash travels slowly along finished paths | `4.5s` linear loop | Disabled |

---

## 5. Service Page & Scope Builder Blueprint

Every service page (`/services/connect`, `/services/compute`, `/services/secure`) follows a predictable procurement structure so visitors reach any service in **2 clicks** and get exact engineering clarity:
1. **What we do** — Hero with breadcrumb, capability accent, isometric schematic, and full scope tables.
2. **How we deliver** — Interactive step flow (`Pull → Splice → Terminate → Test → Certify`, 42U Rack stack, or 4-layer Security stack).
3. **What you receive** — Clear handover deliverables list (test results, labeling, rack elevation docs, punch-list closure, final quality records).
4. **Inline Scope Builder** (no prices) — Checkboxes for capability & work items + site city + target timeline → generates a structured summary and navigates to `/contact` with the form pre-filled (also embedded directly on `/contact`).
5. **Contact CTA** — One click away; mobile tap-to-call always accessible on scroll.

---

## 6. Technical Architecture & Data Flow

```text
┌──────────────────────────────────────────────────────────────────────┐
│                   Typed Content & Scope Definitions                  │
│   EN / AR Copy · Disciplines · Scope Builder Items · Industry Map    │
└───────────────────────────────┬──────────────────────────────────────┘
                                ▼
┌──────────────────────────────────────────────────────────────────────┐
│                App Shell (Already Built in Phase 2)                  │
│  Router (/ , /ar/*) · @theme Tokens · Header · Footer · RTL Context  │
│  Side Progress Rail · Mobile Scroll Tap-to-Call · Prefers-Reduced    │
└───────────────┬───────────────────────────────────┬──────────────────┘
                ▼                                   ▼
┌──────────────────────────────┐    ┌──────────────────────────────────┐
│  Isometric Drawing Library   │    │       Interactive Modules        │
│ • HeroCutawaySVG (30° iso)   │    │ • ScopeBuilder (service+contact) │
│ • ConnectCrossSectionSVG     │    │ • LifecycleRail (Plan → Support) │
│ • ComputeRackSVG (pinned #1) │    │ • IndustryDiagramSwitcher        │
│ • SecureExplodedSVG (pin #2) │    │ • SkipSceneButton (a11y jump)    │
│ • SharedIndustrySVG          │    │ • ContactForm + ConvergenceSVG   │
│ • SignalPulseController      │    │ • Express /api/contact backend   │
└──────────────────────────────┘    └──────────────────────────────────┘
```

### Interactive State Flows
- **Scope Builder → Contact**: Selecting items across Connect/Compute/Secure plus city & timeline serializes cleanly into URL/session state so switching to `/contact` pre-populates the service selector and structured project brief message (fully editable before submission).
- **Pinned Scene Skip Controls**: Each pinned scene renders a subtle keyboard-focusable *"Skip scene"* link that scrolls smoothly past the ScrollTrigger end spacer straight to the next landmark heading.
- **Contact Form Security**: Client + Express server-side field validation, honeypot spam field, per-IP rate limiting, and env-only mail relay configuration—returning honest validation, pending-relay, or error states.
- **Performance Targets**: Lazy-load inner pages and heavy scene wrappers; animate only `transform`, `opacity`, and `stroke-dashoffset`; pause signal pulses via `IntersectionObserver`; target mobile LCP `< 2.5s`, CLS `< 0.1`, INP `< 200ms`, Lighthouse `90+` Performance / `95+` Accessibility.

---

## 7. Next Phases (Stop & Check After Each)

- **Phase 3 — Home with Follow the Signal** *(next upon approval)*: All 8 Home storyboard scenes, shared 30° isometric drawing primitives, side progress rail, skip controls, and mobile scroll tap-to-call.
- **Phase 4 — Service Pages + Scope Builder**: Connect, Compute, and Secure with *What we do / How we deliver / What you receive* + inline Scope Builder.
- **Phase 5 — Supporting Pages & Contact Backend**: About, Industries (shared redrawn diagram), Quality & Safety, Contact + Express `/api/contact` validation/spam protection.
- **Phase 6 — QA & Final Polish**: Responsive sweep (`360–2560px`, portrait/landscape, RTL), keyboard/WCAG 2.2 AA check, build/lint verification, and final TODO checklist.
