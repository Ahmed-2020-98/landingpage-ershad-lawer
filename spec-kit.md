# Spec Kit - Al-Shotiry Law Firm Website
## شركة الشطيري للمحاماة والاستشارات القانونية

> **Version:** 1.0 | **Date:** March 2026 | **Language:** Arabic (RTL) | **Theme:** Dark Mode Only

---

## AI REPRODUCTION PROMPT

Copy the prompt below into any AI coding assistant to reproduce this exact website:

```
Build a premium Arabic (RTL) law firm single-page website for "شركة الشطيري للمحاماة والاستشارات القانونية" (Al-Shotiry Law Firm). The design must be Awwwards-quality with a dark navy/gold luxury theme. Use only vanilla HTML, CSS, and JavaScript — no frameworks.

STRUCTURE: Create index.html, css/style.css, css/animations.css, css/responsive.css, and js/main.js.

EXTERNAL DEPENDENCIES:
- Google Fonts: Tajawal (300,400,500,700,800,900) for body text, Noto Kufi Arabic (400,500,600,700,800,900) for headings
- Font Awesome 6.5.1 via CDN for icons
- Unsplash for placeholder images

COLOR SYSTEM (CSS custom properties on :root):
--primary: #0a1628 (main background)
--primary-light: #0f2140
--primary-dark: #060e1a
--accent: #c9a84c (gold)
--accent-light: #e0c672
--accent-dark: #a68a32
--accent-glow: rgba(201,168,76,0.3)
--text: #ffffff
--text-secondary: #94a3b8
--text-muted: #64748b
--surface: #0d1b2a
--surface-light: #132238
--surface-lighter: #1a2d47
--border: rgba(201,168,76,0.15)
--border-light: rgba(255,255,255,0.06)

TYPOGRAPHY:
- --font-heading: 'Noto Kufi Arabic', sans-serif — used for all h1-h4, stat numbers, card titles, logo, section labels
- --font-main: 'Tajawal', sans-serif — used for body text, descriptions, labels, buttons, nav links
- Hero h1: clamp(2.5rem, 6vw, 4.5rem), weight 900, line-height 1.2
- Section h2: clamp(1.8rem, 4vw, 2.8rem), weight 800, line-height 1.3
- Body text: 1.05rem, weight 400, line-height 1.8, color var(--text-secondary)
- Small/labels: 0.85rem, weight 600

BORDER RADIUS: --radius-sm:8px, --radius-md:12px, --radius-lg:20px, --radius-xl:28px

SHADOWS:
--shadow-sm: 0 2px 8px rgba(0,0,0,0.2)
--shadow-md: 0 8px 32px rgba(0,0,0,0.3)
--shadow-lg: 0 16px 64px rgba(0,0,0,0.4)
--shadow-gold: 0 8px 32px rgba(201,168,76,0.15)

TRANSITIONS:
--transition: 0.4s cubic-bezier(0.25,0.46,0.45,0.94) — default for most elements
--transition-smooth: 0.6s cubic-bezier(0.22,1,0.36,1) — for cards and major reveals
--transition-bounce: 0.5s cubic-bezier(0.68,-0.55,0.265,1.55) — for playful effects

CONTAINER: max-width 1280px, padding 0 2rem, centered. Nav container is 1400px max.

SECTION PADDING: 8rem vertical on desktop, 5rem on mobile (<=768px).

PAGE SECTIONS (in order from top to bottom):

1. PRELOADER: Full-screen overlay on --primary background with z-index 99999. Contains a pulsing balance-scale icon (3rem, gold color, 1.5s pulse animation), a 200px progress bar (3px height, gold gradient fill animating 0→100% over 2s), and firm name text below. Fades out after 2s with opacity+visibility transition. Fallback auto-hide at 5s.

2. CUSTOM CURSOR (desktop only): Two elements — a 10px gold circle (mix-blend-mode: difference) that follows mouse at 0.15 lerp, and a 40px gold-bordered circle follower at 0.08 lerp. Follower expands to 60px on hovering interactive elements. Hidden on touch devices via (hover:none) media query.

3. NAVBAR: Fixed top, transparent initially. On scroll >50px: adds backdrop-filter blur(20px), rgba(10,22,40,0.95) background, gold border-bottom, padding shrinks from 1.5rem to 0.8rem. Hides on scroll down (translateY -100%), shows on scroll up. Contains:
   - Logo: 48px gold gradient square with balance-scale icon + "الشطيري" text (font-heading, 1.2rem, 800) + subtitle
   - 7 nav links: الرئيسية, من نحن, خدماتنا, فريقنا, القضايا, المدونة, تواصل معنا — with animated gold underline on hover/active, opacity dimming effect on sibling hover
   - Phone number link (LTR direction) and gold gradient CTA button "استشارة مجانية"
   - Hamburger toggle for mobile (3-span to X animation)
   - Mobile menu: fixed right panel, 80% width max 400px, slides from right, dark background with border and shadow

4. HERO: min-height 100vh, centered content, position relative with overflow hidden. Background layers:
   - Radial gradients (gold at 20% 50% with 0.08 opacity, gold at 80% 20% with 0.05 opacity) over linear gradient (primary-dark → primary → surface)
   - SVG wave overlay at bottom
   - 3 gradient orbs (400px, 300px, 200px) with blur(80px), floating animation (8s, staggered delays), responding to mouse movement on desktop
   - 30 JS-generated particles (15 on mobile) — gold circles 1-5px, random positions, 5-11s float animation with staggered delays
   - Content: badge pill ("أكثر من 15 عاماً من التميز القانوني"), 3-line title with gold gradient text on "الشطيري", description paragraph, two CTA buttons (primary + outline, both magnetic on desktop), 3 stat counters (4562 قضية ناجحة, 22 سنة خبرة, 16 محامي متخصص) separated by dividers
   - Scroll indicator at bottom: mouse shape with animated wheel + "اكتشف المزيد" text
   - Side social links on left: X, LinkedIn, Instagram circles with gold line below, hidden on tablet
   - All content uses staggered reveal-up animations with 0.1s incremental delays, triggered after preloader (2.2s)

5. MARQUEE TICKER: Gold gradient background, infinite horizontal scroll (30s linear). Contains 8 practice areas with icons, duplicated for seamless loop. Items use font-heading, 0.95rem, weight 600, primary color text.

6. ABOUT SECTION: Two-column grid (1fr 1fr, gap 5rem). 
   - Left: Main image (500px height, 20px radius, shadow-lg, scale 1.05 on hover with 0.8s transition) with gradient overlay, accent image offset bottom-left (200x150px, 12px radius, 4px primary border), circular experience badge top-left (120px, gold gradient, counter-animated number "22", pulsing 3s), decorative border square bottom-right
   - Right: Section label (gold line + "من نحن" text), h2 title with gold accent word, two paragraphs, 3 feature cards (icon + title + description, surface background, border, slide-left hover effect), primary CTA button

7. STATS BAR: Surface background with gold gradient line at top. 4 stat cards in grid (4 cols): each has circular gold-tinted icon (60px), counter-animated number (2.8rem, 900 weight, gold), label text. Cards have surface-light bg, border, translateY(-5px) and gold shadow on hover. 3D tilt effect on desktop.
   - Stats: +4562 قضية ناجحة, +3200 عميل راضٍ, +16 محامي متخصص, +22 سنة خبرة
   - Counters animate with easeOutQuart over 2s, format to Arabic locale, append "+" on complete

8. SERVICES: 6 cards in 3-column grid. Each card: surface background, border-light, 20px radius, 2.5rem padding. Contains watermark number (01-06, 3rem, 0.07 opacity), icon container (70px, gold gradient background → full gold on hover with scale(1.1) rotate(-5deg) and shadow), title (font-heading, 1.25rem), description, arrow link. Cards have gradient overlay fade-in, translateY(-8px) on hover, 3D perspective tilt on desktop.
   - Services: القضايا التجارية (briefcase), العقود والاتفاقيات (file-contract), القضايا العقارية (building-columns), القضايا العمالية (users), القضايا الجنائية (shield-halved), التحكيم الدولي (landmark)

9. CTA SECTION: Centered content over gradient background with gold radial overlays and SVG cross-pattern at 0.03 opacity. Title with gold accent, description, two buttons (primary large + outline-light with phone icon).

10. TEAM: 4 cards in grid (4 cols). Each: 20px radius, surface bg, image container (320px height, scale 1.08 on hover), gradient overlay appearing on hover with staggered social icons (X, LinkedIn, Email — translateY(20px→0) with 0.05s incremental delays), info section centered (name, role, specialty pill with gold tint).
    - Members: أحمد الشطيري (المؤسس), محمد العمري (شريك), خالد السعيد (محامي أول), عبدالله الراشد (مستشار)

11. CASES GALLERY: Bento grid (3 cols, 280px auto rows, 1.5rem gap). First card spans 2 cols + 2 rows. Each card: full-bleed image with gradient overlay, content slides up on hover (translateY 20px→0), tag pill, title, description fades in (0.4s delay), link fades in (0.4s, 0.2s delay).
    - 5 cards: القضايا التجارية والشركات (large), صياغة العقود, التحكيم والتسوية, الاستشارات القانونية, القضايا العمالية

12. TESTIMONIALS: Centered slider (max 900px). 3 cards: quote icon (2.5rem, 0.3 opacity), 5 gold stars, text (1.15rem, line-height 1.9), author with bordered avatar and info. Controls: prev/next circle buttons + dot indicators (active dot stretches to 30px). Auto-advance every 5s (pauses on hover), touch swipe support (50px threshold). Track uses translateX with smooth cubic-bezier transition.
    - Authors: سعود المالكي (رجل أعمال), فهد العتيبي (مستثمر عقاري), ناصر القحطاني (مدير شركة)

13. BLOG: 3 cards in grid (3 cols). Each: surface-light bg, image section (220px, scale 1.08 on hover) with gold gradient date badge (day + month), content section with meta (category + reading time), title (turns gold on hover), excerpt, read-more link with arrow that shifts -5px.

14. CONTACT: Two-column grid (1fr 1fr, gap 4rem). Left: section header, description, 4 contact items (icon box 50px + text). Right: form card (surface bg, 28px radius, 2.5rem padding) with title, 2-col row (name + phone), email, service dropdown (8 options), textarea, full-width submit button. Inputs: surface-light bg, border-light, gold border + ring shadow on focus. Submit shows spinner → success state (green gradient) → resets after 3s.

15. MAP: Google Maps iframe (450px height, grayscale 0.7, brightness 0.7, contrast 1.1 filter).

16. FOOTER: primary-dark background. Top section (5rem/3rem padding): 4-col grid (2fr 1fr 1fr 1.5fr) — about column (logo, description, 4 social icons as square buttons with hover lift), quick links, services links, contact info with icons. Bottom bar: copyright text + privacy/terms links.

17. FLOATING ELEMENTS:
    - WhatsApp: fixed bottom-left 2rem, 60px green circle (#25d366), pulse animation with expanding shadow ring, scale 1.1 on hover
    - Back-to-top: fixed bottom-right 2rem, 50px circle, surface bg with gold border, appears after 500px scroll (opacity + translateY transition), gold bg on hover

ANIMATION SYSTEM (animations.css):
- Scroll reveals: .reveal-up (translateY 60px), .reveal-right (translateX -60px), .reveal-left (translateX 60px) — all transition with 0.8s smooth cubic-bezier, support --delay custom property for staggering. Triggered by IntersectionObserver (threshold 0.1, rootMargin -80px bottom)
- Stagger groups: .stagger-reveal children get 0.1s incremental delays (up to 6 children)
- Text shimmer: gradient background-clip text with 3s infinite animation
- Glow effect: pseudo-element with blurred gradient, appears on hover
- Particle float: 8s animation from bottom to top with scale 0→1
- Image reveal: gold overlay scales from 1→0 on X axis
- Prefers-reduced-motion: all animations disabled, transforms reset
- Focus ring: 2px gold outline with 3px offset
- Selection: gold at 0.3 opacity

JAVASCRIPT (main.js) — all vanilla, no dependencies:
- Init on DOMContentLoaded, calls 12 initialization functions
- Navbar: scroll-direction-aware hide/show with requestAnimationFrame throttling, active link tracking via section intersection
- Counters: IntersectionObserver (0.5 threshold), requestAnimationFrame animation over 2000ms with easeOutQuart easing, Arabic locale formatting
- Testimonials: custom slider with translateX, dot pagination, auto-advance (5s interval), touch swipe with 50px threshold, pause on hover
- Particles: 30 random-sized gold dots (15 on mobile) with random positions and durations
- Custom cursor: lerp-based position tracking (cursor 0.15, follower 0.08), scales up on interactive elements
- Magnetic buttons: 20% offset of mouse position relative to button center
- 3D tilt: perspective(1000px) with rotateX/Y calculated from mouse position on service and stat cards
- Smooth scroll: all anchor links offset by 80px for navbar
- Form: focus/blur state classes, submit with loading spinner → success state → reset cycle
- Parallax: orbs respond to scroll (variable speed per index) and mouse movement on desktop

RESPONSIVE BREAKPOINTS:
- >=1600px: container 1400px, hero title 5rem, section title 3.2rem
- <=1200px: team 2 cols, footer 3 cols
- <=1024px: mobile nav panel, grids to 2 cols, hide cursor and social sidebar, stats 2 cols
- <=768px: single column everything, buttons full width, section padding 5rem, hide scroll indicator, smaller font sizes
- <=480px: hide logo subtitle, tighter padding, smaller badges, wrap hero stats
- Touch devices (hover:none + pointer:coarse): always-visible overlays and social links
- Print: hide nav/floats/cursor/preloader, white bg

SEO: Include meta description, keywords, og:title, og:description, og:type, theme-color meta tag, and SVG favicon (gold square with balance scale emoji).
```

