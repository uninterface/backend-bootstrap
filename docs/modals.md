# Modal presentation

This adapter requires browser `HTMLDialogElement.showModal()` support. The installed Core
package’s `docs/guides/modals.md` covers width, scrolling, focus and dismissal.
Compare your theme using the [native modal reference](examples/NativeReference.vue).

## Modal surface and action placement

The modal uses Bootstrap 6’s native dialog, title, footer and `btn-close` styling. Focus
starts on the title after opening. Entry and exit use the native transitions, with close
cleanup waiting for exit.

<a id="shared-modal-width"></a>

See `docs/guides/modals.md#responsive-width` in Core for width options.

## Content-owned scrolling

The native body and supporting wrappers shrink within the viewport bounds while the header
and footer remain outside the scrollport. See `docs/api/components/UiModal.md` in Core for
selecting the scroll owner.
