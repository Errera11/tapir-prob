<script setup lang="ts">
import { useProductListInfiniteQuery } from '~/entities/product/api/product-api'

const { data, fetchNextPage, hasNextPage, isFetching, isError, suspense } =
  useProductListInfiniteQuery()

const productList = computed(() => (data.value?.pages ?? []).map(({ products }) => products).flat())

onServerPrefetch(async () => {
  await suspense()
})
</script>
<template>
  <section class="product-list">
    <h2 class="product-list__title">{{ $t('catalog') }}</h2>

    <div class="product-list__products">
      <product v-for="product in productList" :key="product.id" v-bind="product" />
    </div>

    <div class="product-list__more-button">
      <div v-if="isError">{{ $t('error') }}</div>
      <span v-if="isFetching">{{ $t('loading') }}</span>
      <tapir-button v-else-if="hasNextPage" variant="bordered" :on-click="fetchNextPage">
        {{ $t('showMore') }}</tapir-button
      >
    </div>
  </section>
</template>
<style lang="scss">
.product-list {
  display: flex;
  flex-direction: column;

  &__title {
    margin: 20px 0 40px 0;
    align-self: center;

    @include media-tablet {
      margin: 100px 0 110px 0;
    }
  }

  &__products {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, var(--product-width)));
    grid-auto-rows: var(--product-height);
    gap: 20px;
    justify-content: center;

    @include media-tablet {
      grid-template-columns: repeat(4, minmax(0, var(--product-width)));
      gap: 40px;
    }
  }

  &__more-button {
    align-self: center;
    padding: 40px 0;

    @include media-tablet {
      margin: 110px 0 100px 0;
    }
  }
}
</style>
