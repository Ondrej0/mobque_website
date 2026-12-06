# Fire & Focus Visual Design System

## Scope and evidence

This specification covers **only the Fire & Focus designs on Page 2**. Page 1 and earlier concepts are excluded.

Page 2 contains six distinct designs, each present twice in overlapping frames. The corresponding copies have matching visual properties and are treated as one set of evidence.

This document describes visual styling only. It does not establish content, page structure, functionality, component architecture, responsive behaviour, or implementation choices.

### Evidence labels

- **Confirmed:** Read directly from Figma properties.
- **Measured:** Calculated from existing layer dimensions and positions. The measurement is exact, but is not necessarily an explicitly defined reusable token.
- **Inferred:** A styling principle or semantic role derived from repeated visual usage.
- **Undefined:** Not established by the Page 2 designs.

All dimensions are in Figma pixels. Minor floating-point storage artefacts are rounded to their meaningful decimal values, for example `26.100000381…` → `26.1`.

---

## 1. Colour system

### 1.1 Exact palette

All colours below are **confirmed**. Their descriptive names and semantic groupings are **inferred**, rather than existing named Figma tokens.

| Descriptive name | HEX | Observed usage |
|---|---|---|
| Charcoal | `#191B1B` | Dark backgrounds, primary text on light backgrounds, navigation text |
| Warm cream | `#F7F4EE` | Main light backgrounds, navigation and footer backgrounds, headings and foreground text on dark/red backgrounds |
| Fire red | `#C53527` | Primary buttons, accent backgrounds, rules, numbering, small labels, active navigation text and selected text links |
| Secondary text grey | `#565955` | Body text and supporting information on cream, some dividers on charcoal |
| Light text grey | `#CCCAC4` | Body text, small labels and supporting information on charcoal |
| Button cream | `#F7F2E8` | Light-filled buttons placed on red backgrounds |
| Deep red | `#A62B20` | Text and arrow inside cream-filled buttons |
| Light divider grey | `#C9C8C2` | Fine footer dividers on cream |
| Input border grey | `#B3B1A9` | Form control borders |
| White | `#FFFFFF` | Form control backgrounds and primary-button foregrounds; also present as root-frame fills |

The white root-frame fills are largely covered by other backgrounds. **Warm cream, not white, is the dominant visible light surface.**

### 1.2 Primary, secondary and accent roles

**Inferred from usage:**

- **Primary neutral:** Charcoal.
- **Secondary neutral:** Warm cream.
- **Primary chromatic accent/action colour:** Fire red.
- **Supporting neutrals:** Secondary text grey, light text grey and divider greys.
- **Specialised action pairing:** Button cream with deep-red foregrounds.

There is no separate secondary brand hue evidenced on Page 2. Deep red is used specifically for cream-button foregrounds; it is not established as a general alternative accent.

### 1.3 Observed colour schemes

These are **confirmed combinations**, not evidence of a user-selectable theme system.

| Scheme | Background | Main foreground | Supporting foreground | Action/accent treatment |
|---|---|---|---|---|
| Light | `#F7F4EE` | `#191B1B` | `#565955` | Red labels, rules, links and buttons |
| Dark | `#191B1B` | `#F7F4EE` | `#CCCAC4` | Red buttons/rules; cream text links |
| Accent | `#C53527` | `#F7F4EE` | Cream supporting text | `#F7F2E8` buttons with `#A62B20` text/arrows |
| Form control | `#FFFFFF` | `#191B1B` labels outside controls | `#565955` placeholder text | `#B3B1A9` border |

### 1.4 Colour behaviour

**Confirmed:**

- Inspected layer opacity is `100%`.
- Solid palette fills are opaque.
- No gradient fills are present.
- No translucent colour-overlay treatment is present in the inspected designs.

**Inferred principle:** Colour contrast comes from large, flat blocks of charcoal, cream and red rather than layered transparency or tonal effects.

---

## 2. Typography

### 2.1 Font families and weights

| Family | Confirmed weights | Visual role |
|---|---|---|
| **Barlow Condensed** | Bold `700` | Display headings, section headings, card titles and compact emphatic statements |
| **DM Sans** | Regular `400`, Medium `500`, Bold `700` | Body text, navigation, buttons, links, labels, captions and text-based symbols |

