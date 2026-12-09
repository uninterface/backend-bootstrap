# Set up the Bootstrap backend

Follow these adapter steps alongside Core’s shared application setup.

## Requirements

This adapter supplies Bootstrap 6.0.0-alpha.1 as a dependency. Use a Vue/Vite project with `@vitejs/plugin-vue`.

## Select Bootstrap

Install the adapter under the name `@uninterface/backend`.

```sh
npm install @uninterface/uninterface@^0.1.0 @uninterface/backend@npm:@uninterface/backend-bootstrap@6.0.0
```

For other releases, select a Core version within the adapter’s peer range.
See [package release](package-release.md) for a source checkout.

For the common Vue steps, use [Core 0.1.0 Getting Started](https://github.com/uninterface/uninterface/blob/v0.1.0/docs/getting-started.md).
After installing, use the version shipped at
`node_modules/@uninterface/uninterface/docs/getting-started.md`.

## Configure Vite

Add `@vitejs/plugin-vue` to the Vite configuration. This adapter needs only the Vue plugin.

## Initialize the application

Continue at **Initialize the application** in the installed Core guide.
Use the typography imports below for this adapter.
The stylesheet includes the full Bootstrap CSS and its global document styles. Use the packaged stylesheet when customizing this adapter.

The integration loads native Bootstrap JavaScript for Uninterface controls in the browser. Keep additional Bootstrap JavaScript instances and validation engines off these controls. See [collection SSR and hydration](collections.md#server-rendering-and-hydration) for server-integration limits.

For TypeScript applications using Bootstrap’s `accent` theme color, add
`import type {} from '@uninterface/backend'` in the application entry to
load the augmentation.

<a id="typography-fonts-first-backend-styles-second"></a>

## Typography

Import this adapter’s native font stack before its backend stylesheet:

```ts
import '@uninterface/backend/font.css'
import '@uninterface/backend/style.css'
```

For CDN or local delivery, use an [optional web font entry](typography.md#default-font-set)
in place of `font.css`. See the [native font stack](typography.md#native-font-stack)
for the family order and application override.

## Check the assembled application

Run the example under **Use semantic components** in the installed Core getting-started
guide.

## Scope and verification

Use the [capability manifest](../capabilities.json) to check application
requirements. See [backend presentation](presentation.md) for limits and
[testing](testing.md) for backend test setup.

## Localization and icons

Bootstrap uses Core messages and resolves the backend locale identifier without a separate native message pack.

### Common icon assets

The adapter bundles Bootstrap Icons. See the [icon license](icon-licenses/Bootstrap-Icons.txt), [Vue wrapper license](icon-licenses/Bootstrap-Icons-Vue.txt), and [asset sources](icon-licenses/SOURCES.md). Use Core’s
`docs/guides/localization-and-icons.md` for application messages and icon
overrides.

## Color mode

The document selector is `data-bs-theme="light"` or `data-bs-theme="dark"`. Use the
`colorMode` option in Core’s `docs/guides/color-mode.md` to manage it. For
SSR, emit the selector for the resolved initial mode before hydration.

## Customize presentation

See [customization](customization.md) for supported overrides and their
limits, [strategy support](strategies.md) for supported presentation
preferences, and [native HTML](native-html.md) for the document baseline.
