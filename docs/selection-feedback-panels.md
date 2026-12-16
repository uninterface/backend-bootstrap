# Selection, feedback and panels

<a id="single-selection"></a>

## Single-select display slots

Bootstrap 6 Combobox/Menu renders a button trigger and floating listbox on desktop and
mobile. Display slots fill native option and trigger content.

## Multiple selection

Bootstrap Combobox uses a one-row selected summary and an inset native close button for
clearing. Long summaries truncate while the popup exposes the individual choices. See
`docs/guides/multiple-selection.md` in the installed Core package for composition and
clearing rules.

## Inline feedback and record details

Badges use the native base treatment by default and for filled. Soft and outline use
Bootstrap badge utilities. Counts use native badge styling. Core’s
`docs/guides/feedback-and-details.md` covers badge, notice and record-detail semantics.

## Tabs and collapsibles

Horizontal bars use native tabs. Vertical bars use native vertical pills. Collapsibles use
Bootstrap 6’s details/summary accordion treatment. See `docs/guides/panels.md` in Core for
expansion, lifetime and focus.

## Collapsible color

An explicit color themes the expanded header and border. The collapsed header retains its
native color.

<a id="notice-dismissal-and-presentation"></a>

## Notice presentation

Default and soft retain the native alert. Filled uses theme background and contrast tokens.
Outline retains a native border and transparent surface. The close affordance uses
`btn-close`. See `docs/guides/feedback-and-details.md#controlled-dismissal` in Core for
dismissal.

### Notice action alignment

Set `--bootstrap-notice-action-inset` on `.bootstrap-notice-actions` if application button
padding changes the notice alignment.

<a id="toast-and-notification-focus"></a>

## Toast and notification targets

Both targets support `feedback.floating.v2`. The viewport follows the active
managed modal in the application by default. A managed dialog or native
popover opened inside a delivery delays transfer to a newer modal for the
whole target. If the host closes first, the target and its open interaction
return together to the previous modal or page. A covering modal alone does
not pause expiry. Set `presentation: 'local'` at target creation to keep the
original overlay destination. In both modes the creating scope owns the
deliveries and their lifetime.

Both deliveries use native Toast motion. A toast uses a compact body and adjacent close
button. A notification keeps the native header/body separation. Bootstrap focus-ring tokens
style the complete surface. Core’s `docs/guides/toasts-and-notifications.md` covers
delivery configuration, focus and timer policy.

## Scrolling content and focus clearance

Bootstrap uses native focus tokens, with inward indicators in unpadded scrolling scopes.
See `docs/guides/scrolling-content.md` in Core for scroll ownership.

## Verification and limits

Use [backend testing](testing.md) for native checks. Verify the rendered appearance with
your application’s theme and locale.
