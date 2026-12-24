<script setup lang="ts">
  import { computed } from 'vue'
  import type { UiCollectionRow } from '@uninterface/uninterface/backend'
  const props = defineProps<{ row: UiCollectionRow }>()
  const checked = computed(() => {
    const { checkState, selected } = props.row.context
    return checkState ? checkState === 'checked' : selected
  })
  function change(event: Event) {
    const input = event.currentTarget as HTMLInputElement
    const { context } = props.row
    const requested = input.checked
    // A refused gesture causes no model change and therefore no Vue patch.
    // Undo native activation now and let the live selection drive the input.
    input.checked = checked.value
    input.indeterminate = context.checkState === 'mixed'
    void context.requestSelected(requested)
  }
</script>
<template>
  <input
    :class="row.radio ? 'radio' : 'check'"
    :type="row.radio ? 'radio' : 'checkbox'"
    :aria-label="row.selectLabel"
    :checked="checked"
    :indeterminate.prop="row.context.checkState === 'mixed'"
    :aria-busy="row.context.selectionPending || undefined"
    :disabled="row.context.selectionPending || !row.context.selectable"
    @change="change"
  />
</template>
