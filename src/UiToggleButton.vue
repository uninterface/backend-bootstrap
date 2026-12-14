<script setup lang="ts">
  import { UiButtonHost } from '@uninterface/uninterface/backend'
  import { ref } from 'vue'
  import {
    useUiZView,
    useUiToggleButtonPresentation,
    type UiToggleButtonViewProps,
  } from '@uninterface/uninterface/backend'
  import { useControlSize } from './controlSize'
  import { focusBootstrapTarget as focusUiTarget } from './focusTarget'

  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiToggleButtonViewProps>()
  defineEmits<{ request: [next: boolean] }>()
  useUiZView()
  const { targetAttrs, width } = useUiToggleButtonPresentation(props)
  const controlSize = useControlSize('UiButton')
  const element = ref<HTMLButtonElement>()
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => element.value,
        () => props.readonly || props.disabled,
      ),
  })
</script>
<template>
  <UiButtonHost
    :status="loading ? loadingLabel : ''"
    status-class="visually-hidden bootstrap-button-status"
    class="bootstrap-button-host"
    :data-ui-button-width="width()"
    :data-ui-control-frame="frame?.owner"
  >
    <button
      ref="element"
      v-bind="targetAttrs()"
      :aria-pressed="pressed"
      @click="$emit('request', !pressed)"
      type="button"
      class="bootstrap-control-focus bootstrap-toggle-button btn-outline"
      :class="[
        controlSize,
        'theme-' + (pressed ? (color ?? 'primary') : 'secondary'),
        { active: pressed, 'btn-icon': iconOnly },
      ]"
    >
      <span
        v-if="loading"
        class="spinner-border"
        aria-hidden="true"
      ></span>
      <span
        v-if="$slots.icon"
        class="bootstrap-button-icon"
        aria-hidden="true"
      >
        <slot name="icon" />
      </span>
      <span
        class="bootstrap-button-label"
        :class="{ 'visually-hidden bootstrap-button-label-hidden': iconOnly }"
      >
        <slot />
      </span>
    </button>
  </UiButtonHost>
</template>
