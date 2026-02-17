<script setup lang="ts">
import type { TapirButtonModel } from './model/TapirButtonModel'

withDefaults(defineProps<TapirButtonModel>(), {
  variant: 'defualt'
})
</script>

<template>
  <div
    class="tapir-button"
    :class="{
      'tapir-button_default': variant === 'defualt',
      'tapir-button_bordered': variant === 'bordered',
      'tapir-button_warning': variant === 'warning'
    }"
  >
    <NuxtLink v-if="href" class="tapir-button__link" :href>
      <slot></slot>
    </NuxtLink>
    <button v-else class="tapir-button__button" @click="onClick">
      <slot></slot>
    </button>
  </div>
</template>

<style lang="scss">
.tapir-button {
  @extend .font-regular;

  width: fit-content;
  cursor: pointer;

  &__link {
    text-decoration: none;
    color: inherit;
  }

  &__button {
    all: unset;
    cursor: pointer;

    @extend .font-regular;
  }

  &_warning {
    padding: 10px 29px;
    background-color: $red;
    color: $white;
  }

  &_default {
    color: $black;
  }

  &_bordered {
    color: $black;
    padding: 10px 24px;
    border: 1px solid $black;
  }
}
</style>
