<script setup lang="ts"></script>

<template>
  <section class="index-page default-layout">
    <div class="index-page__content">
      <h1>{{ $t('testTask') }}</h1>
      <TapirButton variant="warning" :href="AppRoutes.catalog">{{ $t('toCatalog') }}</TapirButton>
    </div>
  </section>
</template>
<style lang="scss">
.index-page {
  height: 100%;
  display: flex;
  align-items: center;

  &__content {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }
}
</style>
