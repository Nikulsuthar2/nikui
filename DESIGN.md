# Design System: [YourName UI]

## 1. Philosophy
[YourName UI] is calm, precise, and neutral. Hierarchy comes from spacing,
type, and weight rather than color or decoration. Monochrome controls with a
single accent keep the interface quiet, so the content stays in focus.

### Principles
1. **Structure over decoration.** Hierarchy comes from spacing, type size, and
   weight. Never from gradients, glow, or ornament.
2. **Monochrome first, one accent.** Primary actions are near-black (inverted in
   dark mode). Blue is reserved for the accent uses listed in section 3.
3. **Borders before shadows.** Resting surfaces use a 1px border. Only floating
   layers (popovers, menus, dialogs, toasts) add a soft shadow.
4. **Density by default.** Compact but comfortable. Spacing sits on a 4px grid.
   Never pad content just to fill space.
5. **Motion explains state.** Motion confirms a change and never decorates.
   Durations are 70 to 250ms. Everything respects reduced motion.
6. **Every state is designed.** Default, hover, active, focus-visible, disabled,
   loading, and error are all specified for every interactive component.
7. **Accessible by default.** Keyboard support and correct ARIA come with the
   component, not as an afterthought.

## 2. Tokens (the only source of values)
Components reference semantic roles only. No raw hex, px, or ms values appear
inside component code.

### Color
```
Light mode
  bg-canvas        #FFFFFF   page background, inputs, cards
  bg-subtle        #F5F5F7   cards, secondary buttons, track backgrounds
  bg-hover         #E8E8ED   hover on subtle surfaces
  border           #D2D2D7   1px dividers and outlines
  text-primary     #1D1D1F   body text, primary button fill
  text-secondary   #6E6E73   captions, helper text, inactive tabs
  accent           #0A84FF   links, toggles, selected states, focus accents
  accent-subtle    #E5F1FF   selected row, active nav item, ghost hover
  focus-ring       rgba(10, 132, 255, 0.45)   3px halo around focus
  danger           #FF3B30   destructive buttons, error text and borders
  success          #34C759   confirmations only

Dark mode (override the same roles)
  bg-canvas        #000000
  bg-subtle        #1C1C1E
  bg-hover         #2C2C2E
  border           #38383A
  text-primary     #F5F5F7
  text-secondary   #98989D
  primary button   white fill, black text (inverted)
```

### Typography
- Family: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Inter, sans-serif`
- Scale: 12, 13, 14, 16, 18, 20, 24, 32px
- Weights: 400, 500, 600 only
- Minimum body size: 14px. Helper and meta text: 12 to 13px.

### Spacing
4px base. Allowed steps: 4, 8, 12, 16, 24, 32, 48.

### Radius (two roles, set by a preset)
| Preset            | `--radius-control` | `--radius-container` |
|-------------------|--------------------|----------------------|
| capsule           | 999px              | 24px                 |
| rounded (default) | 10px               | 14px                 |
| square            | 6px                | 8px                  |
| sharp             | 0px                | 0px                  |

- `radius-control`: buttons, inputs, chips, nav items.
- `radius-container`: cards, dialogs, popovers, menus.
- Presets are selected by `data-shape` on the root element.
- Components never hardcode a radius.
- Nested containers use a radius 4px smaller than their parent.
- Badges are always capsule, regardless of preset.

### Elevation
- Level 0 (resting): `bg-canvas` or `bg-subtle` with a 1px `border`. No shadow.
- Level 1 (floating): 1px `border` plus a soft shadow. Used by Popover, Select
  menu, DropdownMenu, Toast, Dialog, Sheet.
- No shadows on resting cards, buttons, inputs, or tabs.

### Motion
- Press: `translateY(2px)` on `:active` over 70ms. Return over 180ms with
  `cubic-bezier(0.34, 1.4, 0.64, 1)`.
- Standard transitions: 200ms, `cubic-bezier(0.25, 0.1, 0.25, 1)`.
- Segmented indicator: 250ms, `cubic-bezier(0.32, 0.72, 0, 1)`.
- Enter and exit: fades and small rises of 4 to 8px, 150 to 240ms.
- Under `prefers-reduced-motion`: no transforms, no transitions.

### Focus
- One shared focus style for every interactive element: a 3px `focus-ring`
  halo outside the control, shown only on `:focus-visible`.
- Never a solid outline in blue or any other color.

## 3. Accent rules
Blue (`accent`) appears only in these places:
- Ghost buttons and inline links
- The on-state of Switch, Checkbox, and Radio
- Selected rows, active nav items, selected options, and the Select checkmark
- Focus halos
- Slider filled track and progress fill

Primary buttons are never blue. Destructive actions use `danger`, not blue.

## 4. Error pattern (shared)
- Error is a prop (`error`), not a variant. It sets `aria-invalid="true"`.
- The control keeps its label, fill, and normal look in error.
- The message renders as `<ErrorText>` below the control: `danger` text,
  12px, with a 16px warning icon.
- Red is never used for a control's border or fill in error. Red is reserved
  for `danger` buttons and error text.
- Retry is a separate action. A button never renames itself to "Retry".
- Grid cell height stays the same between default and error, so layout doesn't
  shift.

## 5. Shared primitives
- `Label`: 14px 500, `text-primary`. Always visible. Never a placeholder.
- `HelperText`: 12 to 13px, `text-secondary`.
- `ErrorText`: the error pattern above.
- `Spinner`: used inside Button and loading states.
- `FocusRing`: the shared focus style, applied via one class or token.

## 6. Components

### 6.1 Button
- Variants:
  - **primary**: `text-primary` fill, white text. Hover `#333336` in light mode.
    Active scales to 0.98. Capsule by default in the Apple preset.
  - **secondary**: `bg-subtle` fill, `text-primary` text. Hover `bg-hover`.
  - **ghost**: no fill, `accent` text. Hover `accent-subtle`.
  - **danger**: `danger` fill, white text. Destructive actions only.
