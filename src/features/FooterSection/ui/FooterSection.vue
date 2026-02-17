<script setup lang="ts">
import type { FooterSectionModel } from '../model/FooterSectionModel'

defineProps<FooterSectionModel>()
</script>

<template>
  <div class="footer-section">
    <span class="footer-section__title">
      <slot name="title">
        {{ title }}
      </slot>
    </span>

    <ul class="footer-section__list">
      <li
        v-for="{ title: childTitle, href } in children"
        :key="childTitle"
        class="footer-section__list-item"
      >
        <tapir-button :href>{{ childTitle }}</tapir-button>
      </li>
    </ul>
  </div>
</template>
<style lang="scss">
.footer-section {
  display: flex;
  flex-direction: column;
  gap: 14px;

  &__title {
    color: $dark;
  }

  &__list {
    all: unset;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__list-item {
    all: unset;

    .tapir-button {
      color: $white;
    }
  }
}
</style>
