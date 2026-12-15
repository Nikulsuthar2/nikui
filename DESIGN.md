# Design System: [YourName UI]

## Philosophy
[YourName UI] is [1 sentence: e.g., "calm, dense, and precise, built for long work sessions"].
Name 3–5 principles and make each one testable:
1. **Structure over decoration.** Hierarchy comes from spacing, type size, and weight, not from color or shadows.
2. **One accent.** Only one brand color is used for interactive emphasis. Everything else is neutral.
3. **Borders before shadows.** Elevation is shown with 1px borders. Shadows are allowed only on floating layers (menus, dialogs).
4. **Density by default.** Comfortable spacing on a 4px grid. Never pad things just to fill space.
5. **Motion explains state.** Animations last 120–200ms, use ease-out, and only confirm a change. No decorative motion.

## Tokens (the only source of values)
- Color: neutral scale of 11 steps (50–950), 1 accent scale, semantic roles (`surface`, `surface-raised`, `border`, `text-primary`, `text-muted`, `focus-ring`, `danger`, `success`). Components use roles, never raw hex.
- Type: one sans-serif family, one mono family. Scale: 12, 14, 16, 20, 24, 32. Weights: 400, 500, 600 only.
- Radius: one value for controls (6px) and one for containers (10px). No other radii.
- Spacing: 4px base. Allowed steps: 4, 8, 12, 16, 24, 32, 48.
- Elevation: 3 levels, defined as border + optional shadow token.

## Anti-patterns (never do these)
- Purple/blue gradients, gradient text, or gradient backgrounds on containers
- Glassmorphism or blur unless explicitly requested
- Emoji used as icons (use one consistent icon set, stroke width 1.5 or 2)
- Rounded-xl or pill shapes applied to everything by default
- Centered hero + three feature cards template layouts in library docs
- Lorem ipsum or fake round-number stats in examples; use realistic content
- Hardcoded hex, px, or ms values inside components
- Shadows on resting cards
- Equal padding on every container regardless of content

## Every component must define
- Default, hover, active, focus-visible, disabled, loading, and error states
- Keyboard behavior and ARIA roles
- Minimum touch target 36px (24px only for dense tables, noted explicitly)
- A usage example with realistic data, and a "when not to use this" note

## Error state
- Error is a prop (`error`), not a variant. It sets `aria-invalid="true"` and
  keeps the button's own label and fill unchanged.
- The error message renders as a separate `<ErrorText>` element below the
  button, in `danger` text at 12px, with a small warning icon.
- Red is never used for a button's border or fill in error. Red is reserved
  for `danger` buttons and error text.
- Retry is a separate action. The button doesn't rename itself to "Retry."

## Motion
- Press: translateY(2px) on :active, 70ms in, 180ms out with a slight spring.
- Reduced motion: no transform, no transition.

## Radius
- Two roles only: `radius-control` (buttons, inputs, chips) and
  `radius-container` (cards, dialogs, popovers).
- Shape presets set both tokens together: capsule, rounded (default), square,
  sharp. The root element's data-shape attribute selects the preset.
- Components never hardcode a radius value.
- Nested containers use a radius 4px smaller than their parent.

## Input
- Anatomy: label above, field, helper text or ErrorText below. Clear button
  inside the field's right edge, visible only when the field has a value.
- Shape: uses `radius-control`. Height and font size change with `size`
  (sm, md, lg). Nothing else changes between sizes.
- Field: 1px `border` at rest, `bg-canvas` fill. Hover darkens the border to
  `text-secondary`. Focus uses the shared 3px `focus-ring`, not a solid outline.
- Error: `error` prop sets `aria-invalid="true"` and a `danger` border. The
  message renders as <ErrorText> below the field. Label and value stay unchanged.
- Disabled: 40% opacity on the field and label. Readonly: no border change on
  hover, text selectable, no clear button.
- Minimum height 36px for md. Font size 14px minimum.
- Anti-patterns: floating labels that move on focus, placeholder text used
  as the label, red fill inside the field, shadows at rest.

  ## Checkbox, Radio, Switch
- Accent blue fills only the checked or on state. Unchecked and off states use
  `bg-canvas` with a 1px `border`, never blue.