- States: default, hover, active (press effect), focus-visible, disabled,
  loading, error.
- Disabled: 40% opacity on the variant's own colors. No new gray.
- Loading: Spinner plus label such as "Saving…". Button stays focusable and
  sets `aria-busy="true"`.
- Sizes: sm (min 36px height), md (36px), lg (44px). Sizes change only height,
  padding, and font size.
- Icon-only buttons: require `aria-label`, show hover surface and focus halo.
- Props: `variant`, `size`, `radius`, `loading`, `error`, `disabled`, `type`
  (default `button`), `icon`.
- Keyboard: Tab and Shift+Tab move focus. Enter and Space activate unless
  disabled or loading.
- ARIA: `aria-busy` when loading, `aria-invalid` when error.
- When not to use: navigation between routes or to external URLs (use a link),
  multiple primary buttons in one section, icon-only buttons without a label.

### 6.2 Input (and TextField)
- Anatomy: Label above, field, HelperText or ErrorText below. Clear button
  inside the field's right edge, visible only when the field has a value.
- Field: `radius-control`, 1px `border`, `bg-canvas`. Hover darkens the border
  to `text-secondary`. Focus uses the shared focus-ring.
- Sizes: sm, md (min 36px height), lg. Font 14px minimum.
- States: default, hover, focus-visible, filled, disabled (40% opacity), readonly
  (no hover change, selectable text, no clear button), error.
- Props: `label`, `helperText`, `errorText`, `size`, `radius`, `disabled`,
  `readOnly`, `clearable`, `error`, `value`, `onChange`.
- Clear button: `aria-label` such as "Clear email", visible focus ring.
- Keyboard: Escape clears when clearable. Label associated via `htmlFor` and `id`.
- Anti-patterns: floating labels that move on focus, placeholder used as the
  label, red fill inside the field, shadows at rest.

### 6.3 Textarea
- Same field styling as Input. Auto-grow option, optional character count.
- Minimum 3 lines. Resize handle hidden unless `resizable` is set.

### 6.4 Checkbox, Radio, Switch
- Blue fills only the checked or on state. Unchecked uses `bg-canvas` with a
  1px `border`.
- Checkbox: 4px radius at 16, 20, or 24px. Indeterminate state supported.
- Radio: full circle, grouped in RadioGroup with arrow-key navigation.
- Switch: capsule track, white thumb with 2px inset, role `switch`,
  `aria-checked`. Thumb slides 150ms, disabled under reduced motion. Switch
  takes effect immediately, so use it for on/off actions. Use Checkbox for form
  choices.
- Label sits to the right, clickable, and the hit area is at least 36px tall.
- Keyboard: Space toggles checkbox and switch. Arrow keys move in RadioGroup.
- Anti-patterns: blue on unchecked controls, label-less controls, Checkbox used
  for a single immediate on/off action.

### 6.5 Select
- Trigger uses Input field styling and sizes. Chevron at right, 16px,
  `text-secondary`.
- Menu: Popover with `radius-container`, 1px `border`, soft shadow. Max height
  280px, scrolls internally.
- Options: 36px tall, 14px text. Highlighted option uses `accent-subtle`.
  Selected option shows an `accent` checkmark.
- Searchable option: filter input at the top of the menu.
- Keyboard follows the ARIA combobox pattern: Enter or Space opens, arrows move,
  Enter selects, Escape closes and returns focus to the trigger. Use
  `role="listbox"` and `aria-activedescendant`.
