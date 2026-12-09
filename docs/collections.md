# Collection presentation

This page describes native presentation and integration limits. For supported list and table
capabilities, see the [manifest](../capabilities.json). Column geometry and creation-row
placement are in [table columns](table-columns.md).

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
