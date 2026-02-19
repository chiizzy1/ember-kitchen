# Design System: Ember Kitchen

**Project ID:** ember-kitchen-demo

## 1. Visual Theme & Atmosphere

**"Classic Italian Trattoria":** Warm, inviting, and timeless. The atmosphere evokes a candlelit Tuscan dining room — rich textures, natural materials, and the feeling of stepping into a family's culinary heritage. The design balances Old World charm with modern elegance. Think Osteria Francescana meets a beloved neighborhood Italian spot — refined but never cold.

## 2. Color Palette & Roles

- **Warm Cream (#FAF7F2):** Primary background. The canvas. Evokes aged linen and plaster walls.
- **Rich Espresso (#2C1810):** Primary text color. Deep, warm brown instead of harsh black.
- **Terracotta (#C45D3E):** Primary accent. Used for CTAs, active states, and decorative lines. Evokes clay pots and sun-baked Italian earth.
- **Olive Green (#5C6B4F):** Secondary accent. Used for badges, tags, and subtle highlights. Represents fresh herbs and Tuscan hillsides.
- **Warm Gold (#B8963E):** Tertiary accent. Thin borders, dividers, and elegant detail lines.
- **Soft Linen (#EDE8E0):** Secondary background for cards, panels, and alternating sections.
- **Muted Stone (#8B7D6B):** Secondary text (descriptions, metadata, captions).

## 3. Typography Rules

- **Headings (Cormorant Garamond):**
  - _Usage:_ Grand headlines, section titles, the restaurant name.
  - _Style:_ Normal weight for elegance. Italic for storytelling subheads and quotes. Title Case preferred over ALL CAPS for warmth.
- **Body (Lato):**
  - _Usage:_ Paragraphs, UI elements, navigation links.
  - _Style:_ Light/Regular weight, 15-16px, generous line-height (1.7) for readability.
- **Feature Text (Cormorant Garamond Italic):**
  - _Usage:_ Pull quotes, the tagline, menu item descriptions.
  - _Style:_ Large italic serif for warmth and character.

## 4. Component Stylings

- **Buttons:**
  - _Primary:_ Terracotta (#C45D3E) solid fill, Cream text. Softly rounded (6px). Hover darkens slightly.
  - _Secondary:_ Espresso (#2C1810) outline (1.5px), transparent fill. Hover fills with Espresso + Cream text.
- **Cards/Containers:**
  - _Style:_ Soft Linen (#EDE8E0) background, no harsh shadows. Subtle warm border (1px #D4CBC0). Rounded corners (8px).
- **Navigation:**
  - _Style:_ Warm and grounded. Espresso text on Cream. Terracotta underline on hover (grows from center).
  - _"Reserve a Table"_ button: Terracotta filled, always visible.
- **Dividers/Ornaments:**
  - _Style:_ Thin Gold (#B8963E) horizontal rules with optional small decorative flourish (diamond or fleur-de-lis).

## 5. Layout Principles

- **Warmth over Minimalism:** Generous padding (py-20 to py-28) but never stark. Sections should feel like rooms in a villa.
- **Symmetry and Balance:** Centered headlines, balanced 2-column layouts for story sections. Classic grid proportions.
- **Texture:** Subtle linen/paper background texture. Warm photography with natural candlelight tones.
- **The Fold:** Hero should be welcoming and warm (100vh), not dark and dramatic. Inviting the guest in.