- Anti-patterns: native `<select>` styling that doesn't match the system, shadows
  on the trigger.

### 6.6 Combobox and TagInput
- Combobox: searchable Select that allows free text. Same keyboard model.
- TagInput: typed values become removable chips (capsule, `bg-subtle`).
  Backspace removes the last tag.

### 6.7 Card
- Container: `radius-container`, `bg-subtle` or `bg-canvas`, 1px `border`,
  no shadow at rest.
- Density:
  - **default**: padding 24px, gap 16px.
  - **compact**: padding 12px, gap 8px. Title 14px 600, description 13px,
    maximum 2 lines. Media capped at 40px.
- Anatomy: optional media, header (title 16px 600, description 14px
  `text-secondary`), body, footer (actions right-aligned).
- Interactive variant: whole card is one link. Hover changes the border to
  `text-secondary`. Shared focus-ring. Never a hover shadow.
- Compact titles truncate to one line with ellipsis, with the full title in
  a tooltip.
- Anti-patterns: cards inside cards, shadows at rest, mixing compact and default
  cards in one grid, more than 3 metadata items on a compact card.

### 6.8 ListView and ListItem
- ListView: one container with `radius-container` and 1px `border`. Rows are
  separated by 1px dividers, not gaps. Optional header with 12px uppercase
  labels and optional footer.
- ListItem: 56px (default) or 44px (compact). Padding 0 16px.
  Layout: leading (icon or avatar, 32px), main (title 14px 500, description
  13px `text-secondary`), trailing (meta, Badge, or actions), chevron when
  navigable.
- Navigable rows are links. Hover uses `bg-subtle`. Focus uses the inset focus-ring.
- Selected row: `accent-subtle` background with a 2px `accent` bar on the left.
- Trailing actions are icon-only ghost buttons. Visible on hover, always visible
  on touch.
- Mobile: meta moves under the description and row height grows.
- Selectable mode: Checkbox in the leading slot, Shift-click range select, and a
  "N selected" bar above the list.
- DetailList: label-value pairs in a two-column grid. Label 13px
  `text-secondary`, value 14px `text-primary`, 12px row gap.
- Anti-patterns: more than 3 trailing items, zebra striping, icon-only trailing
  items without labels, a Table where a ListView fits.

### 6.9 Table
- Use only for comparing many fields. Sortable headers, row selection, sticky
  header. Horizontal scroll inside its own container, never the page.
- Rows 44px. Cell padding 12px 16px.

### 6.10 Pagination
- Previous, next, and numbered ghost buttons. Current page uses `accent-subtle`
  with `accent` text. Shows "Page 3 of 12" for screen readers.

### 6.11 Tabs
- Two variants, set by `variant`.
- **underline** (default): container has a 1px `border` at the bottom. Active
  tab has a 2px `text-primary` underline, not blue. Tab text 14px 500. Inactive
  is `text-secondary`. Height 36px, gap 4px. Underline slides 200ms.
- **segmented**: track uses `bg-subtle` (or `bg-hover` with 1px `border` for
  contrast on subtle cards), `radius-control`, 3px inner padding. One absolutely
  positioned indicator sits behind the active tab. Indicator is `bg-canvas` with
  a 1px `border` in light mode, `bg-hover` in dark mode, with no shadow. It moves
  by reading the active tab's offsetLeft and offsetWidth into CSS variables.
  Transition 250ms. Heights 32px (md) and 36px (lg). Use 2 to 5 segments. Use a
  Select above 5 segments.
- Both: roving tabindex, arrow keys move and select, Home and End jump to the
  ends, disabled tabs are skipped at 40% opacity. Follow the WAI-ARIA tabs pattern
  (`role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`).
- Anti-patterns: tabs used for page navigation (use links), blue indicator,
  shadow on the indicator, more than 6 tabs without overflow.

### 6.12 Badge
- Always capsule. 20px height, 0 8px padding, 12px 500 text.
- Variants: neutral (`bg-subtle`), accent (`accent-subtle` with `accent` text),
  success (`success` text on a light tint), danger (`danger` text on a light tint).
  No solid-filled badges.
- Non-interactive. Dot variant requires `aria-label` when there's no text.
- Anti-patterns: badges as buttons, more than three words, colored backgrounds
  that compete with buttons.

### 6.13 Avatar and AvatarGroup
- Circle or `radius-control`. Sizes 24, 32, 40px. Initials fallback on `bg-subtle`.
- AvatarGroup overlaps by 8px, shows "+N" when there are more.

