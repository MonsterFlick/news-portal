# Editorial News Portal — UI/UX Design System (`design.md`)

> **Single Source of Truth:** This document defines every visual, typographic, spatial, structural, component, responsive, and motion decision for the News Portal UI. Implementation agents must follow these exact tokens, measurements, and behaviors without inventing ad-hoc values.

---

## 1. Design Philosophy & Visual Direction

This news portal is a **modern digital publication**, not a generic CMS template or an admin analytics panel. Its visual system synthesizes three complementary pillars:

1. **Tactile Floating Clarity (Light Theme Core):** Generously rounded white cards (`20px–28px`) resting on a cool-tinted alabaster canvas (`#F4F6FA`). Depth is communicated through soft, multi-layered ambient shadows and restrained blue-to-violet accent gradients rather than heavy outlines.
2. **Editorial Dark Authority (Dark Theme Core):** Deep obsidian-slate surfaces (`#0B0D12` to `#181C26`), high-impact photography framed inside structured bento/editorial grids, compact floating navigation chrome, and razor-sharp typographic hierarchy where white and muted slate text remain effortless to scan over long reading sessions.
3. **Apple-Grade Restraint & Precision:** Optical alignment, concentric border radii, `1px` specular hairline dividers, subtle frosted-glass chrome (`backdrop-filter`) reserved strictly for floating navigation layers, and physical spring-driven micro-interactions running exclusively on GPU-composited properties (`transform`, `opacity`).

### Core Product Tenets
- **Journalism & Photography First:** Images occupy 45–65% of featured card area. UI chrome recedes so headlines, leads, and photography command attention.
- **Layered Depth Without Clutter:** Maximum three visible elevation planes at once (Canvas -> Card Surface -> Floating Navigation/Overlay).
- **Scannable Rhythm:** Consistent 16px/24px/32px editorial rhythm, `tabular-nums` on all dates, reading times, and live rankings, and strict line-clamping on card excerpts.
- **Dual-Theme Parity:** Both Light and Dark themes are first-class citizens with dedicated surface luminance steps, shadow recipes, and image scrims.

---

## 2. Reference Image Analysis

> **Session Note:** No external reference image files were attached in this session. The analysis below synthesizes the exact visual patterns specified for Reference 1, Reference 2, and Apple-inspired minimalism into concrete implementation rules.

### Reference 1 Extraction — Light Soft-Neumorphic Floating System
- **Surface Language:** Clean, soft off-white canvas (`#F4F6FA`) paired with pure elevated white card containers (`#FFFFFF`) and subtle sunken wells (`#EEF1F7`) for inputs and inactive pill tracks.
- **Depth & Edge Definition:** Rather than `1px solid #ccc` borders, cards separate from the canvas via wide, low-opacity ambient shadows (`0 12px 32px -8px rgba(15, 23, 42, 0.07)`) combined with a tight contact shadow and an ultra-subtle `1px` top/outer hairline (`rgba(15, 23, 42, 0.04)`).
- **Accent Signature:** Cool Cobalt Blue (`#2563EB`) transitioning smoothly into Electric Violet (`#7C3AED`)—used strictly for primary CTAs, active navigation indicators, reading progress bars, and subtle focus/active halos.

### Reference 2 Extraction — Dark Editorial Grid & Hierarchy
- **Surface Language:** Non-pure-black obsidian canvas (`#0B0D12`) paired with stepped slate card surfaces (`#13161F` and `#1A1E2A`). Avoids muddy gray gradients.
- **Editorial Grid Architecture:** Asymmetric hero-plus-stack lead module above structured multi-column photo cards, paired with a compact, sticky right rail for ranked trending topics and most-read stories.
- **Image-Heavy Framing:** Full-bleed card thumbnails with rounded inner corners or edge-to-edge card-top bleeds, protected by directional bottom scrims (`linear-gradient(180deg, transparent 35%, rgba(11,13,18,0.88) 100%)`) so overlaid category pills and headlines always pass contrast checks.

### Apple-Inspired Extraction — Precision & Motion
- **Typography & Micro-Spacing:** Tight display tracking (`-0.025em` to `-0.035em`), generous body line height (`1.6–1.7` for article prose, `1.35` for card titles), and concentric rounded corners.
- **Restrained Glassmorphism:** Used *only* for floating navigation containers (Left Sidebar, Bottom Pill Dock, Sticky Top Mobile Header, Search Command Palette) at `blur(20px) saturate(180%)`. Never applied to regular feed cards.
- **Fluid Physics:** Natural decelerating smooth scroll (Lenis) paired with critically damped Framer Motion springs (`stiffness: 380, damping: 32`) that eliminate robotic linear easing.

---

## 3. Complete Color Palette (HEX & RGBA Reference)

### 3.1 Neutral Scale

| Token Role | Light Mode HEX | Dark Mode HEX | Usage |
|---|---|---|---|
| **Canvas Base** | `#F4F6FA` | `#0B0D12` | Page background behind all cards |
| **Canvas Subtle / Sunken** | `#EAEFF7` | `#080A0E` | Input wells, skeleton bases, pill tracks |
| **Surface Elevated 1 (Card)** | `#FFFFFF` | `#13161F` | Standard cards, sidebar rail, widgets |
| **Surface Elevated 2 (Hover/Pop)** | `#F9FAFC` | `#1A1E2A` | Hovered cards, dropdowns, modals |
| **Surface Elevated 3 (Active)** | `#F1F4F9` | `#222736` | Pressed states, active search row |
| **Ink Primary** | `#0F172A` | `#F8FAFC` | Headlines, card titles, primary icons |
| **Ink Secondary** | `#475569` | `#94A3B8` | Descriptions, decks, body copy |
| **Ink Tertiary / Muted** | `#64748B` | `#64748B` | Timestamps, reading time, captions |
| **Ink Subtle / Placeholder** | `#94A3B8` | `#475569` | Input placeholders, disabled states |

> **Dark Mode Body Text Note:** Long-form editorial prose in dark mode uses `#CBD5E1` (not `#FFFFFF`) to prevent halation and eye fatigue, while headlines use `#F8FAFC`.

### 3.2 Brand & Accent Palette

| Token Role | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| **Primary Brand (Cobalt)** | `#2563EB` | `#3B82F6` | Links, active text accents, focus rings |
| **Secondary Brand (Violet)** | `#7C3AED` | `#8B5CF6` | Gradient endpoint, secondary highlights |
| **Accent Soft Tint** | `rgba(37, 99, 235, 0.10)` | `rgba(59, 130, 246, 0.14)` | Category tag fills, active icon backing |
| **Primary Gradient** | `linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)` | `linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)` | Primary buttons, active dock pill, reading bar |
| **Subtle Glow Gradient** | `linear-gradient(135deg, rgba(37,99,235,0.14) 0%, rgba(124,58,237,0.14) 100%)` | `linear-gradient(135deg, rgba(59,130,246,0.20) 0%, rgba(139,92,246,0.20) 100%)` | Featured widget accent, newsletter card glow |

### 3.3 Semantic & Editorial Status Colors

