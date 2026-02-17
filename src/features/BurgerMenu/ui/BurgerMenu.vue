<template>
  <div class="burger-menu">
    <burger-menu-button />
  </div>
</template>
<style lang="scss">
.burger-menu {
  display: block;

  @include media-tablet {
    display: none;
  }
}
</style>