### 6.14 Alert / Banner
- Inline, stays in the page flow. `radius-container`, 1px `border`, no shadow.
- Variants: info (neutral), success, danger. Icon, title, optional description,
  optional action Button.
- Use for persistent messages such as "Your trial ends in 3 days". Use Toast for
  temporary feedback.

### 6.15 Toast and Toaster
- Container: `radius-container`, `bg-canvas`, 1px `border`, soft shadow.
- Anatomy: icon, title 14px 600, optional description, optional ghost action,
  icon-only close button.
- Position: bottom right on desktop, top center on mobile. Stack up to 3, queue
  the rest.
- Auto-dismiss after 5s for success and info. Never for error or action toasts.
  Pause on hover and focus.
- API: `toast.success(title, options)`, `toast.error`, `toast.info`,
  `toast.dismiss(id)`.
- Enter 200ms fade with 8px rise. Exit 150ms fade.
- Announced with `role="status"` for success and info, `role="alert"` for error.
- Anti-patterns: toasts for decisions (use Dialog), more than 3 visible, full-bleed
  colored backgrounds.

### 6.16 Skeleton and Spinner
- Skeleton matches the shape of cards, list rows, and text. Pulses slowly with
  reduced-motion fallback to a static fill.
- Spinner is a 16px stroke icon, standalone and inside Button.

### 6.17 Tooltip
- Short labels for icon-only controls. Appears on hover and focus after 300ms,
  hides on blur and Escape. `radius-control`, `text-primary` background inverted
  for contrast, 12px text.
- Linked with `aria-describedby`.

### 6.18 Popover, DropdownMenu, ContextMenu
- Popover: floating, `radius-container`, border plus soft shadow, anchored to a
  trigger, closes on Escape and outside click, returns focus to the trigger.
- DropdownMenu: `role="menu"` with `menuitem` items, arrow key navigation,
  Enter activates, optional danger item at the bottom with `danger` text.
- ContextMenu: same as DropdownMenu, opened by right-click or Shift+F10.

### 6.19 Dialog and Sheet
- Dialog: centered, `radius-container`, max width 480px, border plus shadow.
  Enter 200ms fade with 4px rise.
- Sheet: slides from right (or bottom on small screens), full height, no radius
  on the edge that touches the viewport. Enter 240ms slide.
- Backdrop: `text-primary` at 40% opacity, no blur.
- Header: title 18px 600. Close button icon-only ghost, top right, `aria-label="Close"`.
- Footer: actions right-aligned, primary last. Destructive dialogs put the danger
  button on the right and a secondary cancel on the left.
- Focus trapped while open, restored to the trigger on close. `role="dialog"`,
  `aria-modal="true"`, `aria-labelledby`.
- Escape and backdrop close unless `dismissible` is false (for example, unsaved changes).
- Anti-patterns: stacked dialogs, a close button as the primary action, a blue
  primary button on a destructive confirm.

### 6.20 Stepper
- Numbered steps: complete (check in `accent`), current (`text-primary` ring),
  upcoming (`text-secondary`). Labels below the step markers.

### 6.21 Accordion / Disclosure
- Container uses a 1px `border` with dividers between items. Trigger is a full-width
  row with a chevron that rotates 180 degrees over 200ms.
- Uses `aria-expanded` and `aria-controls`.

### 6.22 Progress and StatCard
- Progress: 4px track in `bg-subtle`, fill in `accent`. Role `progressbar` with
  `aria-valuenow`.
- StatCard: value 24px 600, label 13px `text-secondary`, optional delta Badge.

### 6.23 DatePicker and DateRangePicker
- Calendar in a Popover. Selected day uses `text-primary` fill with white text,
  today uses a 1px `border` ring. Range highlight uses `accent-subtle`.
- Keyboard: arrows move by day, PageUp and PageDown move by month, Enter selects.
- Build after Popover is stable.

### 6.24 Slider
- Track 4px in `bg-subtle`, filled portion in `accent`, thumb white with 1px `border`
  and a small shadow (it is a floating control). Arrow keys adjust by step.

### 6.25 FileUpload / Dropzone
- Dashed 1px `border`, `radius-container`, hover `bg-subtle`. File list rows use
  ListItem with a progress bar. Errors use ErrorText on the file row.

### 6.26 Chart wrappers
- Wrap an existing charting library. Set colors from tokens: neutral scale for
  series, `accent` only for the primary series. Gridlines use `border`. Tooltips
  use the Popover style.

### 6.27 Kbd, Divider, Breadcrumb, Stack, Grid
- Kbd: monospace, `bg-subtle`, 1px `border`, `radius-control`, 12px.
- Divider: 1px `border`, horizontal or vertical.
- Breadcrumb: 13px `text-secondary`, `/` separators, last item `text-primary`.
- Stack and Grid: layout primitives using the spacing scale. Templates use these
  instead of ad hoc margins.