DM Sans properties also record variable-font settings of `opsz: 14`, with weight-axis values corresponding to the weights above.

The logo is a raster image. Its internal lettering is **not editable text**, so its typeface cannot be established from text properties.

### 2.2 Shared text properties

**Confirmed across inspected text:**

- Letter spacing: `0%`.
- Text case property: `ORIGINAL`.
- Text decoration: `NONE`.

Large headings and many small labels appear uppercase because uppercase characters are stored in their text content. **An automatic uppercase transformation is not defined.**

Some smaller Barlow Condensed titles use sentence case. Uppercase is therefore a strong visual convention, not a universal property of the heading font.

### 2.3 Typographic hierarchy

The role names below are **inferred**. Sizes and line heights are **confirmed**.

| Visual role | Family / weight | Observed size / line-height pairs |
|---|---|---|
| Largest display headings | Barlow Condensed `700` | `112 / 108.64`, `108 / 108`, `104 / 104`, `102 / 102`, `94 / 94`, `92 / 92` |
| Large section headings | Barlow Condensed `700` | `78 / 78`, `76 / 76`, `74 / 74`, `72 / 72`, `70 / 70`, `68 / 68`, `66 / 66`, `64 / 64`, `62 / 62`, `58 / 58` |
| Intermediate headings | Barlow Condensed `700` | `43 / 43`, `42 / 42` |
| Card and compact headings | Barlow Condensed `700` | `35 / 40.25`, `35 / 35`, `34 / 34`, `32 / 32` |
| Compact brand/support statements | Barlow Condensed `700` | `30 / 33`, `28 / 28`, `27 / 39.15` |

Most large condensed headings use a line-height equal to their font size. The largest display treatment is tighter at `0.97×` its size.

The design contains numerous closely spaced heading sizes. These are **observed values, not a confirmed mathematical type scale or a set of semantic heading-level assignments**.

### 2.4 DM Sans text styles

#### Regular — weight 400

| Size | Confirmed line heights | Observed role |
|---:|---|---|
| 13 | `18.85` | Fine print and small captions |
| 14 | `20.3`, `21` | Labels, metadata, small supporting text |
| 15 | `21.75`, `22.5` | Navigation, captions and secondary information |
| 16 | `23.2`, `24`, `32` | Supporting text, form text and spacious multi-line link/contact text |
| 17 | `24.65`, `25.5` | Compact body text |
| 18 | `26.1`, `27` | Main body text |
| 19 | `28.5` | Introductory/supporting paragraphs |
| 20 | `30` | Larger body text |
| 21 | `31.5` | Lead paragraphs and supporting statements |
| 21 | `21` | Button arrow glyphs, not body text |
| 22 | `33` | Larger supporting text and the select chevron glyph |
| 23 | `34.5` | Larger supporting text |
| 24 | `36` | Prominent contact-style text |

#### Medium — weight 500

| Size / line height | Observed role |
|---|---|
| `15 / 21` | Filled-button labels |
| `15 / 21.75` | A secondary text action |
| `24 / 28` | Prominent social-style text links |

#### Bold — weight 700

| Size / line height | Observed role |
|---|---|
| `13 / 18.85` | Small uppercase labels |
| `15 / 21.75` | Active navigation and compact group headings |
| `16 / 23.2` | Emphasised text links |
| `18 / 26.1` | Accent labels and compact editorial markers |

### 2.5 Typography principles

**Inferred from repeated usage:**

- Pair dense, emphatic condensed headings with comparatively quiet, readable sans-serif body text.
- Preserve the strong scale contrast between display type and small supporting labels.
- Keep large heading leading tight.
- Use small red or muted-grey labels to introduce visual groups.
- Do not add tracking merely because a label is uppercase; the observed tracking is zero.
- Text is predominantly left-aligned.

---

## 3. Spacing and whitespace

### 3.1 Status of the spacing system

There is **no explicit named spacing-token system bound to the inspected layers**.

Buttons have confirmed Auto Layout padding and gaps. Most other internal spacing is established through layer coordinates, so it is reported as **measured geometry**, not as named padding or margin tokens.

A strict base-unit spacing scale cannot be confirmed. The designs mix regular values with specific values such as `25`, `54`, `68` and `84`.

### 3.2 Horizontal bounds and widths