---

## 1. PROJECT OVERVIEW

| Property | Value |
|----------|-------|
| Type | Single-page Arabic law firm website |
| Direction | RTL (right-to-left) |
| Theme | Dark mode only |
| Stack | Vanilla HTML5 + CSS3 + ES6 JavaScript |
| Frameworks | None |
| Container | 1280px max (1400px for nav) |
| Total Files | 5 (1 HTML + 3 CSS + 1 JS) |

---

## 2. FILE STRUCTURE

```
lawer1/
├── index.html              ← Main page (892 lines)
├── spec-kit.html           ← Visual design system reference
├── spec-kit.md             ← This file
├── css/
│   ├── style.css           ← Core design system (2,092 lines)
│   ├── animations.css      ← Animation library (368 lines)
│   └── responsive.css      ← Responsive breakpoints (403 lines)
└── js/
    └── main.js             ← Interactions & logic (551 lines)
```

---

## 3. EXTERNAL DEPENDENCIES

| Dependency | Version | Source | Purpose |
|-----------|---------|--------|---------|
| Tajawal | wght@300;400;500;700;800;900 | Google Fonts | Body text font |
| Noto Kufi Arabic | wght@400;500;600;700;800;900 | Google Fonts | Heading font |
| Font Awesome | 6.5.1 | cdnjs CDN | Icon library |
| Unsplash | — | Direct URLs | Placeholder images |

