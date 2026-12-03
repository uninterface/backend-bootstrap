import type { UiBackendIntegration } from '@uninterface/uninterface/backend'
import icons from './icons'
export default {
  colorMode: {
    attribute: 'data-bs-theme',
    light: 'light',
    dark: 'dark',
    default: 'system',
  },
  initialLocale: null,
  locales: {
    resources: { en: null, ar: null, 'zh-Hans': null, 'zh-Hant': null },
    aliases: { zh: 'zh-Hans' },
  },
  icons,
  measurements: {
    'navigation-rail-icon-size': '1rem',
    'navigation-rail-inline-size': '3.25rem',
  },
  create: () => ({}),
} satisfies UiBackendIntegration