| Indicator | Light HEX | Dark HEX | Soft Surface Fill | Usage |
|---|---|---|---|---|
| **Breaking / Live** | `#E11D48` | `#F43F5E` | `rgba(225, 29, 72, 0.12)` | Breaking ticker badge, live pulsing dot |
| **Success / Verified** | `#059669` | `#10B981` | `rgba(5, 150, 105, 0.12)` | Newsletter subscribed, verified author badge |
| **Warning / Developing** | `#D97706` | `#F59E0B` | `rgba(217, 119, 6, 0.12)` | Developing story tag, offline notice |
| **Info / Analysis** | `#0284C7` | `#38BDF8` | `rgba(2, 132, 199, 0.12)` | Opinion/Deep Dive badge, system hints |

### 3.4 Borders, Hairlines & Image Overlays

| Token Role | Light Mode | Dark Mode |
|---|---|---|
| **Hairline Subtle** | `rgba(15, 23, 42, 0.06)` | `rgba(255, 255, 255, 0.07)` |
| **Border Default** | `rgba(15, 23, 42, 0.10)` | `rgba(255, 255, 255, 0.11)` |
| **Border Strong / Focus** | `#2563EB` | `#60A5FA` |
| **Glass Surface** | `rgba(255, 255, 255, 0.78)` | `rgba(19, 22, 31, 0.76)` |
| **Glass Border** | `rgba(255, 255, 255, 0.65)` | `rgba(255, 255, 255, 0.10)` |
| **Image Bottom Scrim** | `linear-gradient(180deg, rgba(11,13,18,0) 30%, rgba(11,13,18,0.55) 68%, rgba(11,13,18,0.88) 100%)` | Same (always dark scrim for white overlay text) |

---

## 4. Light & Dark Theme Tokens

All theme-aware components must reference semantic CSS variables rather than raw HEX codes. Theme switching operates via `data-theme="light"` or `data-theme="dark"` on `<html>`, defaulting to system preference before user override is persisted.

```css
/* Light Theme (Default) */
:root,
[data-theme="light"] {
  --bg-canvas: #F4F6FA;
  --bg-sunken: #EAEFF7;
  --bg-surface: #FFFFFF;
  --bg-surface-hover: #F9FAFC;
  --bg-surface-active: #F1F4F9;
  --bg-glass: rgba(255, 255, 255, 0.78);
  --bg-glass-heavy: rgba(255, 255, 255, 0.90);

  --text-primary: #0F172A;
  --text-secondary: #475569;
  --text-prose: #1E293B;
  --text-muted: #64748B;
  --text-subtle: #94A3B8;
  --text-inverse: #FFFFFF;
  --text-on-media: #F8FAFC;

  --accent-primary: #2563EB;
  --accent-secondary: #7C3AED;
  --accent-tint: rgba(37, 99, 235, 0.10);
  --accent-gradient: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);
  --accent-gradient-soft: linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(124, 58, 237, 0.12) 100%);

  --status-breaking: #E11D48;
  --status-breaking-bg: rgba(225, 29, 72, 0.10);
  --status-success: #059669;
  --status-success-bg: rgba(5, 150, 105, 0.10);
  --status-warning: #D97706;
  --status-warning-bg: rgba(217, 119, 6, 0.10);

  --border-subtle: rgba(15, 23, 42, 0.06);
  --border-default: rgba(15, 23, 42, 0.10);
  --border-glass: rgba(255, 255, 255, 0.65);
  --ring-focus: 0 0 0 3px rgba(37, 99, 235, 0.28);

  --shadow-card: 0 1px 2px rgba(15, 23, 42, 0.04), 0 10px 28px -8px rgba(15, 23, 42, 0.07);
  --shadow-card-hover: 0 4px 8px rgba(15, 23, 42, 0.05), 0 18px 40px -10px rgba(15, 23, 42, 0.12);
  --shadow-float: 0 8px 32px -4px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.05);
  --shadow-inset-soft: inset 0 1px 2px rgba(15, 23, 42, 0.05);
  --inner-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

/* Dark Theme */
[data-theme="dark"] {
  --bg-canvas: #0B0D12;
  --bg-sunken: #080A0E;
  --bg-surface: #13161F;
  --bg-surface-hover: #1A1E2A;
  --bg-surface-active: #222736;
  --bg-glass: rgba(19, 22, 31, 0.76);
  --bg-glass-heavy: rgba(19, 22, 31, 0.90);

  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;
  --text-prose: #CBD5E1;
  --text-muted: #64748B;
  --text-subtle: #475569;
  --text-inverse: #0B0D12;
  --text-on-media: #F8FAFC;

  --accent-primary: #3B82F6;
  --accent-secondary: #8B5CF6;
  --accent-tint: rgba(59, 130, 246, 0.15);
  --accent-gradient: linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%);
  --accent-gradient-soft: linear-gradient(135deg, rgba(59, 130, 246, 0.18) 0%, rgba(139, 92, 246, 0.18) 100%);

  --status-breaking: #F43F5E;
  --status-breaking-bg: rgba(244, 63, 94, 0.15);
  --status-success: #10B981;
  --status-success-bg: rgba(16, 185, 129, 0.14);
  --status-warning: #F59E0B;
  --status-warning-bg: rgba(245, 158, 11, 0.14);

  --border-subtle: rgba(255, 255, 255, 0.07);
  --border-default: rgba(255, 255, 255, 0.12);
  --border-glass: rgba(255, 255, 255, 0.10);
  --ring-focus: 0 0 0 3px rgba(96, 165, 250, 0.35);

  --shadow-card: 0 2px 6px rgba(0, 0, 0, 0.35), 0 12px 32px -8px rgba(0, 0, 0, 0.50);
  --shadow-card-hover: 0 6px 14px rgba(0, 0, 0, 0.45), 0 22px 44px -10px rgba(0, 0, 0, 0.65);
  --shadow-float: 0 16px 40px -6px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.08);
  --shadow-inset-soft: inset 0 1px 3px rgba(0, 0, 0, 0.45);
  --inner-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
```

---

## 5. Font Families & Typography Scale

### 5.1 Font Stack Decision
- **Primary Editorial & UI Sans:** `Geist` (`Geist Sans`), falling back to `Inter`, `-apple-system`, `BlinkMacSystemFont`, `'Segoe UI'`, `sans-serif`.
- **Technical / Metadata Mono:** `Geist Mono`, falling back to `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace` (used exclusively for live clocks, ticker timestamps, ranked indices `01–05`, and keyboard shortcuts like `⌘K`).

```css
:root {
  --font-sans: var(--font-geist-sans, 'Geist', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif);
  --font-mono: var(--font-geist-mono, 'Geist Mono', ui-monospace, SFMono-Regular, monospace);
}
```

**Global Font Rendering Rules:**
- Enable `font-feature-settings: "cv02", "cv03", "cv04", "cv11";` on body/UI text for clean single-story clarity.
- Use `font-variant-numeric: tabular-nums;` on all dates, durations, reading times, and view/rank counters.
- Use `text-wrap: balance;` on all headlines (`h1`–`h4`) and `text-wrap: pretty;` on article summaries and prose paragraphs.