---

## 4. COLOR SYSTEM

### 4.1 Primary Palette (Navy Blues)

| Token | Hex | Usage |
|-------|-----|-------|
| `--primary` | `#0a1628` | Main page background |
| `--primary-light` | `#0f2140` | Lighter sections |
| `--primary-dark` | `#060e1a` | Footer, darkest areas |

### 4.2 Accent Palette (Gold)

| Token | Hex | Usage |
|-------|-----|-------|
| `--accent` | `#c9a84c` | Primary gold |
| `--accent-light` | `#e0c672` | Highlights, shimmer |
| `--accent-dark` | `#a68a32` | Gradient endpoints, shadows |
| `--accent-glow` | `rgba(201,168,76,0.3)` | Glow effects |

### 4.3 Text Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--text` | `#ffffff` | Headings, primary text |
| `--text-secondary` | `#94a3b8` | Body text, descriptions |
| `--text-muted` | `#64748b` | Captions, meta text |

### 4.4 Surface Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--surface` | `#0d1b2a` | Card backgrounds |
| `--surface-light` | `#132238` | Elevated cards, inputs |
| `--surface-lighter` | `#1a2d47` | Highest elevation |

### 4.5 Border Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--border` | `rgba(201,168,76,0.15)` | Gold-tinted borders |
| `--border-light` | `rgba(255,255,255,0.06)` | Subtle dividers |

