# Darsna front end: design spec

> **Status:** proposed on 13 December 2026, waiting for Safa's review. The home page is built in `app/` (English and Arabic).
> "Darsna / درسنا" is the working name. Everything below is built so the name can change without redoing the design.
> This spec describes **what** the site looks like and **how** to build it with the stack in the [README](../../README.md).

**Look at these first**
- Live demo: [`demo/index.html`](demo/index.html). Open it in a browser; add `?ar` to the address for Arabic (right to left). It is one self-contained file with sample content.
- Screenshots: [`screens/home-en.png`](screens/home-en.png), [`screens/home-ar.png`](screens/home-ar.png), [`screens/logo-system.png`](screens/logo-system.png)
- Brand files: [`brand/logo/`](brand/logo/) (SVG and PNG) and [`brand/patterns/`](brand/patterns/) (tileable SVG cloth patterns)

---

## 1. What the founders decided

**Keep**
- A **white site**. The cloth (tatreez and wax print) decorates the site; it never becomes the background behind text.
- **Bands instead of lines.** Wherever a plain divider would go, use a row of cross-stitch (a *tatreez band*), for example under the header and above the footer.
- The **small tatreez diamonds** on the "How it works" cards, and the colour mix of red, gold, green and blue.
- **Class cards with a cloth header** (wax print or tatreez). Cloth swatches like these should appear in other places too.
- The **quote banner on black tatreez**.
- The **footer**: ink background with a gold and red tatreez band.
- The **circle mark** (the seal): wax-print hem plus tatreez star, with the name set **beside it, never inside it**. The seal survives a name change.

**Drop**
- The giant wax-print arch behind the hero, and the seal in the hero (it repeated the header). The hero is now a classroom photo (see §6.3).
- The medallion with the words inside the circle, on the website. It stays in the brand files for print only.

---

## 2. Brand

### 2.1 The seal (primary mark)
A circle made of two traditions:
- **Hem:** an ink band with sawtooth teeth in the four wax-print colours (blue, gold, red, green), 16 teeth.
- **Star:** the eight-pointed tatreez star from a Palestinian thobe, 11 × 11 stitches, red with a gold centre.

It contains no letters, so it works in any language and with any name.

| Version | Use at | File |
|---|---|---|
| Seal | 24 px and up: header, avatar, app icon, hero | `brand/logo/darsna-compact.svg` |
| Pixel star | 16 and 32 px browser tab icons; one stitch = one pixel | `brand/logo/favicon.svg` (32), `favicon-16.svg`, `favicon-16.png`, `favicon-32.png` |
| App icons | Home screen, PWA | `apple-touch-icon.png` (180), `icon-512.png` |
| Medallion with words | Print only (posters, certificates), never on the site | `darsna-mark*.svg` |

Rules
- **Never mirror** the seal for right-to-left. Only its position changes.
- **Clear space** is at least the hem width on every side.
- On dark or busy backgrounds, put the seal on a **white disc** (see the footer and the quote banner).
- Keep the colours fixed. The four wax colours appear only in the hem.

### 2.2 The wordmark
**DARSNA | درسنا**, both drawn from Reem Kufi Bold outlines on one baseline with a hairline divider. "Our" is red in both scripts: **نا** and **NA**. The dot of the ن is a small gold star.
- File: `darsna-wordmark-en.svg`, used for every language.
- Header lockups: `darsna-header-en.svg` (seal on the left) and `darsna-header-ar.svg` (seal on the right).
- **Order:** inside the lockup, DARSNA always sits on the left and درسنا on the right. A left-to-right reader meets DARSNA first and a right-to-left reader meets درسنا first, so each page reads its own script first.
- If the name changes, only the wordmark files change; the seal and the layout stay.

---

## 3. Design tokens

### 3.1 Colour
| Token | Hex | Role |
|---|---|---|
| `ink` | `#141414` | Text, primary buttons, paid seats, footer |
| `paper` | `#FFFFFF` | Page background |
| `soft` | `#F7F4EE` | Alternate section background, list rows |
| `line` | `#EBE6DC` | Borders, hairlines |
| `muted` | `#5F5A52` | Secondary text |
| `red` | `#B0152F` | Thread red: eyebrows, emphasis, "our", step numbers, tatreez |
| `gold` | `#E3A812` | Free seats, impact. **Never as text on white** (fails contrast) |
| `gold-ink` | `#7A5600` | Text on gold tints |
| `gold-tint` | `#FDF5DD` / `#FFFAF0` | Impact receipt, floating impact card |
| `green` | `#1D6B3A` | Dates and status labels, verified tick |
| `blue` | `#1F4FBF` | Wax print only |
| `indigo` | `#1B2A6B` | Wax print only |
| `orange` | `#E0661F` | Wax print only |
| `turquoise` | `#2BB3A6` | Wax print only |
| `linen` | `#EFE4CC` | Tatreez linen ground |