### 5.2 Complete Type Scale

| Style Name | Desktop Size | Mobile Size | Line Height | Weight | Letter Spacing | Usage |
|---|---|---|---|---|---|---|
| `display-hero` | `2.75rem` (44px) | `1.875rem` (30px) | `1.08` | `700` | `-0.035em` | Hero lead headline & article detail `H1` |
| `heading-1` | `2rem` (32px) | `1.5rem` (24px) | `1.15` | `700` | `-0.028em` | Featured story overlay title, page title |
| `heading-2` | `1.5rem` (24px) | `1.25rem` (20px) | `1.22` | `650` / `600` | `-0.022em` | Major section headers ("Latest Stories", "Tech") |
| `heading-3` | `1.1875rem` (19px) | `1.0625rem` (17px) | `1.30` | `600` | `-0.016em` | Standard news card title |
| `heading-4` | `0.9375rem` (15px) | `0.9375rem` (15px) | `1.35` | `600` | `-0.010em` | Horizontal card title, Trending widget title |
| `lead-deck` | `1.125rem` (18px) | `1rem` (16px) | `1.55` | `400` | `-0.008em` | Hero article subheadline / article deck |
| `body-prose` | `1.0625rem` (17px) | `1rem` (16px) | `1.70` | `400` | `-0.003em` | Long-form article reading body (max `68ch`) |
| `body-ui` | `0.875rem` (14px) | `0.875rem` (14px) | `1.50` | `400` / `500` | `0em` | Card excerpt (2-line clamp), nav labels, inputs |
| `meta-caption` | `0.75rem` (12px) | `0.75rem` (12px) | `1.40` | `500` | `0.005em` | Author name, date, reading time, source |
| `overline-kicker` | `0.6875rem` (11px) | `0.6875rem` (11px) | `1.20` | `700` | `0.08em` | Category pill, `BREAKING`, `LIVE`, `TRENDING` (`uppercase`) |

---

## 6. Spacing System

Built on a strict **4px base grid**. No arbitrary spacing values (`13px`, `18px`, `22px`, `35px`) are permitted.

| Token | Value | Semantic Usage |
|---|---|---|
| `--space-1` | `4px` | Inline icon-to-text gap, tight badge padding |
| `--space-2` | `8px` | Metadata dot gaps, compact pill gap, stack micro-gap |
| `--space-3` | `12px` | Horizontal card internal gap, nav item vertical padding |
| `--space-4` | `16px` | Compact card padding, mobile screen edge gutter, grid gap (mobile) |
| `--space-5` | `20px` | Standard card padding, sidebar internal padding |
| `--space-6` | `24px` | Desktop grid column/row gap, Hero card padding, right rail gap |
| `--space-8` | `32px` | Major editorial section separation, featured card padding |
| `--space-10` | `40px` | Hero-to-feed vertical break |
| `--space-12` | `48px` | Major category band separation |
| `--space-16` | `64px` | Page footer top clearance |
| `--space-24` | `96px` | Bottom clearance on all pages so content never hides behind the Floating Bottom Dock |

---

## 7. Border-Radius System

Follows **optical concentricity**: when an inner rounded element (like a thumbnail or button) sits inside a padded container, `innerRadius = outerRadius - padding` (clamped at `--radius-sm`).

| Token | Value | Assigned Components |
|---|---|---|
| `--radius-xs` | `6px` | Breaking badge, inline code/shortcut kbd chip, progress bar ends |
| `--radius-sm` | `10px` | Horizontal card thumbnail (`80×80` or `96×72`), small buttons, icon tiles |
| `--radius-md` | `14px` | Nested card thumbnail (inside `16px–20px` padded card), search input, dropdown items |
| `--radius-lg` | `20px` | Standard news card, Horizontal news card container, Right rail widgets |
| `--radius-xl` | `24px` | Hero article container, Featured story card, Newsletter module, Floating Sidebar |
| `--radius-2xl` | `28px` | Search Command-K modal, Mobile bottom sheet drawer |
| `--radius-pill` | `9999px` | Floating Bottom Dock, Category pills, Bookmark buttons, Avatars, "Live" pills |

---

## 8. Shadows, Blur & Elevation

### 8.1 Elevation Hierarchy (`z-index`)

| Layer | `z-index` | Elements |
|---|---|---|
| Base Canvas | `0` | Page background |
| Content Cards | `1` | Standard, Horizontal, Featured, Hero cards |
| Card Overlay Badges | `10` | Image category pills, card bookmark button |
| Sticky Content Chrome | `20` | Sticky Category Selector bar, Right rail sticky group |
| Top Progress & Ticker | `30` | Article reading progress bar (`2.5px` top edge), Sticky Breaking Ticker |
| Floating Navigation | `40` | Left Floating Vertical Sidebar, Floating Bottom Pill Dock, Mobile Header |
| Popovers & Tooltips | `50` | Sidebar hover label tooltip, Share menu, Theme popover |
| Modals & Sheets | `60` | Search Command-K Overlay, Mobile Navigation Drawer |
| Toasts | `70` | "Saved to Bookmarks", "Link copied" floating pill notifications |

### 8.2 Blur & Glassmorphism Rules
- **Floating Chrome Formula:** `background: var(--bg-glass); backdrop-filter: blur(20px) saturate(180%); -webkit-backdrop-filter: blur(20px) saturate(180%); border: 1px solid var(--border-glass);`
- **Fallback (`@supports not (backdrop-filter: blur(1px))`):** Switch background to `--bg-surface` at `96%` opacity so readability never degrades.
- **Restriction:** Never apply `backdrop-filter` to more than 3 simultaneously visible regions. Feed cards remain opaque (`--bg-surface`) for 60 FPS scroll performance.

---

## 9. Component Specifications

### 9.1 Breaking News Ticker
- **Container:** Full-width within main editorial grid, height `40px` (desktop) / `36px` (mobile), radius `--radius-pill`, surface `--bg-surface`, border `1px solid var(--border-subtle)`, shadow `--shadow-card`.
- **Left Anchor:** Fixed `BREAKING` or `LIVE` pill (`height: 24px`, background `--status-breaking-bg`, text `--status-breaking`, `overline-kicker` typography) with an `8px` pulsing dot (`animate-pulse` ring around solid `6px` core).
- **Content Track:** Single-line horizontal headline (`body-ui`, `font-weight: 500`, `--text-primary`) followed by relative time (`2m ago` in `Geist Mono`, `--text-muted`).
- **Behavior:** Auto-cycles through active breaking alerts every `6s` with vertical slide-fade (`y: 10 -> 0 -> -10`) or smooth marquee if text exceeds width; **pauses immediately on hover/focus**. Right edge houses previous/next chevron buttons (`28×28px`) and an optional dismiss (`×`) button.

