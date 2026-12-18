# Segmented selection

Bootstrap 6 joins native radios and their `btn-check` labels in a button group. By default,
labels use `theme-primary` in all states.

Use `docs/guides/segmented-selection.md` in the installed Core package for composition and
keyboard behavior.

## Segment colors

UiSegmentedSelect requires `input.segmented-select.v2`, which includes
per-item colors. This backend also declares `input.segmented-select.v1`
for applications that explicitly require the earlier contract.

Set `color` on individual entry items using the same theme roles as UiButton.
Omitting `color` has the same effect as specifying `primary` in every state,
including hover and validation.

The role sets the label and outline color. Hover uses the theme's subtle
background, keeping the solid fill distinct for selection. A disabled selected label uses the solid
variant because the disabled outline would otherwise hide the selection.
This includes [accent](setup.md#initialize-the-application). The error border
remains independent.

In forced colors, the checked label has an inset system highlight border.
It remains visible after the native focus ring moves away and when the
checked option is disabled.

<a id="ordinary-field-label-integration"></a>

## Field alignment

The scrollport adds no outer inset. Native disabled and focus treatments remain visible
inside the group.
