# Collection presentation

This page describes native presentation and integration limits. For supported list and table
capabilities, see the [manifest](../capabilities.json). Column geometry and creation-row
placement are in [table columns](table-columns.md).

This adapter provides `list.view.v3`, `table.view.v3` and `collection.view.v3`.
Flat lists, tables and cards default to checkboxes for Single selection.
Use `single-selection-indicator="radio"` to retain the choice on a repeat
press. A separate Single table selection column has a visually hidden
heading. Only Multiple offers a bulk checkbox.

<a id="business-summaries-and-action-variants"></a>

## Shared collection presentation

Use `docs/guides/collection-views.md` in the installed Core package for shared behavior,
and `docs/api/backend/collections.md` for the view contract.

## Pagination

Bootstrap supplies its native pagination and form controls for the select and jumper. Labels
share a row with their controls.

<a id="space-aware-footer-allocation"></a>

## Collection footer

The footer puts information at logical start and uses an end-aligned size, navigation and
jumper group when space permits. Bootstrap’s native pagination supplies the controls and
visual affordances.

## Compact jumper and validation feedback

The inline jumper uses Bootstrap form controls and a positioned native validation-tooltip
treatment.

See `docs/api/components/UiPaginatorJumper.md` in Core for the shared feedback strategy.

## Height and scrolling

The named collection viewport owns overflow. The sticky native thead uses Bootstrap’s table
background tokens.

## Empty presentation

Empty presentation uses Bootstrap layout utilities.

<a id="read-failure-placement"></a>

## Continuation status

A spanning row in the Bootstrap table body hosts continuation. Pending and complete messages
use `--bs-fg-3`. See `docs/guides/collection-views.md#infinite-continuation-content` in Core
for slots and retry.

<a id="table-sort-priority"></a>

## Header sorting

Semantic header buttons use native table typography and Bootstrap Icons for direction. The
adapter projects the shared sort priority into the header.

## Header filtering

Header filtering uses the Bootstrap-themed popover. The body interaction lock leaves a
filter trigger and open filter usable while a query loads. See
`docs/guides/column-filtering.md` in Core for setup, applied state and query ownership.

<a id="collection-header"></a>
<a id="shared-filter-editors"></a>
<a id="built-in-filter-presentations"></a>
<a id="reusable-query-panels"></a>
<a id="sort-priority-header-layout-and-badge-editors"></a>

## Collection header and query controls

The Core package’s `docs/guides/collection-header.md` and
`docs/guides/collection-panels.md` cover responsive headers and query controls.

## Header keyboard order

The resize separator follows the actual native header buttons in focus order.

<a id="direct-sort-badge-reordering"></a>

## Criterion badges

Criterion badges preserve the native close control. See Core’s
`docs/api/backend/collection-presentation.md#useuicollectionbadgereorder` for the reorder
contract.

## Card-grid width preferences

Cards use a 20rem preferred minimum and a 25rem maximum by default. To change those defaults
with application CSS, set `--ui-collection-card-default-min` and
`--ui-collection-card-default-max` on `.bootstrap-collection-cards` after the backend
stylesheet. Keep the bounds positive and ordered. See
`docs/guides/collection-views.md#card-grid-width-preferences` in Core for per-collection
options and single-column stretching.

## Summary layout and bounded scrolling

The sticky footer retains Bootstrap’s native table-cell background and table theme
configuration.

## Server rendering and hydration

The basic table renders supplied headers, rows, draft editor content, declared summaries and
the accessible name. Matching client state hydrates those nodes. Native Menu, Combobox,
Collapse and Datepicker initialize after browser mount or popup activation, so ordinary
server imports need no DOM shim.

Verify creation, continuation and responsive combinations separately.

<a id="editable-collection-focus"></a>

See Core’s `docs/guides/collection-editors.md` for editable collection focus.

## Hierarchical collections

Use a Core tree binding with `UiTree`, `UiTreeTable` or `UiTreeCollectionView`.
This adapter provides `tree.inline.v2`, `tree.table.v1` and `tree.collection.v1`.
A tree table renders Core's visible rows in a table with a disclosure button
in the hierarchy cell. Tab reaches controls in document order. On the inline
tree use the arrow keys to browse, Space to select and Enter to invoke the
label. A separate disclosure remains available when the label activates a
business action. Use the actions slot for interactive commands.

The Bootstrap table groups the chevron button, selection control and name in the
indented hierarchy cell. The bulk check shares the heading in Multiple.
List group rows place descriptions below the name. The vertical ellipsis
at the logical end opens a popover or modal.

Bootstrap uses its `radio` class for single selection in trees and tree
tables. The `check` class supplies checkbox indicators.
Use `single-selection-indicator="checkbox"` to allow clearing a single
choice by pressing it again. Flat lists and tables default to checkboxes.

Expansion, loading and selection follow the shared control. Supply one
hierarchy column, or designate a hierarchy field in the collection view.
The collection view falls back to its title field. The other layouts are
`tree`, `tree-inline`, `tree-popover` and `tree-modal`. A change of layout
can unmount an editor. Keep drafts in the business component by record key.
Tree pagination is outside this API. For flat cursor pages the existing
paginator borrows the routes computed by Core's `list.control.v2`.

## Manual ordering and sort priority

This adapter provides `collection.reorder.v1`. It attaches the same six-dot grip to list items, card and file entries, table rows, vertical sort rules and the list-group tree item. In trees and tree tables, the node label beside the grip also starts a drag. The optional move menu uses this adapter’s button and menu controls. Set `menu: true` to group it with row actions. For files, use `move-menu`. An accent line previews an insertion gap. A tinted node denotes a transfer into that parent.

Manual ordering is off by default. Set `reorder` on the collection and supply the application’s move policy. File sequences use `v-model:files` and a mode. A multi-sort panel includes the grip and move menu when two or more criteria are active. See `docs/guides/collection-reordering.md` in Core for keyboard commands, touch gestures and source requirements.