### 6.28 Toggle and ToggleGroup
- Pressed-state buttons for toolbars. Pressed state uses `bg-subtle` with
  `text-primary`, not blue.

### 6.29 CommandPalette
- Dialog with a search field and grouped results. Built on Dialog and Combobox.
  Opened with Cmd+K or Ctrl+K. Kbd shows shortcuts beside results.

## 7. Navigation
Responsive shell:
- Below 768px: TopBar at top, BottomNav at bottom (safe-area padded), SideNav
  content inside a Drawer opened from the TopBar menu button.
- 768 to 1199px: TopBar plus NavRail (72px wide, icon and 11px label, tooltip).
- 1200px and up: TopBar plus SideNav (248px wide, sections).
- Never show BottomNav and SideNav at the same time.
- Switch with CSS media queries, not JS layout detection.

**TopBar**: 56px tall, `bg-canvas`, 1px `border` bottom, no shadow even when
scrolled. Left: back (ghost icon, `aria-label="Back"`) or logo. Title 16px 600.
Right: up to 3 icon-only ghost buttons plus one optional primary Button.

**BottomNav**: 3 to 5 items. Icon 24px at 1.5 stroke, label 12px 500 always
visible. Active uses `text-primary` with an `accent-subtle` pill behind the
icon. 64px plus safe-area inset. Badges use the Badge component.

**SideNav and NavRail**: items 36px tall, 14px text. Active item:
`accent-subtle` background, `radius-control`, `text-primary` text, 2px `accent`
bar on the left. Section headers 12px uppercase `text-secondary`, max 3
sections. One nesting level, 12px indent.

**Drawer**: built on Sheet, opens from the left, 280px wide, focus trapped.

Keyboard and ARIA: `<nav aria-label>`, current page has `aria-current="page"`.
Navigation items are links, never `role="tablist"`.

Anti-patterns: a desktop hamburger when SideNav fits, more than 5 BottomNav
items, icon-only nav items without labels.

## 8. Layout and templates

**AppShell**: CSS grid with a navigation column (0, 72, or 248px) and a main
column. TopBar spans full width. Gutters 16px below 768px, 24px from 768px, 32px
from 1200px. Max width 1120px for pages, 720px for forms, set by the page
template. Main region is the only scroll area.

**PageHeader**: title 24px 600 (20px on mobile). Description 14px
`text-secondary`, max 2 lines. Breadcrumb above the title. Actions right-aligned
on desktop, stacked below on mobile. 24px bottom spacing.

**Templates** (no new styles, data passed as props):
- **DashboardPage**: PageHeader, row of 3 to 4 StatCards, 2-column Card grid
  (1 column below 768px), compact cards for recent items.
- **SettingsPage**: two columns on desktop, left SideNav-style section list,
  right form with FormSection blocks separated by dividers.
- **AuthPage**: centered Card, max 400px, logo, title, form, secondary text
  link. No navigation shell.
- **ListPage**: PageHeader, filter bar (Input search, Select filters, segmented
  Tabs for list or grid), ListView or grid of compact cards, EmptyState when empty.
- **DetailPage**: PageHeader with back link and actions, Tabs row, content for
  the active tab, DetailList in Overview.
- **EmptyState**: icon 32px `text-secondary`, title, one sentence, one primary action.

**Form patterns**
- FormSection: title 16px 600, description 14px `text-secondary`, fields.
- FormRow: 2 columns on desktop, 1 on mobile, 16px gap.
- FormActions: right-aligned on desktop. On mobile, sticky at the bottom with
  safe-area padding and a full-width primary action.
- Validation runs on blur and on submit, never on every keystroke. Errors use
  ErrorText.
- Submit shows loading and disables the form while saving.
- Anti-patterns: forms without a clear primary action, more than two columns of
  fields, validation on every keystroke.

## 9. Anti-patterns (global)
- Purple or blue gradients, gradient text, gradient backgrounds on containers
- Glassmorphism or blur unless explicitly requested
- Emoji used as icons (use one stroke icon set at 1.5 or 2 stroke width)
- Blue as a default button fill
- Shadows on resting surfaces
- Pill or `rounded-xl` applied to everything by default
- Centered hero with three feature cards in library docs
- Lorem ipsum or round fake stats. Use realistic content such as "INV-2048" and
  "Checkout redesign".
- Hardcoded hex, px, or ms values inside components
- Equal padding on every container regardless of content
- Hover shadows on cards

## 10. Definition of done (every component)
- Every state is shown on the docs page: default, hover, focus-visible, disabled,
  loading and error where relevant.