| Measurement | Value | Evidence |
|---|---:|---|
| Source-frame width | `1440` | Confirmed |
| Repeated left/right inset | `54` | Measured |
| Common inset content span | `1332` | Measured: `1440 − 54 − 54` |
| Repeated three-across item width | `428` | Confirmed geometry |
| Gap between those items | `24` | Measured |
| Repeated paired media/text column width | `632` | Confirmed geometry |
| Gap between those paired columns | `68` | Measured |
| Form area width | `828` | Measured |
| Narrow form-control width | `402` | Confirmed geometry |
| Gap between narrow form controls | `24` | Measured |

These widths describe the supplied artwork. **A reusable maximum-container-width rule is not explicitly defined.**

Body-text boxes vary substantially, including widths around `390–640`. The visual pattern is relatively contained text rather than paragraphs spanning the full available width.

### 3.3 Confirmed button spacing

| Property | Value |
|---|---:|
| Horizontal padding | `24` each side |
| Vertical padding | `16` each side |
| Label-to-arrow gap | `25` |
| Label/arrow line box height | `21` |
| Total button height | `53` |

### 3.4 Measured recurring gaps

| Relationship | Observed spacing |
|---|---|
| Small label to major heading | Approximately `15–36`, varying by treatment |
| Heading to following body text | Examples include `31`, `36`, `42`, `43`, `48`, `50`, `55` |
| Image to caption | Examples include `16`, `21–26` |
| Card image to title | `25` |
| Card title to body | `14` |
| Card top rule to number | `17` |
| Card number to image | `21` |
| Adjacent images in a full-width image strip | `6` |
| Caption inset within that image strip | `20` |
| Large media/text separation | Examples include `68`, `72`, `80`, `84`, `90` |
| Common inset media top/bottom clearance | `54` |
| Many visual-group top insets | Approximately `42–58` |

These are examples of existing spacing relationships, not a newly standardised spacing scale.

### 3.5 Form spacing

**Measured:**

- Label line box: `24` high.
- Label-to-control gap: `8`.
- Control-to-next-label gap: `36`.
- Repeated label-to-label vertical interval: `130`.
- Placeholder inset: `18` horizontally and `17` from the top.
- Helper text after the multiline control: `20` below the control.
- Helper-text line box to submit button: `22`.

### 3.6 Whitespace character

**Inferred:**

- Large areas of uninterrupted cream or charcoal balance the heavy typography and detailed photography.
- Elements align to strong shared edges.
- Separation usually comes from whitespace, background changes and horizontal rules, rather than enclosing every group in a box.
- Local spacing is deliberately varied; the evidence does not support describing every gap as a multiple of one unit.

---

## 4. UI styling

### 4.1 Primary filled buttons

**Confirmed:**

| Property | Value |
|---|---|
| Background | `#C53527` |
| Label | `#FFFFFF` |
| Arrow | `#FFFFFF` |
| Label typography | DM Sans Medium `500`, `15 / 21` |
| Arrow typography | DM Sans Regular `400`, `21 / 21` |
| Padding | `16` vertical, `24` horizontal |
| Label-to-arrow gap | `25` |
| Height | `53` |
| Common observed width | `206` |
| Shorter-label observed width | `181` |
| Visible border | None |
| Shadow | None |
| Corner radius | Usually `0`; one instance uses `2` |

The arrow is a text glyph, not an outlined icon.

Button widths differ with the observed label treatment. A universal fixed width is not established.

### 4.2 Light-filled secondary/inverse buttons

“Secondary/inverse” is an **inferred role**. The design confirms a light button treatment on red backgrounds.

| Property | Value |
|---|---|
| Background | `#F7F2E8` |
| Label and arrow | `#A62B20` |
| Typography and spacing | Same as primary filled buttons |
| Observed dimensions | `206 × 53` |
| Corner radius | `0` |
| Visible border | None |
| Shadow | None |

No outlined secondary-button treatment is evidenced.

### 4.3 Text links

**Confirmed visual treatments:**

- No underline.
- Rightward or northeast arrow glyphs accompany several prominent links.
- On charcoal: warm-cream foreground.
- On cream: red for prominent accent links; grey for quieter links.
- Common emphasised treatment: DM Sans Bold `700`, `16 / 23.2`.
- Additional observed treatments:
    - DM Sans Medium `500`, `15 / 21.75`.
    - DM Sans Regular `400`, `18 / 27`.
    - DM Sans Medium `500`, `24 / 28` for larger text links.
