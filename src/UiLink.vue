<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiLinkViewProps } from '@uninterface/uninterface/backend'
  defineProps<UiLinkViewProps>()
</script>
<template>
  <a
    :href="href"
    :aria-current="current ? 'page' : undefined"
    :aria-disabled="disabled || undefined"
    :tabindex="disabled ? 0 : undefined"
    :class="unstyled ? 'unstyled-link' : color && `theme-${color}`"
  >
    <slot name="icon" />
    <slot />
  </a>
</template>

<style scoped>
  .unstyled-link {
    display: block;
    color: inherit;
    text-decoration: none;
  }
  .unstyled-link:hover,
  .unstyled-link:active {
    color: inherit;
    text-decoration: none;
  }
  .unstyled-link:focus-visible:has([data-ui-card-link-focus-visible]) {
    outline: none;
  }
  .unstyled-link[aria-disabled='true'] {
    cursor: not-allowed;
  }
</style>
