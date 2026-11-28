<script setup lang="ts">
  import {
    uiAvatarImageProps,
    useUiZView,
    type UiAvatarViewProps,
  } from '@uninterface/uninterface/backend'
  defineProps<UiAvatarViewProps>()
  useUiZView()

  const sizes = {
    '-2': 'avatar-xs',
    '-1': 'avatar-sm',
    '0': undefined,
    '1': 'avatar-lg',
    '2': 'avatar-xl',
  } as const
</script>

<template>
  <span
    class="bootstrap-avatar"
    :style="size ? { width: size, height: size } : undefined"
  >
    <span
      class="avatar bootstrap-avatar-surface"
      :class="[
        sizes[sizeStep],
        { 'bootstrap-avatar-square': shape === 'square' },
      ]"
      :style="size ? { width: '100%', height: '100%' } : undefined"
    >
      <img
        v-if="image"
        :key="image.key"
        v-show="image.visible"
        class="bootstrap-avatar-image"
        v-bind="uiAvatarImageProps(image)"
        :style="{ objectFit: fit }"
        alt=""
      />
      <span
        v-if="!image?.visible"
        class="bootstrap-avatar-fallback"
        aria-hidden="true"
      >
        <slot name="fallback">
          <svg
            class="bootstrap-avatar-glyph"
            viewBox="0 0 24 24"
            fill="currentColor"
            focusable="false"
          >
            <path
              d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8m0 10c4 0 8 2 8 4v2H4v-2c0-2 4-4 8-4Z"
            />
          </svg>
        </slot>
      </span>
    </span>
  </span>
</template>

<style scoped>
  .bootstrap-avatar {
    display: inline-flex;
    flex: none;
    vertical-align: middle;
  }
  .bootstrap-avatar-surface {
    position: relative;
    flex: none;
    overflow: hidden;
    /* Bootstrap derives avatar text from its size token. Size the box
       independently so the native text scale stays intact. */
    width: 3.25em;
    height: 3.25em;
    text-transform: none;
  }
  .bootstrap-avatar-square {
    --bs-avatar-border-radius: var(--bs-border-radius);
  }
  .bootstrap-avatar-image,
  .bootstrap-avatar-fallback {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .bootstrap-avatar-fallback {
    display: grid;
    place-items: center;
    line-height: 1;
  }

  .bootstrap-avatar-glyph {
    width: 1em;
    height: 1em;
  }
</style>