---

## 5. TYPOGRAPHY

### 5.1 Font Families

| Token | Value | Usage |
|-------|-------|-------|
| `--font-heading` | `'Noto Kufi Arabic', 'Tajawal', sans-serif` | h1-h4, stat numbers, card titles, logo, labels |
| `--font-main` | `'Tajawal', sans-serif` | Body text, descriptions, buttons, nav links |

### 5.2 Type Scale

| Element | Size | Weight | Line-Height | Color |
|---------|------|--------|-------------|-------|
| Hero h1 | `clamp(2.5rem, 6vw, 4.5rem)` | 900 | 1.2 | `--text` |
| Section h2 | `clamp(1.8rem, 4vw, 2.8rem)` | 800 | 1.3 | `--text` |
| Card title h3 | `1.25rem` | 700 | — | `--text` |
| Feature h4 | `1rem` | 700 | — | `--text` |
| Body text | `1.05rem` | 400 | 1.8 | `--text-secondary` |
| Card desc | `0.9rem` | 400 | 1.7 | `--text-secondary` |
| Label/meta | `0.85rem` | 600 | — | `--accent` |
| Small text | `0.75rem` | 500 | — | `--text-muted` |
| Stat number | `2.8rem` | 900 | 1 | `--accent` |
| Hero stat | `2.2rem` | 900 | 1 | `--accent` |