- Checkbox uses `radius-control` at a smaller scale (4px). Radio is a full circle.
  Switch is a capsule track with a white thumb, 2px inset.
- Sizes: sm 16px, md 20px, lg 24px for checkbox and radio. Switch: 32x20 (md).
- Focus uses the shared 3px `focus-ring` around the control.
- Label sits to the right, 14px minimum, and is clickable. Hit area is at least 36px tall.
- Error uses the shared error pattern: `aria-invalid="true"` on the control and
  <ErrorText> below the group. The control's color does not change in error.
- Disabled: 40% opacity on control and label.
- Switch changes state immediately. Use no motion beyond a 150ms thumb slide, disabled under reduced motion.
- Anti-patterns: blue on unchecked controls, checkbox used for a single immediate
  on/off action (use Switch), label-less controls.

## Select
- Trigger uses the same field styling as Input: `radius-control`, 1px `border`,
  `bg-canvas`, same height and sizes as Input.
- Chevron icon at the right edge, `text-secondary`, 16px.
- Menu is a popover using `radius-container` with a 1px `border` and a soft shadow.
  This is the only floating layer where a shadow is allowed on Select.
- Options: 36px tall, 14px text, `accent-subtle` background for the highlighted
  option, a checkmark in `accent` for the selected option.
- Menu max height 280px, scrolls internally.
- Placeholder is shown in `text-secondary` when no value is selected.
- Error and disabled behave exactly as Input.
- Anti-patterns: native <select> styling that doesn't match the system, menus
  without keyboard support, shadows on the trigger.

## Card
- Container: `radius-container`, `bg-subtle` or `bg-canvas`, 1px `border`.
  No shadow at rest.
- Padding 16px (compact), 24px (default). Gap between sections 16px.
- Anatomy: optional media, header (title in 16px 600, description in 14px
  `text-secondary`), body, footer (actions aligned right).
- Interactive cards (the whole card is a link) get a hover border change to
  `text-secondary` and the shared focus-ring. Never a hover shadow.
- Nested elements inside a card use `radius-control`, and any inner container
  uses a radius 4px smaller than the card.
- Anti-patterns: cards inside cards, shadows at rest, equal padding regardless
  of content, decorative gradients.

## Dialog and Sheet
- Dialog: centered, `radius-container`, max width 480px, 1px `border`, and the
  only place where elevation uses both a border and a shadow.
- Sheet: slides from the right (or bottom on small screens), full height, no
  radius on the edge touching the viewport.
- Backdrop: `text-primary` at 40% opacity. No blur.
- Header: title 18px 600. Close button as icon-only ghost, top right, with aria-label "Close".
- Footer: actions right-aligned, primary button last. Destructive dialogs put
  the danger button on the right and a secondary cancel button on the left.
- Open motion: 200ms fade and 4px rise for dialog, 240ms slide for sheet.
  Disabled under reduced motion.
- Focus is trapped while open and returns to the trigger on close.
- Escape closes unless the dialog is blocking (e.g., unsaved changes).
- Anti-patterns: dialogs stacked on dialogs, close button as the primary action,
  destructive confirm with a blue primary button.

## Tabs
- Horizontal list with a 1px `border` underline on the container. Active tab
  has a 2px `text-primary` underline, not blue.
- Tab text 14px, 500 weight. Inactive is `text-secondary`, active is `text-primary`.
- Tab height 36px. Gap between tabs 4px.
- Sliding underline animates 200ms, disabled under reduced motion.
- Tabs switch content without a page reload. Content area uses no border of its own.
- Anti-patterns: tabs used for page navigation (use links), more than 6 tabs
  without an overflow menu, blue underline.

## Badge
- Pill shape (capsule) regardless of the radius preset. Badges are labels, not controls.
- Height 20px, padding 0 8px, 12px 500 weight.
- Variants: neutral (`bg-subtle`, `text-primary`), accent (`accent-subtle`,
  `accent` text), success (`success` text on a light tint), danger (`danger` text
  on a light tint). No solid-filled badges.
- Badges are non-interactive. Never use a badge as a button.
- Anti-patterns: colored backgrounds that compete with buttons, badges with more
  than three words, badges without text (use a dot with an aria-label instead).