- Multi-line footer-style text uses DM Sans Regular `400`, `16 / 32`.

No separate hover or focus appearance is established.

### 4.4 Form controls and labels

| Property | Confirmed or measured value |
|---|---|
| Control background | `#FFFFFF` |
| Border | `1` thick, `#B3B1A9`, inside-aligned |
| Corner radius | `0` |
| Single-line height | `62` |
| Multiline height | `124` |
| Observed widths | `402` and `828` |
| Label typography | DM Sans Regular `400`, `16 / 24` |
| Label colour | `#191B1B` |
| Placeholder typography | DM Sans Regular `400`, `16 / 24` |
| Placeholder colour | `#565955` |
| Horizontal text inset | `18`, measured |
| Top text inset | `17`, measured |
| Select chevron | Text glyph, DM Sans Regular `400`, `22 / 33` |

The select is shown only in its closed appearance. No open-menu styling is defined.

No explicit input focus, filled, error, success, disabled or validation appearance is evidenced.

### 4.5 Cards and grouped items

**Confirmed visual characteristics:**

- Flat presentation on the surrounding surface.
- No enclosing rounded card shell.
- No shadows.
- No perimeter border around the complete group.
- Red top rules appear in repeated item treatments.
- Accent numbering uses red.
- Images use a restrained rounded treatment and soft shadow.
- Titles use Barlow Condensed Bold.
- Descriptions use DM Sans with muted text colours.

One repeated image-led treatment measures:

- Width: `428`.
- Top rule: `4` high.
- Image: `428 × 280`.
- Title: `35 / 40.25`.
- Description: `17 / 24.65`.

Another text-led treatment uses `3`-high rules and `34 / 34` titles.

These are observed styling examples, not a prescribed card architecture.

### 4.6 Section headings and small labels

**Confirmed:**

- Large Barlow Condensed Bold headings.
- Predominantly uppercase visual treatment.
- Small labels above headings use either:
    - DM Sans Bold `700`, `13 / 18.85`; or
    - DM Sans Regular `400`, `14 / 21`.
- Red is used for labels on cream.
- Light grey is frequently used for labels on charcoal.
- Cream labels occur on red backgrounds.
- Zero letter spacing.

Number prefixes and slash separators appear as typographic decoration. Their exact wording is outside this specification.

### 4.7 Navigation styling

**Confirmed:**

- Warm-cream background.
- Height: `120`.
- Logo artwork: `82 × 92`.
- Logo inset: `54` from the left and `14` vertically.
- Navigation text: DM Sans Regular `400`, `15 / 21.75`.
- Active item: DM Sans Bold `700`.
- Active colour: red in five distinct designs; charcoal in the remaining design.
- No active underline or enclosing active-item shape is shown.
- Primary action uses the standard red filled-button treatment.

**Measured:** Navigation text boxes are `112` wide with `6` between boxes. Their origins are `118` apart. This is not the same as a `6`-pixel gap between the visible words.

### 4.8 Icon styling

The inspected interface uses text-based symbols rather than a general icon family:

- Northeast arrow: `↗`.
- Right arrow: `→`.
- Downward chevron: `⌄`.

Symbols usually inherit the nearby text colour.

No general icon stroke weight, icon grid, custom vector icon family, or comprehensive size system is defined.

### 4.9 Explicit states

The only clearly depicted state distinction is **active navigation**.

No separate visual specimens establish:

- Hover.
- Pressed.
- Keyboard focus.
- Disabled.
- Loading.
- Form validation.
- Expanded select menus.

The red and cream button appearances are contextual colour treatments, not confirmed interaction states.

---

## 5. Visual properties

### 5.1 Corner radii

| Property | Evidence |
|---|---|
| General radius | `0` |
| Content images | `6` |
| Form controls | `0` |
| Most buttons | `0` |
| Exception | One submit-button instance uses `2` |

There is no evidence of pill controls or broadly rounded surfaces.

### 5.2 Borders and dividers

