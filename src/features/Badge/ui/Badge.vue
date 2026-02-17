<script setup lang="ts"></script>

<template>
  <div class="badge">
    <slot></slot>
  </div>
</template>
<style lang="scss">
.badge {
  display: flex;
  width: fit-content;
  align-items: center;
  justify-self: center;
  background-color: $black;
  color: $white;
  box-shadow: 0px 4px 4px 0px #0000001f;
  padding: 4px;
}
</style>