- Keyboard and ARIA behavior documented in a table.
- Works in light and dark mode.
- Respects all four radius presets (except Badge, which is always capsule).
- Respects reduced motion.
- Uses tokens only.
- Has a "When not to use this" section.
- Shows at least one realistic example, not lorem ipsum.

## 11. Build order
1. Tokens, radius presets, motion, focus ring, primitives (Label, HelperText,
   ErrorText, Spinner, FocusRing).
2. Button, Input, Textarea, Checkbox, Radio, Switch.
3. Select, Combobox, TagInput, FormField.
4. Card (default and compact), Badge, Avatar, Alert, Skeleton.
5. Tooltip, Popover, DropdownMenu, ContextMenu.
6. Dialog, Sheet, Toast, Toaster.
7. Tabs (underline and segmented), Pagination, Table, ListView, DetailList.
8. Navigation: TopBar, BottomNav, SideNav, NavRail, Drawer.
9. AppShell, PageHeader, templates, form patterns.
10. Stepper, Accordion, Progress, StatCard, Breadcrumb, Kbd, Toggle.
11. DatePicker, Slider, FileUpload, chart wrappers, CommandPalette.



## 12. Additional components

All components in this section follow the rules in sections 1 to 10. Where a
component is built from an existing one, reuse that component's tokens and
behavior and do not restyle it.

### 12.1 Infrastructure

**Theme provider**
- Sets `data-shape` (capsule | rounded | square | sharp) and light or dark mode
  on the root element, in one place.
- Exposes a `useTheme()` hook with `shape`, `setShape`, `mode`, and `setMode`.
- Stores the choice only when the consuming app asks for persistence. The
  library itself never writes to storage.
- Respects `prefers-color-scheme` when no mode is set.

**Container**
- Centered wrapper with the AppShell gutters (16 / 24 / 32px by breakpoint).
- Max width prop: `page` (1120px), `form` (720px), `narrow` (400px), `full`.
- Pages use Container instead of setting their own gutters.

**Section**
- Vertical block with 32px top and bottom spacing (16px on mobile).
- Optional title and description, using the same type as FormSection.

**AspectRatio**
- Locks a child to a ratio: `1:1`, `4:3`, `16:9`, `3:2`.
- Uses CSS `aspect-ratio`. Children fill the box with `object-fit: cover`.

**VisuallyHidden**
- Hides text visually but keeps it in the accessibility tree.
- Used for icon-only button labels and clear buttons, alongside `aria-label`.

**Portal and FocusScope**
- Internal helpers used by Dialog, Sheet, Popover, DropdownMenu, Toast, and
  Tooltip. Portal renders at the document body. FocusScope traps and restores
  focus. Both are shared and never duplicated.

### 12.2 Form controls

**SearchInput**
- Input with a leading search icon (16px, `text-secondary`) and a clear button
  that appears when the field has a value.
- Escape clears the value. Enter fires `onSubmit`.
- `aria-label` defaults to "Search" when no label is given. Role is `searchbox`.
- Anti-patterns: a search icon on the right, a separate submit button in the field.

**PasswordInput**
- Input with a trailing show/hide ghost icon button.
- Toggle has `aria-label` "Show password" or "Hide password" and `aria-pressed`.
- Field type switches between `password` and `text`. Focus stays in the field
  after toggling.
- Anti-patterns: a visible toggle label such as "Show" as plain text in the
  field, clearing the value on toggle.

**NumberInput**
- Input with stacked increment and decrement icon buttons on the right edge, or
  a left and right pair for the `inline` variant.
- Props: `min`, `max`, `step`, `precision`, `value`, `onChange`.
- Holding a stepper repeats after 400ms. Arrow Up and Down change the value by
  one step. Out-of-range values show ErrorText on blur, not while typing.
- Buttons have `aria-label` "Increase" and "Decrease" and disable at limits.

**RangeInput**
- Two NumberInputs side by side with an en dash separator, under one shared Label.
- Enforces `min <= max`. Invalid order sets error on the second field.
- Used with DateRangePicker and price filters.

**OTPInput**
- A row of single-character boxes, 44px square, `radius-control`, 1px `border`.
- Props: `length` (4 to 8), `value`, `onChange`, `onComplete`, `error`.
- Typing advances focus. Backspace on an empty box moves back and clears it.
  Arrow keys move between boxes. Paste fills all boxes.
- The group has `role="group"` with `aria-label`. Each box has its own
  `aria-label` such as "Digit 1 of 6".
- Error sets `aria-invalid` on each box and shows ErrorText below the row.

**PhoneInput**
- A country code Select (compact, 96px) and a number Input, joined visually
  with a shared border and one Label above.
