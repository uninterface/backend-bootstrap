# Floating launchers, docking and resizing

Use [application setup](setup.md). The installed Core guide `docs/guides/floating-panels.md`
covers composition, safe-area positioning, docking, and resize behavior.

## Native integration

The launcher and panel use Bootstrap Drawer and button styling. The bounded drawer body uses
block flow so content-sized layouts retain their height.

## Application customization

Use [native theme customization](customization.md) for the surface. The installed Core
floating-panels guide covers changing launcher clearance.

## Limits and verification

Use [native tests](testing.md) to check this adapter. Core’s floating-panels guide covers
viewport bounds and shared acceptance.

## Drawer boundary and depth

The docking frame uses `--bs-border-color` and `--bs-drawer-box-shadow`, falling back to
`--bs-box-shadow`. Surface and allocation motion share `--bs-transition-timing-overlay`.
Keep easing and duration overrides coordinated so the drawer edge stays aligned.
