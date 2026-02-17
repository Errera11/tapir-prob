<script setup lang="ts">
const links = [
  {
    title: $t('forMale'),
    link: AppRoutes.forMale
  },
  {
    title: $t('forFemale'),
    link: AppRoutes.forMale
  },
  {
    title: $t('catalog'),
    link: AppRoutes.catalog
  },
  {
    title: $t('delivery'),
    link: AppRoutes.delivery
  },
  {
    title: $t('blog'),
    link: AppRoutes.blog
  },
  {
    title: $t('about'),
    link: AppRoutes.about
  }
]
</script>

<template>
  <div class="header-box">
    <tapir-button v-for="{ title, link } in links" :key="title" :href="link">{{
      title
    }}</tapir-button>
  </div>
</template>

<style lang="scss">
.header-box {
  padding: 10px 24px;
  display: none;
  align-items: center;
  gap: 40px;
  background-color: $grey;
  backdrop-filter: blur(20px);

  @include media-tablet {
    display: flex;
  }
}
</style>
