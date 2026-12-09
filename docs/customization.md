# Customize the Bootstrap backend

[Documentation index](README.md) · [Application setup](setup.md)

This adapter uses Bootstrap 6.0.0-alpha.1. Use its native CSS tokens; Bootstrap 5
recipes may refer to different variables, classes or Sass configuration.
Component defaults and the recommended font stack follow Bootstrap.

## One application stylesheet

Create `src/ui.theme.css`:

```css
@import '@uninterface/backend/style.css';

:root {
  --uninterface-font-family: system-ui, sans-serif;
  --bs-spacer-5: 1.25rem;
}
```

Replace the direct backend stylesheet import in `src/main.ts` with
`import './ui.theme.css'`. Leave application initialization unchanged. Import
core's stylesheet separately if using core styling utilities.

The example changes document typography and the shared spacing token for
ordinary content padding and the horizontal navbar's inline padding. Compact
content uses `--bs-spacer-3`. Spacious content and ordinary layout peer
separation use `--bs-spacer-7`. Keep these three content inset values positive
and in ascending order. See [default font delivery](#default-font-delivery) for the font setup guide.

## Colors and other native tokens

The pinned Bootstrap CSS exposes tokens for semantic colors, typography,
spacing, radii, shadows, focus and component details. Supply application overrides
after the backend import. Preserve complete state treatments: a role has more
than a base color, including foreground, background and focus-related values.
Changing only `--bs-primary-base` is not a promise that every primary treatment
has a coordinated replacement palette.

Inspect the installed `bootstrap/dist/css/bootstrap.css` and `bootstrap/scss`
for this alpha's definitions. The adapter maps Uninterface's theme roles to native
`theme-*` treatments and filled/outline/neutral/soft/text/icon to native button presentations. Recoloring a
role does not change its semantic meaning or action behavior. The
[presentation reference](presentation.md) describes the native contrast limitation
and optional higher-contrast customization; it is not applied automatically.

## Limits

The package imports compiled Bootstrap CSS. Although Bootstrap supports Sass
customization, this adapter does not currently export a separate integration-only
stylesheet for replacing that compiled build. Importing a second complete custom
Bootstrap build creates overlapping rules and is not the documented path. CSS
token overrides are the supported simple route; Sass configuration alone cannot
alter the already-compiled imported stylesheet.

Shared color-mode setup owns or inherits native `data-bs-theme` selection;
application token overrides can target light and dark selectors. There is no
application-wide density configuration or arbitrary runtime theme-switching API.
Private adapter classes are implementation details, not stable theme selectors.

## Verify a customized presentation

Use `docs/guides/testing.md` in Core for shared acceptance and [native testing](testing.md) for local commands.

Use the adapter settings documented above at application setup.

## Portable card hierarchy customization

For a portable card profile, use
`docs/guides/cards.md#customize-hierarchy-once-reuse-it-across-backends` in Core. [Native
card treatment](presentation.md#cards-and-hierarchy)

## Default font delivery

See [typography and fonts](typography.md) for the native stack, optional web
fonts, and licenses. Use `docs/guides/typography.md` in Core for font overrides.

## Shared input frame coverage

The adapter’s [native input-frame treatment](presentation.md#shared-input-frames) uses the
theme inputs above. Core’s `docs/guides/input-frames.md` covers composition.

Bootstrap 6 form-control/form-adorn and form-ghost provide the surface and editors. A div
replaces the single-input label container so multiple named inputs and buttons are valid.
Disabled and invalid focus states use native --bs-control-* and --bs-*-focus-ring tokens.
Sizes use native form-control-sm/lg.

## Drawers and popovers

See [native drawer integration](floating-panels.md#native-integration) and Core’s
`docs/guides/drawers-and-popovers.md` for the shared surface behavior.

Popover surfaces supply Bootstrap's native `popover show` presentation, including its opacity and entry fade. Browser dialog/manual-popover open state controls actual visibility; the `show` class alone does not indicate an open Uninterface session. Preserve this mapping when customizing: removing `show` leaves the native surface transparent. Verify opacity as well as display, placement and focus at ordinary/narrow widths and with reduced motion.

Popover footers reuse the native `.popover-body` padding/color treatment, including application overrides of `--bs-popover-body-padding-x` and `--bs-popover-body-padding-y`. Drawer footers use `.drawer-footer` and the drawer surface tokens. These footers stay outside the body scrollport; do not rely on dialog-only variables to inset a popover or drawer. Verify wrapped actions remain inside those insets.

Popover arrows use Bootstrap’s native `.popover-arrow`, automatic side selectors and surface/header tokens. Their final attachment follows flips and viewport clamping. The decorative arrow alone retains physical border-color orientation in RTL; content direction is unchanged. Header-facing fill is adapted across the internal content wrapper. No public arrow prop is needed.

## Suggestion popup arrow review

UiSuggestions uses native Popover positioning with a menu-styled template that omits the Popover arrow. This composition needs a contextual fidelity review: native Popover supplies an arrow, while native Menu does not. The general UiPopover, ordinary native tooltips and calendar popovers retain arrow presentation. Do not infer that every menu needs a pointer from the positioning engine alone.