---

## 6. SPACING SYSTEM

| Token | Value | Usage |
|-------|-------|-------|
| Section padding (desktop) | `8rem (128px)` | Top/bottom of major sections |
| Section padding (mobile) | `5rem (80px)` | Below 768px breakpoint |
| Section header bottom | `4rem (64px)` | Below centered section headers |
| Grid gap | `2rem (32px)` | Standard grid spacing |
| Large grid gap | `5rem (80px)` | About section columns |
| Card padding | `2.5rem (40px)` | Service cards, form wrapper |
| Container side padding | `2rem (32px)` | Desktop |
| Container mobile padding | `1.5rem / 1rem` | 768px / 480px |

---

## 7. BORDER RADIUS

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | `8px` | Buttons, inputs, nav links, logo icon |
| `--radius-md` | `12px` | Accent image, service icon container |
| `--radius-lg` | `20px` | Cards, images, sections |
| `--radius-xl` | `28px` | Testimonial cards, form wrapper |
| Full circle | `50%` | Avatars, stat icons, badges, social links |
| Pill | `100px` | Tags, badges, specialty pills |

---

## 8. SHADOWS

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 2px 8px rgba(0,0,0,0.2)` | Subtle depth |
| `--shadow-md` | `0 8px 32px rgba(0,0,0,0.3)` | Cards, accent image |
| `--shadow-lg` | `0 16px 64px rgba(0,0,0,0.4)` | About image, team hover |
| `--shadow-gold` | `0 8px 32px rgba(201,168,76,0.15)` | CTA buttons, badge, stat hover |

---

## 9. TRANSITIONS

| Token | Value | Usage |
|-------|-------|-------|
| `--transition` | `0.4s cubic-bezier(0.25,0.46,0.45,0.94)` | Default for links, buttons, cards |
| `--transition-smooth` | `0.6s cubic-bezier(0.22,1,0.36,1)` | Service cards, blog cards, team cards |
| `--transition-bounce` | `0.5s cubic-bezier(0.68,-0.55,0.265,1.55)` | Playful interactions |

---

## 10. BUTTON VARIANTS

| Variant | Background | Text Color | Border | Hover Effect |
|---------|-----------|------------|--------|-------------|
| `.btn-primary` | `linear-gradient(135deg, --accent, --accent-dark)` | `--primary` | none | translateY(-3px), increased gold shadow |
| `.btn-outline` | transparent | `--text` | `--border` | gold bg 0.1 opacity, gold border, gold text |
| `.btn-outline-light` | transparent | `--text` | `rgba(255,255,255,0.2)` | white bg 0.1 opacity |
| `.btn-large` | — | — | — | padding 1.2rem 2.5rem, font 1.05rem |
| `.btn-full` | — | — | — | width 100% |
| `.btn-magnetic` | — | — | — | Follows mouse at 20% offset (desktop) |
| `.nav-cta` | gold gradient | `--primary` | none | translateY(-2px), larger shadow |

All buttons: `1rem 2rem` padding, `600` weight, `8px` radius, shine sweep on hover (pseudo-element).

---

## 11. PAGE SECTIONS (15 total)

| # | Section | ID/Selector | Background | Grid |
|---|---------|------------|------------|------|
| 01 | Preloader | `#preloader` | `--primary` | centered flex |
| 02 | Navigation | `#navbar` | transparent → blur | flex space-between |
| 03 | Hero | `#hero` | gradient + orbs | centered 900px max |
| 04 | Marquee | `.marquee-section` | gold gradient | horizontal scroll |
| 05 | About | `#about` | `--primary` | 2-col grid |
| 06 | Stats Bar | `#statsBar` | `--surface` | 4-col grid |
| 07 | Services | `#services` | `--primary` | 3-col grid (6 cards) |
| 08 | CTA | `.cta-section` | gradient + pattern | centered flex |
| 09 | Team | `#team` | `--primary` | 4-col grid |
| 10 | Cases | `#cases` | `--surface` | 3-col bento grid |
| 11 | Testimonials | `#testimonials` | `--primary` | single-card slider |
| 12 | Blog | `#blog` | `--surface` | 3-col grid |
| 13 | Contact | `#contact` | `--primary` | 2-col grid |
| 14 | Map | `.map-section` | — | full-width iframe |
| 15 | Footer | `footer` | `--primary-dark` | 4-col grid |