| Treatment | Thickness | Colour |
|---|---:|---|
| Form control border | `1` | `#B3B1A9` |
| Footer divider | `1` | `#C9C8C2` |
| Quiet divider on charcoal | `1` | `#565955` |
| Fine accent divider | `1` | `#C53527` |
| Larger accent rules | `2`, `3`, `4` | `#C53527` |

Most dividers are filled rectangles, not strokes.

Some layers retain a Figma stroke-weight property of `1` while having an empty stroke-paint array. **Those layers do not have a visible border.**

### 5.3 Effects and backgrounds

**Confirmed:**

- Content-image shadow: `0 8px 24px rgb(25 27 27 / 16%)`.
- No drop shadows on other interface elements.
- No inner shadows.
- No blur effects.
- No gradient fills.
- No non-normal decorative blend treatment.
- No visible grain, texture or pattern treatment.

Backgrounds are flat cream, charcoal or red. Photography supplies most of the visual texture.

### 5.4 Image cropping and treatment

**Confirmed:**

- Photography uses image fills with `FILL` scaling.
- Image opacity: `100%`.
- Rotation: `0`.
- Exposure, contrast, saturation, temperature, tint, highlights and shadows adjustments: all `0`.
- No custom image-transform offset is recorded.
- Content-image corners: `6` radius.
- Content-image shadow: `0 8px 24px rgb(25 27 27 / 16%)`.
- No colour tint or gradient overlay is evidenced.

The logo uses `FIT`, preserving the complete image rather than filling and cropping its bounds.

**Undefined:** Explicit focal-point guidance for replacement photography. The existing image-fill settings do not establish a reusable art-direction rule for every future image.

### 5.5 Observed image proportions

These are **confirmed frame dimensions**. Ratios are calculated and approximate. They are not a standardised set of aspect-ratio tokens.

| Width × height | Approximate ratio |
|---|---:|
| `802 × 726` | `1.105:1` |
| `428 × 280` | `1.529:1` |
| `556 × 494` | `1.126:1` |
| `354 × 322` | `1.099:1` |
| `640 × 586` | `1.092:1` |
| `710 × 554` | `1.282:1` |
| `632 × 452` | `1.398:1` |
| `1332 × 338` | `3.941:1` |
| `732 × 646` | `1.133:1` |
| `650 × 512` | `1.270:1` |
| `796 × 654` | `1.217:1` |
| `512 × 420` | `1.219:1` |
| `672 × 530` | `1.268:1` |
| `796 × 514` | `1.549:1` |
| `712 × 534` | `1.333:1` |

**Inferred:** The image language favours substantial, tightly cropped rectangular photography. There is no evidence that all imagery should be forced into one conventional ratio.

### 5.6 Decorative vocabulary

**Observed:**

- Red horizontal rules.
- Small numeric prefixes.
- Slash-separated labels.
- Directional arrow glyphs.
- Solid colour bands.
- Large blocks of condensed type.
- Existing logo artwork.

No additional illustration style, ornamental border system or decorative shape vocabulary is established.

---

## 6. Visual identity

### 6.1 Overall aesthetic

**Inferred from the Page 2 artwork:**

Fire & Focus is bold, direct and editorial. Heavy condensed typography supplies impact; warm cream and natural photography prevent the identity from becoming cold or overly industrial.

The interface is visually restrained despite its strong character: flat surfaces, square corners, simple rules, minimal iconography and little ornamental UI treatment.

### 6.2 Distinctive characteristics

1. **Charcoal, warm cream and fire red** form the recognisable colour relationship.
2. **Barlow Condensed Bold** creates a dense, emphatic headline voice.
3. **DM Sans** provides a quieter, more open supporting voice.
4. **Large, unfiltered photography** supplies warmth, detail and texture.
5. **Red rules and compact labels** create editorial emphasis without elaborate decoration.
6. **Flat interface surfaces with subtly softened photography** add depth without turning the wider interface into elevated cards.
7. **Generous whitespace** offsets the weight of the headings and imagery.

### 6.3 Principles to preserve in new work

These are **inferred continuity principles**, not additional design concepts:

