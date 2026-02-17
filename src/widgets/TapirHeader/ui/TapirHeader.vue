<script setup lang="ts"></script>

<template>
  <header class="tapir-header">
    <div class="tapir-header__content default-layout">
      <red-box-icon class="tapir-header__red-box" />

      <div class="tapir-header__box">
        <header-box />
      </div>

      <burger-menu />
    </div>
  </header>
</template>

<style lang="scss">
.tapir-header {
  position: fixed;
  z-index: 9;
  width: 100%;
  backdrop-filter: blur(10px);

  &__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row;
    min-height: var(--header-height);

    @include media-tablet {
      justify-content: center;
    }
  }

  &__box {
    margin: 0 auto;
    position: relative;
    left: -42px;
  }
}
</style>