---

## 12. ANIMATION SYSTEM

### 12.1 Scroll Reveals (CSS + IntersectionObserver)

| Class | Transform | Trigger |
|-------|-----------|---------|
| `.reveal-up` | `translateY(60px) → 0` | 10% visible, -80px bottom margin |
| `.reveal-right` | `translateX(-60px) → 0` | Same |
| `.reveal-left` | `translateX(60px) → 0` | Same |
| `.stagger-reveal` | Children stagger 0.1s each | Same |

Duration: `0.8s` with `cubic-bezier(0.22, 1, 0.36, 1)`. Delay via `--delay` custom property.

### 12.2 Keyframe Animations

| Animation | Duration | Usage |
|-----------|----------|-------|
| `orbFloat` | 8s infinite | Hero gradient orbs (translate + scale) |
| `particleFloat` | 5-11s infinite | Hero particles (bottom→top + scale) |
| `marquee` | 30s linear infinite | Service ticker horizontal scroll |
| `scrollWheel` | 2s infinite | Scroll indicator dot |
| `scrollBounce` | 2s infinite | Scroll indicator container |
| `badgePulse` | 3s infinite | Experience badge scale |
| `preloaderPulse` | 1.5s infinite | Preloader icon |
| `preloaderFill` | 2s forwards | Progress bar 0→100% |
| `whatsappPulse` | 2s infinite | WhatsApp button shadow ring |

### 12.3 JavaScript Animations

| Feature | Mechanism | Params |
|---------|-----------|--------|
| Counter animation | `requestAnimationFrame` | 2000ms, easeOutQuart, Arabic locale |
| Custom cursor | lerp tracking | Cursor 0.15 speed, Follower 0.08 speed |
| Magnetic buttons | Mouse offset | 20% of distance from center |
| 3D card tilt | `perspective(1000px)` | rotateX/Y from mouse, 20px divisor |
| Parallax orbs | scroll + mousemove | Variable speed per orb index |
| Testimonials slider | `translateX` | Auto 5s, touch 50px threshold |
| Nav link dimming | Opacity | Siblings → 0.5, hovered → 1 |

---

## 13. RESPONSIVE BREAKPOINTS

| Breakpoint | Target | Key Changes |
|-----------|--------|------------|
| `min-width: 1600px` | Ultra wide | Container 1400px, hero 5rem, titles 3.2rem |
| Default `>1200px` | Desktop | Full layout, all effects active |
| `max-width: 1200px` | Tablet landscape | Team 2 cols, footer 3 cols |
| `max-width: 1024px` | Tablet portrait | Mobile nav, 2-col grids, hide cursor + social bar |
| `max-width: 768px` | Mobile landscape | Single column, full-width buttons, 5rem section padding |
| `max-width: 480px` | Mobile small | Hide logo subtitle, tighter padding, wrap stats |
| `hover:none + pointer:coarse` | Touch devices | Always-visible overlays, hide custom cursor |
| `prefers-reduced-motion` | Accessibility | All animations disabled, transforms reset |
| `print` | Print | Hide nav/floats/cursor, white bg, black text |