- Keyboard and error behavior follow Select and Input.

**RadioCard and CheckboxCard**
- Card with the Radio or Checkbox control in the top-right corner. Whole card
  is the hit area.
- Selected card: 1px `accent` border and `accent-subtle` background. This is
  the one exception to "blue only on the control," and only for selection cards.
- Props: `value`, `title`, `description`, `price`, `disabled`, `badge`.
- Used for plan pickers such as "Starter", "Team", and "Enterprise".
- Keyboard follows RadioGroup (arrows move, Space selects) or Checkbox behavior.

**ColorPicker**
- Trigger: a 32px swatch with `radius-control` and a 1px `border`, plus the hex
  value as text beside it.
- Popover (floating, `radius-container`) containing:
  - Saturation and brightness area, 200px square, with a draggable thumb.
  - Hue slider (Slider component, full-spectrum track) and an optional alpha slider.
  - Hex input (Input component) and a row of 8 preset swatches.
- Props: `value`, `onChange`, `presets`, `showAlpha`, `format` (hex | rgb | hsl).
- Keyboard: the area is a two-dimensional slider. Arrow keys move by 1%,
  Shift+Arrow by 10%. Escape closes and returns focus to the trigger.
- The area and hue slider expose `role="slider"` with `aria-valuetext`.
- Anti-patterns: a native `<input type="color">` in place of the picker, swatches
  without a hex label, presets that are not in the palette without a note.

### 12.3 Display and content

**Image / Media**
- Frame uses `radius-container` or `radius-control` (prop). Wrapped in
  AspectRatio. `object-fit: cover`.
- Loading state uses Skeleton. Failed loading shows a neutral fallback with
  a 32px icon and optional alt-text caption. Never a broken image icon.
- `alt` is required. Decorative images pass `alt=""` explicitly.

**Rating**
- Five stars (or dots) at 16px, `accent` fill for filled values. Half values
  supported with a clipped fill.
- Interactive mode is a radio group with arrow keys. Read-only mode has
  `role="img"` and an `aria-label` such as "Rated 4.5 out of 5".
- Shows the numeric value and review count as HelperText when `showValue` is set.

**Calendar**
- Month grid only, no popover. Prev and next month ghost buttons, month and year
  heading 14px 600.
- Day cells 36px, `radius-control`. Selected: `text-primary` fill with white
  text. Today: 1px `border` ring. Range: `accent-subtle` between endpoints.
- Keyboard: arrows move by day, PageUp and PageDown by month, Home and End to
  week start and end, Enter or Space selects.
- Props: `mode` (single | range), `value`, `onChange`, `disabledDates`, `minDate`,
  `maxDate`, `weekStartsOn`.
- DatePicker and DateRangePicker wrap Calendar in a Popover. Build them after
  Calendar is approved.

**Carousel**
- Slides in a horizontal scroll container with scroll snap. Previous and next
  ghost buttons with `aria-label`. Dot indicators are buttons with
  `aria-label` "Go to slide N".
- Autoplay is off by default. When enabled, it pauses on hover and focus and
  stops under reduced motion.
- Region has `role="region"` and `aria-roledescription="carousel"`.

**Code block**
- Monospace, `bg-subtle`, 1px `border`, `radius-container`, 13px text, 16px padding.
- Copy button as an icon-only ghost button in the top right, with `aria-label`
  "Copy code". Shows a check icon for 1.5s after copying.
- Optional line numbers in `text-secondary`. Horizontal scroll inside the block.
- No syntax-highlight colors beyond the neutral scale and `accent` for keywords.

**Markdown / Prose**
- Styles for headings (18, 20, 24px, 600), paragraphs (16px, 1.6 line height),
  lists, blockquotes (left `border`), inline code (Kbd-style chip), code blocks
  (Code block component), tables (Table component), and links (Link component).
- Max line length 68 characters for body text.

**Link**
- Inline link in `accent` text, underline on hover. Focus uses the focus-ring.
- External links add a 12px external icon and `rel="noopener noreferrer"`.
  Visually hidden text "(opens in new tab)" is added for screen readers.

**Status indicator**
- 8px dot plus a 13px label. Variants: online (`success`), offline
  (`text-secondary`), syncing (`accent`, with a slow pulse that stops under
  reduced motion), error (`danger`).
- Non-interactive. Label is always visible, so color is never the only signal.

**Upload progress row**
- A ListItem with the file name, size, a **Upload progress row**
- A ListItem with the file name, size, a 4px Progress bar, and a trailing
  icon-only cancel or retry button.
- Error shows ErrorText on the row. Retry replaces cancel while in error.

