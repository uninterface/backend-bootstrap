<script setup lang="ts">
  import {
    UiButtonGroupHost,
    useUiZView,
    type UiButtonGroupViewProps,
  } from '@uninterface/uninterface/backend'

  defineProps<UiButtonGroupViewProps>()
  useUiZView()
</script>
<template>
  <UiButtonGroupHost class="bootstrap-button-group">
    <div
      :class="orientation === 'vertical' ? 'btn-group-vertical' : 'btn-group'"
    >
      <slot />
    </div>
  </UiButtonGroupHost>
</template>
