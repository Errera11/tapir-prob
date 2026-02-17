<script setup lang="ts"></script>

<template>
  <div class="app-layout">
    <tapir-header />
    <main class="app-layout__main">
      <slot />
    </main>
    <tapir-footer />
  </div>
</template>

<style lang="scss">
.app-layout {
  display: flex;
  flex-direction: column;
  height: 100%;

  &__main {
    flex: 1 0 calc(100% - var(--header-height));
    margin-top: var(--header-height);
  }
}
</style>