### 9.2 Hero Article
- **Desktop Anatomy (`>= 1024px`):** Asymmetric 12-column split card (`--bg-surface`, radius `--radius-xl`, padding `24px`, shadow `--shadow-card`, `min-height: 440px`).
  - **Media Column (7 cols / ~58%):** `16:10` image frame with `--radius-lg` (`20px`), `object-fit: cover`, subtle hover zoom (`scale(1.025)`). Top-left floating frosted glass category + "Editor's Pick" badge.
  - **Editorial Column (5 cols / ~42%):** Vertically balanced flex column (`justify-content: space-between`, `padding: 12px 8px 12px 24px`).
    - Top: Category kicker (`overline-kicker`, accent gradient text or `--accent-primary`) + "Breaking / Exclusive" tag if applicable.
    - Middle: `display-hero` headline (max 3 lines) + `lead-deck` excerpt (max 3 lines, `--text-secondary`).
    - Bottom: Author strip (`32px` avatar, name, verified icon) + date & reading time + Bookmark button (`40×40px` pill).
- **Mobile Anatomy (`< 768px`):** Vertical stack inside `--radius-xl` card; edge-to-edge top image (`16:10`), `20px` padded body below.

### 9.3 Featured Story Card
- **Purpose:** Secondary high-impact visual story placed alongside or directly beneath the Hero (2-up or 3-up feature band).
- **Anatomy:** Full-bleed photographic card (`aspect-ratio: 4/3` on desktop, `16/10` on mobile), radius `--radius-xl`, `overflow: hidden`.
- **Overlay:** Bottom directional dark scrim (`linear-gradient(180deg, transparent 30%, rgba(11,13,18,0.88) 100%)`) guarantees `>= 7:1` contrast for `--text-on-media`.
- **Content Placement:** Top-left frosted category pill (`rgba(15,23,42,0.48)` + `blur(12px)` + white text); top-right frosted Bookmark button (`36×36px`); bottom-pinned `24px`-padded block containing `heading-1`/`heading-2` title (max 3 lines) and compact white-70% metadata row (`Author · 4 min read`).

### 9.4 Standard News Card
- **Anatomy:** Vertical card (`--bg-surface`, radius `--radius-lg`, padding `12px` around media + `16px 8px 8px` around body—or `0px` top bleed media with `20px` body padding. **Decision: Padded Inset Frame** per Reference 1 softness: `12px` outer padding, media has `--radius-md` (`14px`) matching optical concentricity!).
- **Media:** Strict `aspect-ratio: 16 / 10`, `object-fit: cover`, skeleton placeholder while loading.
- **Body:**
  - Row 1: Category pill (`overline-kicker`, `--accent-tint` fill, `--accent-primary` text) + `readingTime` (`Geist Mono`, `12px`).
  - Row 2: `heading-3` Title (clamped to max `3` lines via `-webkit-line-clamp: 3`).
  - Row 3: `body-ui` Excerpt (`14px`, `--text-secondary`, clamped to `2` lines).
  - Row 4 (Footer): `1px` top hairline (`--border-subtle`, `padding-top: 12px`), Author avatar (`24px`) + Name + Relative Date on left; Bookmark icon button (`32×32px` visual, `44×44px` hit target via invisible pseudo-element) on right.
- **Hover State:** Card lifts `translateY(-3px)`, shadow transitions to `--shadow-card-hover`, inner image scales to `1.035`.

### 9.5 Horizontal News Card
- **Usage:** Latest News chronological feed, Search results, Mobile secondary feed, Related stories list.
- **Anatomy:** Flex row (`gap: 16px`, `padding: 14px`, radius `--radius-lg`, `--bg-surface`, `align-items: center`).
- **Thumbnail:** Fixed square/landscape right-or-left aligned (`112×84px` desktop, `88×88px` mobile), radius `--radius-sm` (`10px`), `flex-shrink: 0`. (Decision: **Thumbnail on Right on Mobile**, **Thumbnail on Left on Desktop**—or consistently Right so headlines align down a clean left edge! **Decision: Thumbnail consistently on Left on Desktop (`120×90px`), Right on Mobile (`84×84px`)** for thumb-friendly scanning).
- **Content:** Category kicker (`11px`) -> `heading-4` Title (max `2` lines) -> `meta-caption` footer (`Author · 2h ago · 3 min read`).

### 9.6 Trending News Widget (Right Rail)
- **Container:** `--bg-surface`, radius `--radius-lg`, `padding: 20px`, shadow `--shadow-card`.
- **Header:** Flame/TrendingUp icon (`18px`, gradient or `--status-breaking`) + `heading-4` "Trending Now" + subtle "Live" pill.
- **List Items (5 items max):** Separated by `1px solid var(--border-subtle)` (`padding: 12px 0`).
  - Left: Rank index `01`–`05` (`Geist Mono`, `18px`, `font-weight: 700`, `--text-subtle` for `02–05`, `--accent-gradient` text-clip for `01`).
  - Middle: Category label (`11px`) + `heading-4` 2-line title + read count/velocity (`12px` muted, e.g., `14.2k reads`).
  - Right: Optional `48×48px` `--radius-xs` (`6px`) micro-thumbnail for top 3 items.

### 9.7 Category Selector
- **Anatomy:** Horizontal pill rail (`height: 44px`, `gap: 8px`) containing: `All`, `World`, `Technology`, `Business`, `Science`, `Culture`, `Climate`, `Design`.
- **Styling:**
  - Inactive pill: `padding: 8px 16px`, radius `--radius-pill`, `--bg-surface` (or transparent on sunken rail), `border: 1px solid var(--border-subtle)`, `--text-secondary`, `13px` `font-weight: 500`.
  - Active pill: Framer Motion `layoutId="activeCategoryPill"` background using `--accent-gradient`, `--text-inverse` (`#FFFFFF`), `font-weight: 600`, soft glow shadow `0 4px 14px rgba(37, 99, 235, 0.28)`.
- **Scroll Behavior:** Sticky below top safe-area (`top: 12px`) when scrolled past Hero; overflows horizontally with hidden scrollbars and subtle right/left gradient edge masks on mobile/tablet.

### 9.8 Author Information
- **Inline Variant (Cards):** `24×24px` circular avatar (`1px solid var(--border-subtle)`), `8px` gap, Author Name (`12px`, `font-weight: 600`, `--text-primary`).
- **Article Header Variant:** `44×44px` circular avatar with subtle `2px` ring (`--bg-surface` + `--accent-primary` outer ring for senior/verified editors), Name (`15px`, `font-weight: 600`) + Verified check icon (`14px`, `--accent-primary`) on line 1, Role/Beat (`"Senior Technology Correspondent"`) on line 2 (`13px`, `--text-muted`).

### 9.9 Publication Date & Reading Time
- **Format:** `Dec 16, 2026` (or relative `< 24h`: `3h ago`) + ` · ` + `6 min read`.
- **Typography:** `meta-caption` (`12px`), `font-variant-numeric: tabular-nums`, `--text-muted`.
- **Iconography:** Optional `13px` Lucide `Clock` (`stroke-width: 1.75`) before reading time; hover `<time datetime="...">` shows exact ISO/local timestamp tooltip.