Rule: interface colour is ink, red, green and gold. Blue, indigo, orange and turquoise live **inside cloth patterns only**.

### 3.2 Type
| Role | English | Arabic |
|---|---|---|
| Display (h1, h2, numbers, quotes) | **Bricolage Grotesque** 700, tight tracking; emphasis in red, not italic | **Reem Kufi** 700 (the wordmark's family) |
| Body, UI | **Instrument Sans** 400/500/600 | **Noto Naskh Arabic** 400–700 |
| Numerals | Western digits | Arabic-Indic digits (٠١٢٣…) in running text and statistics |

All are open-licence (OFL) Google Fonts; load them with `next/font/google`. Arabic display text needs more line height: 1.25–1.35 against 1.0 for English.

Scale (desktop, then mobile):
| Style | EN | AR |
|---|---|---|
| h1 hero | 84 / 48 px, line-height 0.98 | 68 / 40 px, 1.25 |
| h2 section | 58 / 36 px, 1.02 | 48 / 30 px, 1.3 |
| Stat number | 64 / 44 px | 56 / 40 px (Naskh bold) |
| Quote | 46 / 28 px | 38 / 24 px |
| Lede | 20 / 18 px, 1.55 | same |
| Body | 16–17.5 px, 1.55 | 17–18 px |
| Eyebrow | 13 px, uppercase, 0.16em tracking, red, 600 | 15 px, no tracking, red |

### 3.3 Shape, space, depth
- **Radii:** buttons and chips are pills (999 px). Cards 22 px, large panels 28–30 px, small tiles 12–16 px, seat squares 4–5 px.
- **Container:** max 1240 px, 40 px side padding (20 px on mobile). Sections have 96 px vertical padding (64 px on mobile).
- **Shadows:** floating cards use `0 18px 44px rgba(30,20,5,.16)`; resting cards use only a border, or at most `0 8px 24px rgba(40,30,10,.06)`.
- **Breakpoints:** 640 / 768 / 1024 / 1280 (Tailwind defaults). The demo is desktop only; §8 lists the mobile behaviour.

---

## 4. The cloth system

Tileable SVG files in `brand/patterns/`:

| File | What it is | Where |
|---|---|---|
| `wax-zigzag.svg` | Royal blue, gold and black zigzags, turquoise dots | Class card headers (languages) |
| `wax-eye.svg` | Indigo with orange "eye" rings | Class card headers (technology and skills) |
| `wax-leaf.svg` | Green with saffron leaves | Class card headers, spare |
| `wax-fan.svg` | Saffron with black fans | Class card headers, spare |
| `tatreez-linen.svg` | The same rows as below, on linen | Cloth strip under science class photos |
| `tatreez-black.svg` | Bethlehem-style rows on black: eight-pointed stars (najmeh) and columns of small diamonds, hemmed by "old man's teeth" (snan al-ajouz); red, gold only at the hearts | Quote banner background at 38% opacity on ink |
| `band-red-green.svg` | One repeat of the cross-stitch band | Under the header |
| `band-gold-red.svg` | The same band in gold and red | Top of the footer |
| `diamond.svg` | Small stitched diamond | Step cards, impact receipt, floating impact card, bullets |
| `linen-weave.svg` | Subtle weave texture | Spare |

Rules
1. **Cloth never sits behind running text.** It is used in bands, card headers, banners (with a dark overlay) and the footer.
2. **Bands replace dividers:** an 18 px tall row of `.X. / XOX / .X.` motifs, 30 px apart, as a CSS `background-image` repeating on the x axis.
3. **Assign one cloth per subject family** (languages = zigzag, sciences = tatreez linen, skills = eye) so colour becomes a quiet navigation aid. Extend the list as subjects grow.
4. Tatreez stitches are drawn as real crosses on a grid. Never blur or round them.
5. Patterns are decoration: `aria-hidden="true"`, and no layout may depend on them.

Implementation: copy the files to `public/patterns/`, then use `bg-[url('/patterns/wax-zigzag.svg')]` with a `bg-[length:…]` utility (tile size: zigzag 56, eye 64, leaf 60, fan 48×40, tatreez 140 × 125 px; scale 0.9–1.3 to taste). The demo rotates the zigzag by −12° and the leaf by 20°. With CSS backgrounds that would need an inline SVG `<pattern>`, so keep them unrotated unless a component renders its own SVG.

---

## 5. Layout and voice

- The home page reads like a short story: **promise → proof → how it works (one classroom, two kinds of seat) → classes → a student's voice → teachers → footer**. Say each idea once: no eyebrow above every heading, no step list repeated in two places..
- Writing: plain and warm, short sentences, no hype. Every number on the page is a **real count** (lessons actually taught), never a pledge.
- Alternate white and `soft` sections. One dark moment (the quote banner) and the dark footer.
- Sample names, prices, dates and quotes in the demo are placeholders and must be marked as such until real.

---

## 6. Components

Names are suggestions for `components/` in the Next.js app. "Start" and "end" mean logical sides: left and right in English, swapped in Arabic.

### 6.1 `AnnouncementBar`
Full-width ink strip, 14 px text, centred, with the link in gold. It can be dismissed (remember the choice in local storage). Example: "Free seats are open now for students in Gaza and Sudan · **Request a seat**".

### 6.2 `SiteHeader`
- 84 px tall, white. Holds the **seal (46 px) + wordmark** lockup at the start. Nav links (Classes, How it works, Teach) are pushed to the end, followed by the tools: language switch (an outlined pill showing the *other* language in its own script), Sign in, and **Join** (an ink pill).
- **`TatreezBand`** directly underneath.
- Mobile: seal plus a short wordmark, a menu button, and Join. The nav opens as a full-height sheet (shadcn `Sheet`).

### 6.3 `Hero`
- Two columns, 1.05 : 0.95.
- **Start column:** eyebrow ("Live online classes"); h1 with one phrase in red ("Open a seat for someone else"); lede; two CTAs (ink "Find a class →" and outlined "How free seats work").
- **Photo:** a classroom photo fills the hero. It fades to white behind the words, and is grey and slightly soft except for one student, who keeps full colour and focus (a radial mask on a second copy of the photo). In Arabic the photo layer slides left by 27% so she stands where the English card stands: the layout is an exact mirror, the photo is not (never mirror a real photo). On phones it becomes a 320 px band above the text, zoomed on the student. On desktop a floating `CourseTicker` sits at the bottom end: one upcoming class at a time (subject photo, start date, title, `SeatMeter`), turning every 5 s. It stops while hovered or focused, has dots and a pause button, and does not turn at all with reduced motion (WCAG 2.2.2).
  The current photo is an unlicensed news photo used as a **placeholder**: replace it with a licensed photo, or better a photo from our own classes taken with written consent, before launch.
- The arrow on the button flips in RTL (→ becomes ←).

### 6.4 `SeatMeter`
A row of 10 small rounded squares. **Ink = paid, gold = free, empty with a border = open.** It is the visual signature of the product; use it everywhere seats are shown.
- Always pair it with a text equivalent for screen readers: "7 paid, 3 free, 0 open of 10".
- The legend uses the same three swatches.

### 6.5 `StatsStrip`
Four columns between hairlines: big display number plus a muted label. Numbers come from the database (lessons taught, free seats opened, verified teachers, countries) and use Arabic-Indic digits in Arabic.

### 6.6 How it works: `SeatRoom` + `StepCard`
- One section on `soft`: h2 "One classroom. Two kinds of seat.", one paragraph, then two columns.
- **Start:** `SeatRoom`, a 6 × 2 grid of rounded tiles (ink = paid, gold with ✦ = free, dashed = open), its caption counted from the tiles ("6 paid · 3 free · 3 open seats"), and the **`ImpactReceipt`** (dashed gold border, diamond, "Your seat opened 5 free lessons for a student in Gaza.").
- **End:** three `StepCard`s stacked: a red display numeral, a heading and one or two lines, a stitched diamond in the top end corner.

### 6.7 (merged into 6.6)

### 6.8 `ClassCard` and `FilterChips`
- **Header:** a 170 px photo that says the subject at a glance (the Colosseum for Italian, Westminster for English, Arabic handwriting, a chalkboard of equations; free licence, from Pexels) with a white level pill (A2, B1, Beginner) at the top start, then a 12 px strip of the subject family's cloth.
- **Body:** a green uppercase date and time line, the title (Instrument Sans 600, 20 px), and the teacher row (initial avatar with a green verified tick, plus the name). Then the `SeatMeter` and a footer row: price plus "or a free seat", and an outlined "Reserve" button.
- **Grid:** 3 columns, then 2, then 1.
- **FilterChips:** later, once there are more classes than fit on the home page.

### 6.9 `QuoteBanner`
- An ink section with `tatreez-black.svg` at 38% opacity behind it, and white text.
- Start: a round frame (250 px, cream ring) for the student's own photo, used only with written consent; a silhouette until then. End: a large display-font quote, then the attribution (name, age, city, class) in muted beige.
- Use only real quotes, with consent, and nickname or first name only (see Security in the README).

### 6.10 `TeachCTA`
A `soft` panel with 30 px radius: h2 "Teach with Darsna", one sentence, three short facts each marked with a red ✕ stitch (reviewed in about 7 days · the same pay for every student · paid monthly), and the ink "Apply to teach →" button at the end.

### 6.11 `SiteFooter`
- `band-gold-red` on top, then an ink background.
- Brand column: the seal on a white 64 px disc, the wordmark in cream with "NA" and درسنا in a brighter red `#D6304A` (the header red, lifted so it reads on ink), and the motto "Every paid seat opens another." in the display font.
- Two link columns (Learn, About), only to pages that exist; then a legal row: "© Darsna · an initiative of Gaza Students Beyond Borders" and a language list.

### 6.12 Shared pieces
- **Buttons** (shadcn `Button`, restyled): `ink` (filled) and `outline` (1.5 px ink border); pill shape, 14 × 26 px padding, 600 weight. Focus ring: 2 px red outline with a 2 px offset.
- **Eyebrow:** red, uppercase in English. Used once, in the hero.
- **Diamond bullet:** `diamond.svg` at 25–30 px.

---

## 7. Right to left and languages

- **next-intl** with locales `en`, `ar` and `it`. Set `<html lang dir>` per locale (`dir="rtl"` for `ar`).
- Use **logical properties** only: Tailwind `ms-* me-* ps-* pe-* start-* end-*`, `text-start`. Avoid `left` and `right`.
- **Mirror:** layout order, arrows, chevrons, the side of floating cards, the hero column order, and the `SeatMeter` fill direction (paid → free → open runs in reading direction). This follows automatically with logical properties, flex and grid.
- **Do not mirror:** the seal, the tatreez and wax-print patterns, the wordmark (its internal order is fixed), or numbers.
- **Fonts switch by locale:** CSS variables `--font-display` and `--font-body` are set on `<html>` by the locale.
- **Digits:** format numbers and dates with `Intl.NumberFormat` and `Intl.DateTimeFormat` using `ar` with `numberingSystem: 'arab'` for Arabic. Teach dates in the student's own time zone.
- **Italian** uses the English styles and the Latin wordmark order.
- **Copy:** the Arabic in the demo is a first draft and needs a native review (Palestinian and Sudanese readers).

---

## 8. Responsive behaviour (not in the demo yet)

| Area | ≥1024 | 768–1023 | <768 |
|---|---|---|---|
| Header | full nav | nav in a sheet | seal + short wordmark, menu, Join |
| Hero | 2 columns | 2 columns, smaller type | 1 column; end slot below the copy, seal 240 px, floating cards stacked |
| Stats | 4 columns | 2 × 2 | 2 × 2 |
| Steps, Classes | 3 columns | 2 | 1, horizontal scroll for classes |
| Seat feature | 2 columns | 1 | 1 |
| Quote banner | seal + quote | quote only, seal 120 px above | same |
| Footer | 4 columns | 2 | 1 |

---

## 9. Accessibility, performance, low bandwidth

- **Contrast:** body text on white is at least 4.5:1 (ink and muted pass). Gold is never used for text on white; use `gold-ink`. White text on the black tatreez banner keeps a solid ink overlay so it stays at least 4.5:1.
- **Motion:** none is needed. If any is added (say, a seat filling in), wrap it in `prefers-reduced-motion`.
- **Images:** the whole design is SVG and CSS, with no photos above the fold. The patterns weigh under 4 KB each. This matches the README goal of fast loading on weak connections.
- **Fonts:** subset them (Latin, Arabic) with `display: swap`. The demo uses `block` only so its screenshots are reliable.
- **Semantics:** one `h1` per page; landmarks (`header`, `nav`, `main`, `footer`); patterns marked `aria-hidden`; seat meters with text alternatives; the language switch has `lang` and `hreflang`.

---

## 10. Pages (from the README) and how they reuse the system

| Page | Built from |
|---|---|
| **Mission (home)** | everything above |
| **Classes**: calendar and board | `FilterChips`, `ClassCard` grid, calendar list rows with `SeatMeter`; empty state with the seal |
| **Class page** | cloth header strip (same pattern as its card), title, teacher, lecture list as `StepCard`-like rows, `SeatMeter`, sticky reserve box (price + "or a free seat"), **Join** button active from 10 minutes before |
| **Community** | profile cards (initial avatar + verified tick), discussion list on white, `TatreezBand` between groups |
| **Account**: profile, impact, earnings | an `ImpactReceipt` list, running totals in `StatsStrip` style, earnings table |
| **Apply to teach** | a multi-step form (shadcn `Form` + Zod), with step numbers in red display numerals |
| **Sign in / Join** | a centred card with the seal on top and a band under it |

---

## 11. How to build it with the README stack

```
app/[locale]/layout.tsx        html lang/dir, fonts, header + footer
app/[locale]/page.tsx          Mission (home)
components/brand/Seal.tsx      inline SVG from brand/logo/darsna-compact.svg (size prop)
components/brand/Wordmark.tsx  inline SVG; order fixed: DARSNA | درسنا
components/brand/Lockup.tsx    Seal + Wordmark, seal at the start
components/cloth/TatreezBand.tsx, ClothSwatch.tsx (pattern prop)
components/seats/SeatMeter.tsx, SeatRoom.tsx, ImpactReceipt.tsx
components/home/*              Hero, StatsStrip, StepCard, ClassCard, QuoteBanner, TeachCTA
messages/en.json ar.json it.json
public/patterns/*.svg, public/favicon.svg, public/icons/*
```

- **Tailwind:** put the colours from §3.1 in `theme.extend.colors`, map `fontFamily.display` and `fontFamily.body` to CSS variables, and add `borderRadius.card = 22px`.
- **shadcn/ui** supplies Button, Sheet, Form, Dialog and Tabs, restyled to the tokens. Keep Radix for accessibility.
- **Logo components:** paste the exported SVG paths into React components (they are pure paths, with no fonts or external references).
- **The generators** live in `../../../logo-concepts/` (outside this repo): `tools/glyphs.py` (HarfBuzz → glyph outlines), `cloth.js` (patterns), `darsna.js` (seal, wordmark, sizes). Use them only to regenerate brand files, for example after a name change. The app itself uses the exported SVGs.

### Build order for the first fork (README roadmap, phase 1: Foundations)
1. Scaffold Next.js + TypeScript + Tailwind + shadcn + next-intl with `en`, `ar` and `it`; check that `dir` switches.
2. Tokens, fonts and brand components (`Seal`, `Wordmark`, `Lockup`, favicons and icons).
3. `SiteHeader`, `TatreezBand`, `SiteFooter` and the language switch, so every page gets the frame.
4. Home page sections in story order, with sample content kept in `messages/*.json`. Leave the hero's end side as a slot.
5. Responsive pass (§8), then an RTL pass using the Arabic screenshot as reference.
6. Accessibility pass (§9): axe or Lighthouse, keyboard focus, screen-reader labels on seat meters.
7. Playwright screenshots of `/en` and `/ar` at 390, 768 and 1440 px, compared against the `screens/` references.

**Done when:** `/en` and `/ar` match the demo screenshots (minus the hero placeholder), work on a phone, and score 90+ for accessibility and performance in Lighthouse on a slow 4G profile.

---

## 12. Open items
- Final name. Only the wordmark files change.
- What replaces the hero's end slot (class photo or video, live counter, or map).
- Real copy, numbers and a consented student quote; a native Arabic review; Italian translation.
- Whether more subjects need their own cloth (map subject families to the spare patterns).