- Keep charcoal and warm cream as the dominant neutral pair.
- Use red for deliberate emphasis and action, consistent with its existing applications.
- Preserve the distinction between the two cream colours and the two reds until their differences are resolved.
- Maintain the contrast between bold condensed headings and restrained sans-serif supporting text.
- Keep tracking at the observed zero value.
- Retain square-edged, flat interface surfaces; content photography uses the shared `6`-radius, soft-shadow treatment.
- Use whitespace and rules to separate groups rather than adding decorative card shells.
- Keep photography visually direct; the existing aesthetic does not rely on filters or overlays.
- Preserve the sparse, text-based directional-symbol language.
- Treat the existing logo as supplied artwork, not typography to reconstruct.

---

## 7. Inconsistencies and unresolved properties

| Finding | Status |
|---|---|
| Warm cream `#F7F4EE` and button cream `#F7F2E8` are different | Confirmed contextual distinction; intent to retain two cream tokens is not explicitly documented |
| Fire red `#C53527` and deep red `#A62B20` are different | Confirmed; deep red is confined to cream-button foregrounds |
| Most buttons have radius `0`, but one has radius `2` | Confirmed inconsistency; no evidence identifies a deliberate state or role distinction |
| Active navigation is red in five designs and charcoal in one | Confirmed inconsistency; bold weight is consistent |
| Body text alternates between `1.45×` and `1.5×` leading | Confirmed variation; no formal role rule explains every use |
| Small labels alternate between `13` bold and `14` regular | Confirmed variation |
| Heading sizes include many nearby values | Confirmed; no single modular scale or semantic heading mapping is defined |
| Image ratios vary considerably | Confirmed; no universal ratio system is defined |
| Spacing mixes regular and specific values | Confirmed; no strict base-unit scale is established |
| No style or variable bindings were found on the inspected design layers | Confirmed; semantic token names in this document are descriptive extractions |
| Logo lettering is embedded in a raster image | Its exact font properties cannot be determined |
| Hover, focus, disabled and validation styling | Undefined |
| General icon family and stroke system | Undefined |
| Replacement-image focal-point rules | Undefined |
| Semantic heading levels and universal container rules | Not established by the visual properties |

**Evidence boundary:** These unresolved points should remain unresolved in the specification rather than being silently normalised into new design decisions.

---

## 8. Composition guidance for implementation

The following guidance records additional visual observations for implementation. It does not add confirmed Figma measurements, establish page content, or prescribe a universal page structure.

### 8.1 Layout character

**Inferred from the supplied visual direction:**

- Prefer wide, editorial compositions with strong shared left and right edges.
- Let substantial photography occupy a meaningful proportion of a section rather than treating imagery as a small decorative thumbnail.
- Use paired media and text layouts, full-width image bands and three-across editorial groups where the content supports them.
- Keep the number of competing elements low. Density should come from scale contrast and alignment, not from extra decoration.
- Use deliberate whitespace to create pauses between visual groups; avoid applying the same large vertical padding to every section.

### 8.2 Type and image relationship

**Inferred:**

- Display headings should feel emphatic but remain proportionate to the image and surrounding content. Avoid making the largest heading dominate the entire viewport without a compositional reason.
- Supporting text should remain contained and readable beside imagery rather than stretching across the full content span.
- Photography should feel direct and unfiltered. Temporary imagery should use neutral, correctly proportioned placeholders and should not introduce decorative branded graphics.

### 8.3 Component composition

**Inferred implementation principle:**

- Shared containers, section wrappers, headings, buttons, cards and media/text compositions should carry the Fire & Focus proportions by default.
- A page should normally compose these components without extensive page-specific spacing overrides.
- Rules and labels are editorial alignment devices. Keep section labels descriptive without numerical prefixes or slash separators; numeric markers may still be used for content cards when they communicate an explicit sequence.

These observations are intentionally qualitative. Exact container widths, section heights, image crops and page ordering remain content and layout decisions for future approved pages.

## 9. Motion guidance

Motion is a restrained enhancement to the existing identity, not a new visual focal point.

- Use the shared `Reveal` component for one-shot viewport reveals rather than adding independent animation implementations.
- Keep reveals subtle: fade plus approximately `12–20px` upward movement, smooth ease-out timing, and approximately `400–600ms` duration.
- Use light `80–100ms` stagger delays only for related cards or image groups.
- Keep content visible when JavaScript is unavailable, and disable transitions for `prefers-reduced-motion`.
- Do not use parallax, scroll hijacking, bouncing, excessive scaling or repeated attention-grabbing motion.
