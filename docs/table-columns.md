# Table columns

The Core package’s `docs/guides/table-columns.md` covers column declarations, resize keys,
fitting rules and content measurement. The adapter uses native colgroups and cells with
Bootstrap’s table styling. See [collection presentation](collections.md) for the scroll
target, summaries and server rendering.

<a id="selection-allocation"></a>

`docs/api/backend/collections.md#useuitablesizing` in Core describes the selection allocation.

## Creation row

The final native body row contains the creation action and a preview aligned to the existing
column tracks. Core’s
`docs/api/backend/collections.md#table-creation-row-and-useuitableaddrow` describes the
shared creation action and its position relative to supporting footers.