---

## 14. ICONS USED (Font Awesome 6.5.1)

### Solid (fas)
`balance-scale` `gavel` `briefcase` `file-contract` `building-columns` `users` `shield-halved` `landmark` `scale-balanced` `handshake` `trophy` `user-tie` `calendar-check` `award` `check-circle` `phone-alt` `envelope` `map-marker-alt` `clock` `paper-plane` `arrow-left` `arrow-right` `chevron-up` `chevron-down` `star` `quote-right` `folder` `spinner`

### Brands (fab)
`x-twitter` `linkedin-in` `instagram` `whatsapp`

---

## 15. CONTENT DATA

### 15.1 Statistics

| Stat | Value | Icon |
|------|-------|------|
| قضية ناجحة | 4,562 | trophy |
| عميل راضٍ | 3,200 | users |
| محامي متخصص | 16 | user-tie |
| سنة خبرة | 22 | calendar-check |

### 15.2 Services (6)

| # | Title | Icon | Key |
|---|-------|------|-----|
| 01 | القضايا التجارية | briefcase | commercial |
| 02 | العقود والاتفاقيات | file-contract | contracts |
| 03 | القضايا العقارية | building-columns | realestate |
| 04 | القضايا العمالية | users | labor |
| 05 | القضايا الجنائية | shield-halved | criminal |
| 06 | التحكيم الدولي | landmark | arbitration |

### 15.3 Team Members (4)

| Name | Role | Specialty |
|------|------|-----------|
| أحمد الشطيري | المؤسس والشريك الإداري | قضايا تجارية ودولية |
| محمد العمري | شريك ومستشار قانوني | قضايا عقارية |
| خالد السعيد | محامي أول | قضايا جنائية |
| عبدالله الراشد | مستشار قانوني | تحكيم دولي |

### 15.4 Testimonials (3)

| Name | Role | Text |
|------|------|------|
| سعود المالكي | رجل أعمال | تجربة رائعة مع شركة الشطيري... |
| فهد العتيبي | مستثمر عقاري | أفضل مكتب محاماة تعاملت معه... |
| ناصر القحطاني | مدير شركة | خدمة استثنائية ونتائج تتحدث عن نفسها... |

### 15.5 Contact Info

| Field | Value |
|-------|-------|
| Address | الرياض، حي العليا، طريق الملك فهد |
| Phone | +966 50 000 0000 |
| Email | info@alshotiry-law.com |
| Hours | الأحد - الخميس: 8:00 ص - 5:00 م |
| WhatsApp | wa.me/966500000000 |

### 15.6 Contact Form Fields

| Field | Type | Required | Placeholder |
|-------|------|----------|-------------|
| الاسم الكامل | text | Yes | أدخل اسمك الكامل |
| رقم الهاتف | tel | Yes | +966 5X XXX XXXX |
| البريد الإلكتروني | email | No | example@email.com |
| نوع الخدمة | select (8 options) | Yes | اختر نوع الخدمة |
| تفاصيل القضية | textarea | Yes | اكتب تفاصيل قضيتك... |

---

## 16. SEO & META

```html
<meta name="description" content="شركة الشطيري للمحاماة والاستشارات القانونية - أكثر من 22 عاماً من التميز في تقديم الخدمات القانونية في المملكة العربية السعودية">
<meta name="keywords" content="محاماة, استشارات قانونية, محامي, الرياض, السعودية, قضايا تجارية, عقود">
<meta property="og:title" content="شركة الشطيري للمحاماة والاستشارات القانونية">
<meta property="og:description" content="أكثر من 22 عاماً من التميز في تقديم الخدمات القانونية">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0a1628">
```

Favicon: Inline SVG data URI — gold rounded square with balance scale emoji.

---

## 17. ACCESSIBILITY

- All interactive elements have `aria-label` attributes (Arabic)
- Focus-visible ring: 2px solid gold with 3px offset
- `prefers-reduced-motion`: all animations and transitions disabled
- Touch device detection: `(hover: none) and (pointer: coarse)` — shows overlays permanently
- Semantic HTML: `<nav>`, `<section>`, `<footer>`, `<form>` with proper `<label>` elements
- Skip custom cursor on touch devices
- Print stylesheet hides non-essential UI

---