## Toast
- Container: `radius-container`, `bg-canvas`, 1px `border`, soft shadow (floating layer).
- Anatomy: icon (16px, semantic color), title 14px 600, optional description
  14px `text-secondary`, optional action button (ghost), close button icon-only.
- Position: bottom right on desktop, top center on mobile. Stack up to 3 visible.
- Auto-dismiss after 5s for success and info, never for error or action toasts.
- Enter: 200ms fade and 8px rise. Exit: 150ms fade. Disabled under reduced motion.
- Announced with role="status" for success and info, role="alert" for error.
- Anti-patterns: toasts for critical errors that need a decision (use a Dialog),
  stacked toasts beyond 3, colored full-bleed backgrounds.

## Tabs: segmented variant
- Track: `bg-subtle`, `radius-control`, 3px inner padding, inline-flex.
  Tabs sit inside the track, so the track is the visual boundary.
- Indicator: one absolutely positioned element behind the tabs. It uses
  `bg-canvas` with a 1px `border` in light mode, and a raised `bg-hover`
  surface in dark mode. It has no shadow (shadows stay reserved for floating
  layers).
- The indicator moves to the active tab by reading that tab's offsetLeft and
  offsetWidth and writing them to CSS variables. Transition: transform and
  width over 250ms, `cubic-bezier(0.32, 0.72, 0, 1)`.
- Active label: `text-primary`, 500 weight. Inactive: `text-secondary`.
- Tab height 32px (md), 36px (lg). Both meet the 36px touch target through
  padding on the hit area.
- Under prefers-reduced-motion the indicator jumps without a transition.
- Keyboard: roving tabindex. Arrow keys move and select. Home and End jump.
- Anti-patterns: blue indicator, shadow on the indicator, more than 5 segments
  (use a Select instead), segmented control used for page navigation.

  ## Navigation
Shell responsive rules:
- Below 768px: TopBar at top, BottomNav at bottom (safe-area padded).
- 768px to 1199px: TopBar plus NavRail (icon and short label, 72px wide).
- 1200px and up: TopBar plus SideNav (expanded, 248px wide, with sections).
- Below 768px, the SideNav content opens inside a Drawer (a Sheet from the left).

TopBar (AppBar)
- Height 56px, `bg-canvas`, 1px `border` bottom. No shadow, even when scrolled.
- Left: optional back button (ghost icon, aria-label "Back") or logo.
- Center or left: title, 16px 600.
- Right: up to 3 icon-only ghost buttons, each with an aria-label, plus an
  optional primary Button. Never more than one primary.

BottomNav
- 3 to 5 items. Icon 24px at stroke 1.5, label 12px 500 always visible.
- Active item: icon and label in `text-primary`, with an `accent-subtle` pill
  behind the icon (Material style). Inactive: `text-secondary`.
- Height 64px plus env(safe-area-inset-bottom). `bg-canvas`, 1px top `border`.
- Badges use the Badge component, positioned on the icon's top right.
- Anti-patterns: more than 5 items, icon-only items without labels, hiding
  labels when active.

SideNav and NavRail
- Items are 36px tall, 14px text. Active item: `accent-subtle` background
  using `radius-control`, `text-primary` text, and a 2px `accent` bar on the left.
- Sections have a 12px `text-secondary` uppercase header. Maximum 3 sections.
- Collapsed NavRail shows icon plus a 11px label, with a tooltip on hover and focus.
- Nested items: indent 12px, no more than one nesting level.

Drawer
- Built on Sheet. Opens from the left, full height, width 280px.
- Focus trapped, Escape closes, focus returns to the trigger.
- Backdrop uses the same 40% opacity as Dialog.

Keyboard and ARIA
- Nav wraps items in <nav aria-label>. The current page uses aria-current="page".
- BottomNav items are links, not tabs. Do not use role="tablist" for navigation.
- Anti-patterns: a hamburger menu on desktop when the SideNav fits, the BottomNav
  and SideNav both visible at once.

## AppShell
- CSS grid: navigation column (0, 72, or 248px) plus main content column.
  TopBar spans the full width. BottomNav is fixed at the bottom on mobile.
- Content gutter: 16px below 768px, 24px from 768px, 32px from 1200px.
- Content max width: 1120px for pages, 720px for forms and settings.
  Set by a `width` prop on the page template, not by the shell.
