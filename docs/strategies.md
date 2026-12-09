<a id="verification"></a>

# Presentation strategies

Use `docs/guides/strategies.md` in the installed Core package for shared values, agreement
and scope.

## Control size

Editors map −2 and −1 to sm, 0 to ordinary, and 1 and 2 to lg. Buttons map −2 to xs, then
sm, ordinary and lg, with 2 also using lg. Checkboxes use `check-sm` and `check-lg`. The
base badge serves 0, with compact at negative levels and `badge-lg` at positive levels.

## Field presentation

Ordinary and grouped labels support above and both beside alignments through Bootstrap
horizontal forms. Unqualified beside resolves to beside-far. Floating uses native
text/select treatment. Checkbox and group requests fall back to ordinary placement.
Required annotations use a danger suffix. Errors replace help by default. Tooltips use
Bootstrap’s invalid-tooltip styling.

### Checkable-control labels

The native adjacent checkbox/switch label remains unless the separated presentation places
it in the outer label area.

## Layout density

Compact, ordinary and spacious use `--bs-spacer-2`, `--bs-spacer-7` and `--bs-spacer-9`.
See `docs/guides/layout-density.md` in Core for application composition.

<a id="hierarchy"></a>

## Card presentation

See [native card treatment](presentation.md#cards-and-hierarchy) and Core’s
`docs/guides/cards.md` for hierarchy and customization.

## Button width

Full-width actions stretch the native button and its host.

## Docked drawer motion

See the [native drawer guide](floating-panels.md#drawer-boundary-and-depth) and Core’s
`docs/guides/floating-panels.md`.
