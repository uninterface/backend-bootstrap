# Native HTML content defaults

Core’s `docs/guides/native-html.md` defines the shared element set, wrapping and ownership.
The adapter declares `native.content.v1`.

## Setup and ownership

Load the stylesheet from [backend setup](setup.md). The document baseline applies to
ordinary content and teleported surfaces.

Bootstrap Reboot owns heading scale, prose rhythm, list markers, link/keyboard/code
treatments, annotations and thematic rules. The adapter adds long-text/preformatted wrapping
within the native `reboot` layer. Native palettes, emphasis, font sizing and focus remain
intact.

## Customization and limits

Use the [native theme inputs](customization.md) and the [supplied font set](typography.md).

## Verification

Use the installed Core guide’s `docs/guides/native-html.md#observable-acceptance` with your
application theme.