- The main region is the only scrolling area. The TopBar and SideNav stay fixed.
- Anti-patterns: the page setting its own gutters or max width, nested scroll
  containers, a fixed-height shell that clips content on small screens.


## PageHeader
- Title 24px 600 (20px on mobile). Description 14px `text-secondary`, max 2 lines.
- Breadcrumb above the title, 13px `text-secondary`, with `/` separators.
- Actions right-aligned on desktop, stacked below the description on mobile.
- Bottom spacing 24px before the first content block.

## Page templates
Templates live in a `templates` folder and contain no new styles. Each template
receives its data as props, so you can swap the content.

- DashboardPage: PageHeader, a row of 3 to 4 stat cards, then a 2-column grid
  of Cards (1 column below 768px). Stat cards have a value (24px 600), a label
  (13px `text-secondary`), and an optional delta badge.
- SettingsPage: two columns on desktop. Left is a section list (SideNav
  variant). Right is the form, with FormSection blocks separated by 1px dividers
  and 32px spacing.
- AuthPage: centered Card, max width 400px, with logo, title, form, and a
  secondary text link. No navigation shell.
- ListPage: PageHeader, a filter bar (Input search, Select filters, segmented
  Tabs for view), then a list or table, with an EmptyState when there are no results.
- DetailPage: PageHeader with back link and actions, a Tabs row (underline or
  segmented), then the content for the active tab.
- EmptyState: icon 32px `text-secondary`, title, one sentence of description,
  and one primary action.

Form patterns
- FormSection: title 16px 600, description 14px `text-secondary`, then fields.
- FormRow: 2 columns on desktop, 1 on mobile, 16px gap.
- FormActions: right-aligned on desktop. On mobile, sticky at the bottom with
  safe-area padding, primary action full width.
- Validation runs on blur, and again on submit. Errors use the shared ErrorText.
- Submit button shows loading and disables the form while saving.
- Anti-patterns: forms without a clear primary action, validation that fires on
  every keystroke, more than two columns of fields.

  ## Card: compact variant
- Padding 12px, gap 8px between parts. Title 14px 600, description 13px `text-secondary`.
- Height is determined by content, but use a 2-line description maximum.
- Media is optional and capped at 40px square, using `radius-control`.
- Use inside grids of 3 or 4 columns on desktop, 2 on tablet, 1 on mobile.
- Same border, radius-container, and hover behavior as the default Card.
  No shadow at rest.
- Anti-patterns: compact cards with more than 3 metadata items, truncated titles
  without a tooltip or full text elsewhere, mixing compact and default cards in the
  same grid.


  ## ListView
A ListView renders a vertical stack of ListItem rows inside one container.

ListView container
- `radius-container`, 1px `border`, `bg-canvas`. Rows separated by 1px `border`
  dividers, not gaps. No shadow.
- Optional header row: column labels 12px `text-secondary`, uppercase, 500 weight.
- Optional footer: pagination or "Load more" as a ghost Button.

ListItem
- Height 56px (default) or 44px (compact). Padding 0 16px.
- Layout: leading (icon or avatar, 32px, `radius-control`), main (title 14px 500,
  description 13px `text-secondary`, one line), trailing (meta text, Badge, or
  actions), chevron for navigable rows.
- Whole row is clickable when navigable. Hover background `bg-subtle`.
  Focus uses the shared focus-ring inset within the row.
- Selected row: `accent-subtle` background and a 2px `accent` bar on the left,
  matching SideNav.
- Trailing actions are icon-only ghost buttons, visible on hover and always
  visible on touch devices.
- Mobile: trailing meta moves under the description, row height grows to fit.

ListItem as detail
- DetailList variant: label-value pairs in a two-column grid (label 13px
  `text-secondary`, value 14px `text-primary`), 12px row gap, used on detail pages.

Keyboard and ARIA
- Navigable rows render as links (<a>), not buttons. Action rows use buttons.
- Lists use <ul> and <li>. Selectable lists use role="listbox" with
  aria-selected, and roving tabindex.
- Anti-patterns: rows with more than 3 trailing items, zebra striping, icons
  without labels in trailing position, using a Table when a ListView fits (Table
  is for comparing many columns).