### 9.10 Bookmark Button
- **Dimensions:** `36×36px` (in cards) or `40×40px` (in hero/article header) circular pill, expanded touch target to `44×44px` on touch devices.
- **States:**
  - Default: `--bg-sunken` (or frosted dark glass on media cards), `--text-secondary` outline bookmark icon.
  - Hover: `--accent-tint` background, `--accent-primary` icon, scale `1.06`.
  - Saved (`aria-pressed="true"`): `--accent-tint` background, solid filled bookmark icon in `--accent-primary` (or `--accent-gradient` fill), triggers crisp spring pop (`scale: [1, 1.28, 1]`) and subtle toast confirmation.

### 9.11 Article Reading Progress
- **Top Linear Bar:** Fixed `top: 0; left: 0; right: 0; height: 3px; z-index: 30;`, background `transparent`, fill bar uses `--accent-gradient` driven by `transform: scaleX(progress)` (`transform-origin: left`) via Framer Motion `useScroll` + `useSpring`.
- **Floating Pill Indicator (Article Detail Desktop):** Optional `36px`-tall pill next to bottom dock or top-right showing `42%` in `Geist Mono` + `"Back to top"` button once scroll > `20%`.

### 9.12 Related Stories
- **Placement:** Bottom of article detail view, separated by `48px` top margin and `1px solid var(--border-subtle)`.
- **Header:** `heading-2` "Continue Reading" + `"View all in {Category}"` link.
- **Layout:** 3-column grid of **Standard News Cards** on desktop (`>= 1024px`), 2-column on tablet, and a **horizontal snap carousel** (`82vw` card width + `16px` gap) on mobile so the page doesn't stretch endlessly vertically.

### 9.13 Search Interface
- **Trigger:** Sidebar search icon / Header search pill (`"Search stories, topics…"` + `⌘K` mono badge).
- **Modal (Desktop Command Palette):** Centered top-third (`top: 12vh`), `max-width: 640px`, radius `--radius-2xl` (`28px`), `--bg-glass-heavy`, `backdrop-filter: blur(24px)`, shadow `--shadow-float`.
- **Structure:**
  - Top input bar (`height: 60px`, `20px` search icon, `16px` input, clear button, `ESC` chip).
  - Filter chips (`All`, `Articles`, `Authors`, `Topics`).
  - Instant Results list using compact Horizontal Card rows with matched query highlighting (`--accent-tint` background).
  - Empty query state shows **Recent Searches** + **Trending Topics** pill cloud.
- **Mobile:** Expands to full-screen sheet with auto-focused input and sticky "Cancel" text button.

### 9.14 Newsletter Subscription
- **Anatomy:** Elevated editorial callout card (`--bg-surface`, subtle background wash `--accent-gradient-soft` at `40%` opacity on top-right corner, radius `--radius-xl`, `padding: 28px`, border `1px solid var(--border-subtle)`).
- **Content:**
  - Kicker: `DAILY BRIEFING` (`overline-kicker`, `--accent-primary`).
  - Headline: `heading-2` "Sharp analysis, delivered at 7 AM."
  - Subcopy: `body-ui` (`--text-secondary`).
  - Form: Pill input (`height: 46px`, `--bg-sunken`, `--shadow-inset-soft`, `padding: 0 18px`) + inline or adjacent pill CTA button (`height: 46px`, `--accent-gradient`, `#FFFFFF`, `font-weight: 600`, `"Subscribe"`).
  - Microcopy: `"No spam. Unsubscribe anytime."` (`11px`, `--text-muted`).
- **States:** Inline validation error (`--status-breaking`), loading spinner inside button, and animated success swap showing emerald checkmark (`--status-success`) + `"You're on the morning list."`

### 9.15 Empty & Loading States
- **Loading (Skeletons):** Must match the *exact* dimensions, aspect ratios (`16/10`), and border radii of target cards to guarantee `CLS = 0`. Use `--bg-sunken` with a subtle diagonal shimmer (`linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)` in dark, `rgba(255,255,255,0.55)` in light, `1.6s` ease-in-out infinite).
- **Empty States (Bookmarks / Filtered Feed / Zero Search Hits):**
  - Centered editorial container (`max-width: 380px`, `padding: 48px 24px`).
  - `56×56px` rounded-full soft-tinted icon container (`--accent-tint` + `24px` Lucide icon).
  - `heading-3` clear title (e.g., `"No saved stories yet"`) + `body-ui` helpful guidance + single primary/secondary pill action (`"Explore Top Stories"` or `"Clear Filters"`).

---

## 10. Desktop Layout Architecture (`>= 1024px`)

The desktop layout creates a balanced three-zone editorial shell inside a generous viewport canvas:

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ [Fixed]     [Main Editorial Canvas — max 960px]        [Sticky Right Rail]   │
│ ┌───┐       ┌──────────────────────────────────┐       ┌──────────────────┐  │
│ │Nav│       │ [Breaking News Ticker Pill]      │       │ Search Trigger   │  │
│ │   │       ├──────────────────────────────────┤       ├──────────────────┤  │
│ │   │       │ [Sticky Category Selector Rail]  │       │ Trending Topics  │  │
│ │   │       ├──────────────────────────────────┤       │ (Pill Cloud)     │  │
│ │   │       │ [Hero Article (12-col split)]    │       ├──────────────────┤  │
│ │   │       ├────────────────┬─────────────────┤       │ Most Read (01-05)│  │
│ │   │       │ Featured Story │ Featured Story  │       ├──────────────────┤  │
│ │   │       ├──────────┬─────┴────┬────────────┤       │ Popular          │  │
│ │   │       │ Std Card │ Std Card │ Std Card   │       │ Categories       │  │
│ │   │       ├──────────┴──────────┴────────────┤       ├──────────────────┤  │
│ │   │       │ Latest News Feed (Horiz. Cards)  │       │ Compact          │  │
│ │   │       ├──────────────────────────────────┤       │ Newsletter       │  │
│ │   │       │ Category Spotlight Band (3-col)  │       │ Widget           │  │
│ └───┘       └──────────────────────────────────┘       └──────────────────┘  │
│                        ┌─────────────────────────┐                           │
│                        │ [Floating Bottom Dock]  │                           │
│                        └─────────────────────────┘                           │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Spatial Rules & Proportions
- **Left Gutter Clearance:** Main content container has `padding-left: 100px` (`16px` sidebar offset + `68px` collapsed sidebar width + `16px` breathing gap) on `1024px–1439px`, and centers cleanly within `max-width: 1440px` on `>= 1440px` while maintaining at least `100px` left clearance.
- **Main + Right Rail Split:**
  - `1024px–1279px`: Single editorial main column (`1fr`) + `296px` right rail (`gap: 24px`). Standard news grid uses **2 columns**.
  - `1280px–1439px`: Main column (`1fr`) + `320px` right rail (`gap: 28px`). Standard news grid uses **2 or 3 columns**.
  - `>= 1440px`: Centered wrapper (`max-width: 1360px` excluding left rail), main column `~960px` + `340px` right rail (`gap: 32px`). Standard news grid uses **3 columns**.
