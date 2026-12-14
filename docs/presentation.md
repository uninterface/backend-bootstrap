# Bootstrap 6 presentation and native integration

[Application setup](setup.md) · [Customization](customization.md) · [Documentation
index](README.md)

<a id="shared-appearance-and-text-editing"></a>

## Document baseline

Importing the backend stylesheet applies the full Bootstrap stylesheet, including its
document-wide reset and typography. See [setup](setup.md) for the pinned Bootstrap 6 alpha
and runtime integration.

See [native HTML](native-html.md), [font delivery](typography.md), and [color
mode](setup.md#color-mode) for document-wide effects.

### Native text presentation

Muted text uses `--bs-fg-2`.

<a id="content-wrapping-in-narrow-regions"></a>

### Content insets

Ordinary content and the horizontal navbar share `--bs-spacer-5`. See the Core package’s
`docs/guides/layout-framing.md#horizontal-text-wrapping` for wrapping behavior.

<a id="native-presentation"></a>
<a id="checkbox-field-presentation"></a>
<a id="spacing-between-fields"></a>
<a id="default-validation-feedback-strategy"></a>
<a id="default-required-marker"></a>

## Fields and controls

The native checkbox places its label and help beside the control. Visible errors replace
help by default. Required labels show a danger-colored suffix asterisk.

See [strategy support](strategies.md#field-presentation) for selectable field and label
treatments, and [native editors and files](reviewed-components.md) for temporal and file
input behavior.

<a id="button-color-and-treatment"></a>
<a id="button-presentation-preferences"></a>
<a id="neutral-buttons"></a>
<a id="loading-presentation"></a>
<a id="button-announcement-containment"></a>
<a id="theme-color-vocabulary"></a>

### Buttons

`UiButtonGroup` uses the native `.btn-group` and `.btn-group-vertical` classes. Supply a localized `aria-label` for the group. Its buttons keep independent focus, loading and activation. Both orientations support mixed actions and toggles. The group owns button widths and scrolls locally if its contents exceed the available width.

`UiToggleButton` uses a Bootstrap outline button and its native `.active` state. The application controls the value, so leave the Bootstrap JavaScript toggle plugin off this button. Read-only indicators keep their state visible and skip Tab navigation.

On icon-only actions and toggles, Bootstrap’s `.spinner-border` replaces the artwork in
the center of the button. The button keeps its dimensions.

Buttons default to secondary and filled. Filled, outline, soft, and text use `btn-solid`,
`btn-outline`, `btn-subtle`, and `btn-text`. Neutral uses native neutral tokens at rest and
the toolkit’s semantic hover treatment. [Accent type
setup](setup.md#initialize-the-application) covers the supported accent extension.

<a id="input-styled-controls"></a>

### Shared input frames

Frames and number steppers share Bootstrap’s form-adornment surface, field sizes, and focus
tokens.

[Native theme setup](customization.md)

## Cards and hierarchy

Cards use Bootstrap’s card structure and cap background for band headers and footers. Role
borders use `--bs-<role>-border`, including accent. Muted footer text uses `--bs-fg-2` and
`--bs-font-size-sm`.

See `docs/guides/cards.md` in Core for the portable card profile.

<a id="linear-layouts"></a>
<a id="regions-application-surface-and-content"></a>
<a id="layout-separators"></a>
<a id="region-framing"></a>
<a id="compound-control-baseline-alignment"></a>
<a id="avatars"></a>

## Layout and navigation

Region dividers and raised edges use Bootstrap border and shadow tokens. Raised edge shadows
use CSS size container queries.

See `docs/guides/layout-framing.md` and `docs/guides/field-alignment.md` in the Core package
for region behavior and baseline alignment.

<a id="native-menu-integration"></a>
<a id="vertical-navbar-adaptation"></a>
<a id="context-menus-during-window-resizing"></a>

### Navigation

[Navigation](navigation.md) covers native active ancestry, icons, and side navbars. Keep the
Menu instance on Uninterface-owned elements under the adapter’s control. [Single-selection
behavior](selection-feedback-panels.md#single-selection) covers the composite picker.

<a id="focus-presentation"></a>
<a id="context-menu-host-focus"></a>
<a id="reusable-focus-presentation"></a>
<a id="focus-after-revealing-a-collapsible"></a>

### Focus

For a theme outline on custom targets and context-menu hosts, see
`docs/api/functions/useUiFocusPresentation.md` in the Core package. See [tabs and
collapsibles](selection-feedback-panels.md#tabs-and-collapsibles) for focus in revealed
content.

When opening a collapsible to focus an editor, expand it and request focus
after Vue updates. The adapter waits for the native reveal when needed.

<a id="inline-table-alignment"></a>
<a id="suggestion-popup-arrow-policy"></a>
<a id="infinite-table-continuation"></a>
<a id="infinite-continuation-content"></a>
<a id="progress-bars"></a>
<a id="inline-trees"></a>

## Other component defaults

Table cells use Bootstrap’s middle alignment token for inline controls. Suggestion menus use
an arrowless template. [Popup customization](customization.md#suggestion-popup-arrow-review)
describes the difference from general popovers. Inline trees use list groups and native
checkboxes.

[Native continuation](collections.md#continuation-status) · [Progress](progress.md)

## Verification and limits

Use the [testing guide](testing.md) to verify the adapter with your application’s layout and
theme. The [capability manifest](../capabilities.json) lists declared support. See [contract
adaptations](contract-adaptations.md) for additional native differences.

### Known primary-button contrast limitation

The filled primary button measured **3.63:1** with Bootstrap
6.0.0-alpha.1’s stock colors. That falls below WCAG AA’s 4.5:1 threshold
for normal text. Hover and pressed treatments, including outline variants,
can also fall below the threshold. To darken the primary background, add
this rule after the backend stylesheet.

```css
:root,
:host {
  --bs-primary-bg: var(--bs-blue-600);
}
```

This changes every use of the primary background token. Verify filled and
outline button states and other affected components in your application theme.