### 12.4 Feedback and overlays

**Banner with dismiss**
- Full-width variant of Alert, pinned under the TopBar. 44px min height.
- Dismiss is an icon-only ghost button with `aria-label` "Dismiss banner".
  Dismissed state is held by the app, not the library.
- Anti-patterns: banners stacked more than one deep, banners that cover content
  without a dismiss.

**Empty state variants**
- **No results**: search icon, title "No matches for '<query>'", description
  with a suggestion, and a ghost "Clear filters" action.
- **Error page**: alert icon, title, one sentence, and a primary "Try again" action.
- Both use the EmptyState layout from section 8.

**HoverCard**
- A richer Tooltip that opens a Card-style preview on hover or focus after 500ms.
  Contains a short profile or link preview. Closes on blur, Escape, and pointer leave.
- The trigger is a link or button, so keyboard users reach the preview with Tab.

**Bottom action sheet**
- Sheet anchored to the bottom on mobile. A list of ListItem actions, a
  divider, and a full-width "Cancel" ghost button at the bottom.
- Destructive actions use `danger` text. Only one per sheet.

**Menubar**
- Desktop-style bar with File, Edit, View, and similar menus, each a DropdownMenu.
- Arrow keys move between menu triggers when a menu is open. Shortcut hints use Kbd.
- Shown only at 1200px and up, in place of the SideNav's top area when enabled.

**Pagination variants**
- **compact**: "Page 3 of 12" with previous and next ghost buttons, for mobile.
- **cursor**: a single "Load more" ghost button with a Spinner while loading.
  Sets `aria-busy` on the list while loading.

**Command search results**
- The result row used in CommandPalette. Built from ListItem in compact density,
  with a leading icon, title, description, and a trailing Kbd shortcut.
- Groups have a 12px uppercase header in `text-secondary`.

### 12.5 Updated build order (add to section 11)

12. Infrastructure: Theme provider, Container, Section, AspectRatio,
    VisuallyHidden, Portal and FocusScope (verify they exist).
13. SearchInput, PasswordInput, NumberInput, RangeInput, OTPInput, PhoneInput.
14. RadioCard, CheckboxCard, Rating, Link, Code block, Status indicator.
15. Image / Media, Carousel, Calendar, Markdown / Prose.
16. Slider (if not yet built), then ColorPicker.
17. DatePicker and DateRangePicker (on top of Calendar and Popover).
18. HoverCard, Menubar, bottom action sheet, pagination variants, Banner with
    dismiss, empty state variants, upload progress row, command search results.


## 13. Scrollbars

### 13.1 Principle
Scrollbars belong to the system. They are quiet, neutral, and match the current
mode. A native white scrollbar on a dark surface is a bug.

### 13.2 Color scheme (the root cause)
- The root element declares its color scheme. Light mode uses `color-scheme: light`.
  Dark mode uses `color-scheme: dark`. Browsers draw native scrollbars, form
  controls, and default backgrounds from this value.
- The color scheme follows the same rule as the theme provider: `data-mode` on
  the root wins, and `prefers-color-scheme` applies only when no mode is set.

### 13.3 Scrollbar tokens
```
Light mode
  scrollbar-thumb         rgba(0, 0, 0, 0.18)
  scrollbar-thumb-hover   rgba(0, 0, 0, 0.32)
  scrollbar-track         transparent

Dark mode
  scrollbar-thumb         rgba(255, 255, 255, 0.22)
  scrollbar-thumb-hover   rgba(255, 255, 255, 0.36)
  scrollbar-track         transparent
```

### 13.4 Sizing and shape
- Width 10px (vertical) and 10px (horizontal). Thumb has a 3px transparent
  border with `background-clip: padding-box`, so it looks inset, and fully rounded.
- Track is always transparent. No track background, no border.
- Corner (where horizontal and vertical meet) is transparent.
- Thumb is visible at rest at reduced opacity and darkens on hover. Never hidden
  on desktop, so users can always see that content scrolls.

### 13.5 Scroll containers
- The main region of AppShell is the only page-level scroll container.
- Inside components, scrolling is allowed only in these places: Select menu,
  Table body, Code block, Drawer and Sheet content, Dialog body on short screens,
  and Carousel.
- Every scroll container inside a Dialog, Sheet, Popover, or Drawer uses
  `overscroll-behavior: contain`, so scrolling the panel doesn't scroll the page.
- Scroll containers never nest more than one level deep.

### 13.6 Anti-patterns
- Native white scrollbars on dark surfaces
- Scrollbars hidden entirely on desktop
- Thick (15px+) default scrollbars inside components
- Colored or gradient scrollbar thumbs
- Nested scroll areas inside scroll areas