- **Top Header Strip (Minimal):** Desktop avoids a heavy full-width top navbar. Instead, the publication wordmark, live date/weather or edition switcher, Search `⌘K` pill, and Theme Toggle sit cleanly in a slim `56px` inline editorial masthead at the top of the main column—keeping vertical focus on the Hero.
- **Sticky Right Rail:** `position: sticky; top: 24px; align-self: start;` containing Trending Topics pill cloud, Most Read ranked widget (`01–05`), Popular Categories with story counts, and a compact Newsletter subscription card.

---

## 11. Mobile-First Layout Architecture (`320px–767px`)

Mobile must feel indistinguishable from a flagship native iOS editorial app:

- **Compact Top Navigation (`56px + env(safe-area-inset-top)`):**
  - Sticky frosted bar (`--bg-glass`, `blur(20px)`, bottom `1px solid var(--border-subtle)`).
  - Left: Menu button (`44×44px` tap target) opening the Categories/Settings Drawer.
  - Center: Crisp publication wordmark.
  - Right: Search icon button (`44×44px`) + Theme toggle (`44×44px`).
- **Breaking Ticker:** Slim `36px` pill directly below top bar with `16px` horizontal margin.
- **Horizontally Scrollable Categories:** Edge-to-edge scrolling strip (`padding: 0 16px`, `gap: 8px`, `scroll-snap-type: x proximity`), single tap switches feed cleanly.
- **Full-Width Featured / Hero Card:** Single-column full-width card (`16px` horizontal page margin), `16:10` photographic top, bold `30px` (`1.875rem`) title, single-line author/time row.
- **Swipe-Friendly Trending Carousel:** Horizontal scroll-snap track (`scroll-snap-type: x mandatory`, `grid-auto-columns: 82%`, `gap: 12px`, `padding: 0 16px`) showing 1.15 cards at once to visually afford horizontal swiping.
- **Main News Feed:**
  - Alternating rhythm: `2` Standard vertical cards followed by `3` compact Horizontal cards (thumbnail on right) to create visual tempo without thumb fatigue.
  - Right-rail desktop widgets (Trending Topics, Most Read, Newsletter) are seamlessly woven into the single-column flow between content bands—never hidden or jammed into cramped sidebars.
- **Safe-Area & Touch Discipline:**
  - All interactive controls `>= 44×44px`.
  - Bottom page padding `96px + env(safe-area-inset-bottom)` to clear the Floating Bottom Dock.
  - Desktop hover sidebar is completely absent (`display: none`); replaced by the Bottom Dock + Top-Left Sheet Drawer for all secondary categories and settings.

---

## 12. Floating Sidebar & Bottom Dock Specifications

### 12.1 Floating Vertical Sidebar (Desktop & Tablet `>= 768px`)
- **Positioning:** `position: fixed; left: 16px; top: 50%; transform: translateY(-50%); z-index: 40;` (caps at `max-height: calc(100vh - 48px)` with internal overflow scroll if viewport height is short).
- **Dimensions:**
  - Collapsed (Default): `width: 64px`, `padding: 12px 10px`.
  - Expanded (Hover / `focus-within` / Toggle Pin): `width: 224px`.
  - **Overlay Expansion Rule:** Expansion animates purely via width/transform *over* the left canvas gutter with elevated `--shadow-float` and `--bg-glass-heavy`. It **never** shifts or reflows the main editorial grid.
- **Surface:** `--bg-glass`, `backdrop-filter: blur(20px) saturate(180%)`, radius `--radius-xl` (`24px`), `border: 1px solid var(--border-glass)`, shadow `--shadow-float`.
- **Navigation Groups:**
  1. **Brand Mark** (top `40×40px` emblem; expands to show publication name).
  2. **Primary Nav:** `Home` (Top Stories), `Explore`, `Categories` (opens nested quick-list or drawer), `Bookmarks` (with live count pill), `Trending`.
  3. **Divider:** `1px solid var(--border-subtle)`, `margin: 8px 4px`.
  4. **Utilities:** `Theme Switch` (Sun/Moon icon + label), `Settings` (Preferences modal).
- **Active Indicator:** Animated pill using Framer Motion `layoutId="sidebarActivePill"` (`height: 44px`, radius `--radius-md` `14px`, background `--accent-gradient-soft`, left `3px` vertical accent bar in `--accent-primary`, text/icon in `--accent-primary` or `#FFFFFF` on dark).
- **Label Reveal:** Labels start at `opacity: 0; transform: translateX(-6px); pointer-events: none` and transition to `opacity: 1; transform: translateX(0)` with `80ms` stagger/delay on expansion so icons stay rock-steady.

### 12.2 Floating Pill Bottom Dock (All Breakpoints, Adapted)
- **Positioning:** `position: fixed; left: 50%; transform: translateX(-50%); bottom: max(18px, env(safe-area-inset-bottom)); z-index: 40;`
- **Surface:** `--bg-glass-heavy`, `backdrop-filter: blur(24px) saturate(180%)`, radius `--radius-pill` (`9999px`), `border: 1px solid var(--border-glass)`, shadow `--shadow-float`.
- **Dimensions:**
  - Mobile (`< 768px`): `height: 60px`, `padding: 6px`, `width: calc(100vw - 32px); max-width: 380px;`, evenly distributed 4 items (`justify-content: space-around`).
  - Desktop (`>= 768px`): Compact centered pill (`height: 54px`, `padding: 5px 8px`, `gap: 4px`), auto-sizes to content (`~280px–340px`).
- **Items (Exact 4 Core Destinations):**
  1. `Home` (Home icon)
  2. `Explore` (Compass icon)
  3. `Bookmarks` (Bookmark icon + subtle `6px` dot or count when > 0)
  4. `Profile` (User/Avatar icon)
- **Active State & Micro-Interaction:**
  - Active item gets Framer Motion `layoutId="dockActivePill"` (`--accent-gradient`, `#FFFFFF` icon & label, `radius: 9999px`).
  - Tap/Click feedback: `whileTap={{ scale: 0.92 }}`.
  - Desktop hover: Inactive item gently shifts `--bg-surface-active` and icon scales `1.08`.
- **Scroll Behavior (Mobile Only):** Smoothly translates `translateY(calc(100% + 28px))` when scrolling rapidly downward (`deltaY > 12px` after `160px` scroll), and springs back immediately on upward scroll intent or reaching bottom. Always remains visible on Desktop unless reading distraction-free mode is toggled.

---

## 13. Animation & Motion Specifications

