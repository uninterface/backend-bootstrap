<script setup lang="ts">
  import type { UiCollectionRow } from '@uninterface/uninterface/backend'
  import TableRowCheck from './TableRowCheck.vue'
  import ExpandIcon from './icons/expand.vue'
  import CollapseIcon from './icons/collapse.vue'
  defineProps<{
    selectionRow?: UiCollectionRow
    depth: number
    label: string
    expanded: boolean
    branch: boolean
    disabled: boolean
    current: boolean
    busy: boolean
  }>()
  defineEmits<{ toggle: [] }>()
</script>
<template>
  <div
    data-ui-move-node
    class="bootstrap-tree-cell"
    :style="{ '--bootstrap-tree-level': depth - 1 }"
    :aria-current="current || undefined"
    :aria-busy="busy || undefined"
  >
    <button
      v-if="branch"
      data-ui-tree-disclosure
      :aria-expanded="expanded"
      :aria-label="label"
      :disabled="disabled"
      @click.stop="$emit('toggle')"
      type="button"
      class="btn-text btn-icon bootstrap-control-focus"
    >
      <component
        :is="expanded ? CollapseIcon : ExpandIcon"
        aria-hidden="true"
      />
    </button>
    <span
      v-else
      class="bootstrap-tree-branch-space"
    >
      <span class="visually-hidden">{{ label }}</span>
    </span>
    <TableRowCheck
      v-if="selectionRow"
      :row="selectionRow"
    />
    <slot />
  </div>
</template>
