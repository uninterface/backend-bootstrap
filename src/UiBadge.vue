<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import type { UiBadgeViewProps } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  defineProps<UiBadgeViewProps>()
  const controlSize = useControlSize('UiBadge')
</script>
<template>
  <span
    class="badge bootstrap-badge"
    :class="[
      `theme-${color}`,
      controlSize,
      {
        'badge-subtle': variant === 'soft',
        'badge-outline': variant === 'outline',
      },
    ]"
  >
    <slot />
  </span>
</template>

<style scoped>
  /* Bootstrap supplies a larger badge only. Keep the native text size for
     compact badges and reduce their padding and minimum height. */
  .bootstrap-badge.badge-sm {
    --bs-badge-padding-x: 0.5em;
    --bs-badge-padding-y: 0.125em;
    min-height: 1.25rem;
  }
</style>