### 13.1 Lenis Smooth Scrolling Configuration
Initialize Lenis at the root layout client wrapper, synced with `requestAnimationFrame` (or Framer Motion's `frame` loop):

```ts
const lenisConfig = {
  lerp: 0.085,            // Natural Apple-like inertia without sluggishness
  duration: 1.15,         // Used for programmatic scrollTo calls
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.5,
  infinite: false,
};
```

- **Nesting Rule:** Any internal scrollable overlay (Search modal results list, Mobile drawer, Code blocks) MUST include `data-lenis-prevent` so Lenis does not hijack inner scroll containers.
- **Anchor / Section Jump:** Use `lenis.scrollTo(target, { offset: -76, duration: 1.0 })` for category jumps and `"Back to top"`.
- **Reduced Motion:** Disable Lenis (`lenis.destroy()` / do not instantiate) when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is `true`.

### 13.2 Framer Motion Physics & Tokens

```ts
export const motionTokens = {
  // Apple-like crisp cubic bezier
  easeOutExpo: [0.22, 1, 0.36, 1] as const,

  // Spring presets
  springSnappy: { type: "spring", stiffness: 420, damping: 32, mass: 0.8 },
  springGentle: { type: "spring", stiffness: 280, damping: 28, mass: 1.0 },
  springDock:   { type: "spring", stiffness: 500, damping: 34, mass: 0.7 },

  // Durations
  fast: 0.16,
  normal: 0.28,
  slow: 0.45,
};
```

### 13.3 Component Animation Contracts
- **Scroll-Reveal Cards:** `initial={{ opacity: 0, y: 16 }}` -> `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.12 }}`, `transition={{ duration: 0.42, ease: motionTokens.easeOutExpo }}`. Stagger grid siblings by `45ms` (capped at `4` cards per row so lower cards never lag).
- **Card Hover Elevation:** Use CSS `transform: translateY(-3px)` + `box-shadow` transition (`220ms cubic-bezier(0.22, 1, 0.36, 1)`) rather than animating layout properties (`margin`, `height`, `padding`).
- **Sidebar Expansion:** `transition={{ type: "spring", stiffness: 360, damping: 32 }}` on `width`, `will-change: width` during hover only.
- **Image Parallax (Hero Only):** Subtle `useScroll` + `useTransform(scrollYProgress, [0, 1], [-12, 12])` on `y` inside an `overflow: hidden` container (`scale: 1.06` base so edges never clip). Disabled on mobile touch devices for battery and 60 FPS stability.
- **Theme Switching:** Apply a synchronized `220ms ease` transition on `background-color`, `color`, `border-color` only during active theme toggle (via a temporary `.theme-transitioning` class removed after `250ms` so normal hover states aren't slowed down).
- **Page Transitions:** Subtle crossfade + `8px` vertical settle (`opacity: 0 -> 1`, `y: 8 -> 0`, `duration: 0.24s`).
- **Reduced Motion Compliance:** Wrap the app in `<MotionConfig reducedMotion="user">` and include `@media (prefers-reduced-motion: reduce)` CSS overrides collapsing durations to `0.01ms` and disabling parallax/marquee/hover translations.

---

## 14. Responsive Breakpoints Matrix

| Breakpoint | Width Range | Grid Columns (Main) | Left Sidebar | Right Sidebar | Bottom Dock | Container Padding |
|---|---|---|---|---|---|---|
| **Mobile** | `320px – 767px` | `1` col (Trending uses horizontal snap carousel) | Hidden (replaced by Top Drawer) | Inline sections woven into feed | Full-width pill (`max 380px`), auto-hide on down-scroll | `16px` |
| **Tablet** | `768px – 1023px` | `2` cols (Hero spans full `2` cols) | Collapsed `64px` floating rail (tap/hover expand) | Stacks as 2-col widget grid below Hero/Featured | Centered `320px` pill | `20px` (plus `88px` left rail clearance) |
| **Desktop** | `1024px – 1439px` | `2` cols (`1024–1279`) / `3` cols (`1280–1439`) | Collapsed `64px`, expands to `224px` overlay on hover | Sticky `296px–320px` right rail | Centered compact pill (`height: 54px`) | `24px` (plus `100px` left rail clearance) |
| **Large Desktop** | `1440px+` | `3` cols (Hero 12-col split + 2-up Featured + 3-col Standard) | Collapsed `64px`, expands to `224px` overlay on hover | Sticky `340px` right rail | Centered compact pill (`height: 54px`) | `32px` (centered `max-width: 1360px` canvas) |

### Breakpoint-Specific Rules
- **320px–374px (Small Mobile):** Reduce `display-hero` to `1.625rem` (`26px`), reduce Hero card padding to `16px`, hide secondary reading-time icon (keep text `4m read`).
- **768px–1023px (Tablet):** Avoid squeezing a right sidebar next to a 1-col feed. Keep the main grid spacious at 2 columns and render Trending + Most Read side-by-side in a 2-column widget row.
- **1440px+:** Enforce `max-width: 1360px` for the main+right-rail container so line lengths never become uncomfortably wide on 27"+ monitors.

---

## 15. Accessibility & Performance Rules

### 15.1 Accessibility (WCAG 2.1 AA Minimum)
- **Contrast Verification:**
  - Body text (`--text-primary` / `--text-prose`) vs. `--bg-surface` must meet `>= 7:1` (AAA) where possible, minimum `4.5:1`.
  - Muted metadata (`#64748B`) passes `4.5:1` on `#FFFFFF` (`4.76:1`); in Dark Mode `#94A3B8` on `#13161F` exceeds `6.2:1`. Never use `#64748B` for long text on `#13161F`—reserve it strictly for non-essential dividers or use `#8896AB` (`>= 4.8:1`) if small text needs higher legibility.
- **Semantic Landmarks:**
  - `<header>` for masthead, `<nav aria-label="Primary">` for sidebar, `<nav aria-label="Quick navigation">` for bottom dock, `<main id="main-content">` for primary stories, `<aside aria-label="Trending and highlights">` for right rail, `<article>` for every news card with single clickable stretched link (`::after` pattern) so screen readers don't announce duplicate links.
- **Keyboard & Focus:**
  - Provide a visually hidden `"Skip to main content"` link visible on `:focus`.
  - Every interactive element must show `box-shadow: var(--ring-focus)` on `:focus-visible` (never `outline: none` without replacement).
  - Search modal traps focus, supports `↑`/`↓` result navigation, and closes on `Escape`.
- **Interactive ARIA:**
  - Bookmark buttons use `aria-pressed={isSaved}` and dynamic `aria-label="Save {title} to bookmarks"`.
  - Breaking ticker uses `aria-live="polite"` (not `assertive`) and a pause toggle button.

### 15.2 Performance Budgets (60 FPS & Core Web Vitals)
- **LCP (`<= 1.8s`):** Hero image must load eagerly (`priority`, `fetchPriority="high"`), use responsive `sizes`, and serve AVIF/WebP.
- **CLS (`0.00`):** Every image wrapper declares explicit `aspect-ratio` (`16/10`, `4/3`, `1/1`). Skeletons match final card heights identically. Fonts use `font-display: swap` with size-adjusted fallback metrics.
- **60 FPS Scrolling:**
  - Animate *only* `transform` and `opacity` (plus `clip-path` where needed). Never animate `top`, `left`, `width` (except isolated fixed sidebar), or `box-shadow` directly on 20+ cards simultaneously—prefer a pseudo-element opacity fade for elevated hover shadows if card count > 24.
  - Apply `content-visibility: auto; contain-intrinsic-size: 0 420px;` on below-the-fold category bands.

---

## 16. Complete Reusable CSS Variables (`tokens.css`)

Copy this file directly as the foundational stylesheet for the project:

```css
/* ==========================================================================
   Editorial News Portal — Master Design Tokens
   ========================================================================== */

:root {
  /* Typography */
  --font-sans: var(--font-geist-sans, 'Geist', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
  --font-mono: var(--font-geist-mono, 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace);

  --text-display: clamp(1.875rem, 1.45rem + 1.8vw, 2.75rem);
  --text-h1: clamp(1.5rem, 1.25rem + 1vw, 2rem);
  --text-h2: clamp(1.25rem, 1.12rem + 0.5vw, 1.5rem);
  --text-h3: clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem);
  --text-h4: 0.9375rem;
  --text-lead: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --text-prose: clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);
  --text-ui: 0.875rem;
  --text-meta: 0.75rem;
  --text-kicker: 0.6875rem;

  /* Spacing Scale (4px base) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;

  /* Border Radius */
  --radius-xs: 6px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 24px;
  --radius-2xl: 28px;
  --radius-pill: 9999px;

  /* Z-Index Layers */
  --z-base: 0;
  --z-card: 1;
  --z-card-badge: 10;
  --z-sticky: 20;
  --z-progress: 30;
  --z-nav: 40;
  --z-popover: 50;
  --z-modal: 60;
  --z-toast: 70;

  /* Layout Dimensions */
  --sidebar-collapsed: 64px;
  --sidebar-expanded: 224px;
  --right-rail-width: 320px;
  --container-max: 1360px;
  --mobile-header-h: 56px;
  --dock-height-desktop: 54px;
  --dock-height-mobile: 60px;

  /* Motion */
  --ease-apple: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-snappy: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 160ms;
  --duration-normal: 260ms;
  --duration-slow: 420ms;

  /* Glass Blur */
  --blur-glass: blur(20px) saturate(180%);
  --blur-modal: blur(24px) saturate(180%);

  /* Light Theme Colors (Default) */
  --bg-canvas: #F4F6FA;
  --bg-sunken: #EAEFF7;
  --bg-surface: #FFFFFF;
  --bg-surface-hover: #F9FAFC;
  --bg-surface-active: #F1F4F9;
  --bg-glass: rgba(255, 255, 255, 0.78);
  --bg-glass-heavy: rgba(255, 255, 255, 0.92);

  --text-primary: #0F172A;
  --text-secondary: #475569;
  --text-prose-color: #1E293B;
  --text-muted: #64748B;
  --text-subtle: #94A3B8;
  --text-inverse: #FFFFFF;
  --text-on-media: #F8FAFC;

  --accent-primary: #2563EB;
  --accent-secondary: #7C3AED;
  --accent-tint: rgba(37, 99, 235, 0.10);
  --accent-gradient: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);
  --accent-gradient-soft: linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(124, 58, 237, 0.12) 100%);

  --status-breaking: #E11D48;
  --status-breaking-bg: rgba(225, 29, 72, 0.10);
  --status-success: #059669;
  --status-success-bg: rgba(5, 150, 105, 0.10);
  --status-warning: #D97706;
  --status-warning-bg: rgba(217, 119, 6, 0.10);

  --border-subtle: rgba(15, 23, 42, 0.06);
  --border-default: rgba(15, 23, 42, 0.10);
  --border-glass: rgba(255, 255, 255, 0.65);
  --ring-focus: 0 0 0 3px rgba(37, 99, 235, 0.28);

  --scrim-media: linear-gradient(180deg, rgba(11, 13, 18, 0) 30%, rgba(11, 13, 18, 0.55) 68%, rgba(11, 13, 18, 0.88) 100%);

  --shadow-card: 0 1px 2px rgba(15, 23, 42, 0.04), 0 10px 28px -8px rgba(15, 23, 42, 0.07);
  --shadow-card-hover: 0 4px 8px rgba(15, 23, 42, 0.05), 0 18px 40px -10px rgba(15, 23, 42, 0.12);
  --shadow-float: 0 8px 32px -4px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.05);
  --shadow-inset: inset 0 1px 2px rgba(15, 23, 42, 0.05);
  --highlight-inner: inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

[data-theme="dark"] {
  --bg-canvas: #0B0D12;
  --bg-sunken: #080A0E;
  --bg-surface: #13161F;
  --bg-surface-hover: #1A1E2A;
  --bg-surface-active: #222736;
  --bg-glass: rgba(19, 22, 31, 0.76);
  --bg-glass-heavy: rgba(19, 22, 31, 0.90);

  --text-primary: #F8FAFC;
  --text-secondary: #94A3B8;
  --text-prose-color: #CBD5E1;
  --text-muted: #8896AB;
  --text-subtle: #475569;
  --text-inverse: #0B0D12;
  --text-on-media: #F8FAFC;

  --accent-primary: #3B82F6;
  --accent-secondary: #8B5CF6;
  --accent-tint: rgba(59, 130, 246, 0.15);
  --accent-gradient: linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%);
  --accent-gradient-soft: linear-gradient(135deg, rgba(59, 130, 246, 0.18) 0%, rgba(139, 92, 246, 0.18) 100%);

  --status-breaking: #F43F5E;
  --status-breaking-bg: rgba(244, 63, 94, 0.15);
  --status-success: #10B981;
  --status-success-bg: rgba(16, 185, 129, 0.14);
  --status-warning: #F59E0B;
  --status-warning-bg: rgba(245, 158, 11, 0.14);

  --border-subtle: rgba(255, 255, 255, 0.07);
  --border-default: rgba(255, 255, 255, 0.12);
  --border-glass: rgba(255, 255, 255, 0.10);
  --ring-focus: 0 0 0 3px rgba(96, 165, 250, 0.35);

  --shadow-card: 0 2px 6px rgba(0, 0, 0, 0.35), 0 12px 32px -8px rgba(0, 0, 0, 0.50);
  --shadow-card-hover: 0 6px 14px rgba(0, 0, 0, 0.45), 0 22px 44px -10px rgba(0, 0, 0, 0.65);
  --shadow-float: 0 16px 40px -6px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(255, 255, 255, 0.08);
  --shadow-inset: inset 0 1px 3px rgba(0, 0, 0, 0.45);
  --highlight-inner: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

/* Base Interactive & Glass Utilities */
.glass-chrome {
  background: var(--bg-glass);
  backdrop-filter: var(--blur-glass);
  -webkit-backdrop-filter: var(--blur-glass);
  border: 1px solid var(--border-glass);
  box-shadow: var(--shadow-float), var(--highlight-inner);
}

@supports not (backdrop-filter: blur(1px)) {
  .glass-chrome {
    background: var(--bg-surface);
  }
}

.news-card-surface {
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-card), var(--highlight-inner);
  transition:
    transform var(--duration-normal) var(--ease-apple),
    box-shadow var(--duration-normal) var(--ease-apple),
    background-color var(--duration-fast) var(--ease-apple);
}

.news-card-surface:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-card-hover), var(--highlight-inner);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .news-card-surface:hover {
    transform: none;
  }
}
```
