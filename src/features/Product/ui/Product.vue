<script setup lang="ts">
import { formatPrice } from '~/shared/lib/formatPrice'
import type { ProductModel } from '@/entities/product/model/ProductModel'

const { price } = defineProps<ProductModel>()

const priceWithDiscount = computed(() => formatPrice(Math.ceil(price / 2)))
</script>

<template>
  <div class="product">
    <tapir-button class="product__heart-button">
      <heart-icon />
    </tapir-button>

    <div class="product__image-wrapper">
      <img class="product__image" :src="image" alt="Product image" />
    </div>

    <div class="product__subtles">
      <div class="product__price">
        <span class="font-medium">
          {{ `${formatPrice(price)} ${CurrencieSymbolEnum.rub}` }}
        </span>
        <badge>{{ `${priceWithDiscount} ${CurrencieSymbolEnum.rub} × 2` }}</badge>
      </div>

      <div class="product__name font-regular">
        {{ name }}
      </div>
    </div>
  </div>
</template>
<style lang="scss">
.product {
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: space-between;
  max-width: var(--product-width);
  max-height: var(--product-height);

  &__heart-button {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 1;

    @include media-tablet {
      top: 10px;
      right: 10px;
    }
  }

  &__image-wrapper {
    display: flex;
    flex: 1 1 93px;
    position: relative;
    min-width: 0;
    min-height: 0;

    @include media-tablet {
      flex: 1 1 180px;
    }
  }

  &__image {
    object-fit: cover;
    width: 100%;
    height: 100%;
  }

  &__subtles {
    display: flex;
    flex-direction: column;
    gap: 3px;
    flex: 2 0 64px;

    @include media-tablet {
      flex: 1 0 45px;
      gap: 5px;
    }
  }

  &__cur-price {
    font-size: 24px;
  }

  &__price {
    display: flex;
    flex-direction: column;
    gap: 9px;
    align-items: inherit;

    @include media-tablet {
      flex-direction: row;
      gap: 10px;
      align-items: center;
    }
  }

  &__name {
    @include ellipsis;
  }
}
</style>
