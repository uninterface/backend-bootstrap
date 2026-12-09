<a id="component-presentation"></a>

# Native editor and file presentation

The installed Core package’s `docs/guides/temporal-inputs.md` and `docs/guides/files.md`
cover shared editing and upload behavior.

## Temporal editors

Date and datetime editors use a leading Bootstrap Datepicker trigger. Time edits inline
with localized text. Bounded date ranges use one native multiple-ranged calendar. Its first
click stays inside the picker until a complete range is chosen. The range mode menu uses
Bootstrap Menu.

## Suggestions and native controls

Tooltip and Popover JavaScript is initialized on browser use. Server imports require no DOM
shim. Suggestions use native Popover positioning and a menu-style surface, with the
external editor keeping focus.

## Concise upload states

UiFileInput shows the native Browse control. Its browser-owned wording follows browser
language. The upload area instead uses a Bootstrap-styled chooser button over a hidden
input. Its boundary uses form-control styling and native focus tokens.

## Image-only preview

Images use native img and a contained broken-image glyph.

<a id="upload-minimum-size-audit"></a>

## Upload size checks

The upload region needs at least 12rem inline and 10rem block. Compact / regular / large
use 10rem / 10rem / 16rem block sizes. Use Core’s files guide for placement and acceptance.

## Transfer failure and retry presentation

Transfer failures use `--bs-danger-fg`. The native action spacing stays in use in both the
bounded upload region and its standalone progress view.

## Native integration safeguards

Tooltip and Popover initialization runs on browser use. [Application setup](setup.md) and
[popup customization](customization.md#suggestion-popup-arrow-review) cover the integration
and arrow treatment.
