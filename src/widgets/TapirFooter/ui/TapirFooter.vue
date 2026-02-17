<script setup lang="ts">
import type { FooterSectionModel } from '~/features/FooterSection/model/FooterSectionModel'

const footerSections: FooterSectionModel[] = [
  {
    title: $t('catalog'),
    children: [
      {
        title: $t('allBrands'),
        href: AppRoutes.allBrands
      },
      {
        title: $t('nike'),
        href: AppRoutes.nike
      },
      {
        title: $t('adidas'),
        href: AppRoutes.adidas
      },
      {
        title: $t('puma'),
        href: AppRoutes.puma
      },
      {
        title: $t('nb'),
        href: AppRoutes.nb
      }
    ]
  },
  {
    title: $t('help'),
    children: [
      {
        title: $t('delivery'),
        href: AppRoutes.delivery
      },
      {
        title: $t('orderAndPayment'),
        href: AppRoutes.orderAndPayment
      },
      {
        title: $t('exchangeAndReturn'),
        href: AppRoutes.exchangeAndReturn
      },
      {
        title: $t('faq'),
        href: AppRoutes.faq
      }
    ]
  },
  {
    title: $t('information'),
    children: [
      {
        title: $t('advantages'),
        href: AppRoutes.advantages
      },
      {
        title: $t('guarantee'),
        href: AppRoutes.guaranteeAndSafety
      },
      {
        title: $t('personalOrder'),
        href: AppRoutes.customOrder
      },
      {
        title: $t('discounts'),
        href: AppRoutes.promotions
      }
    ]
  },
  {
    title: $t('company'),
    children: [
      {
        title: $t('about'),
        href: AppRoutes.about
      },
      {
        title: $t('blog'),
        href: AppRoutes.blog
      },
      {
        title: $t('reviews'),
        href: AppRoutes.reviews
      },
      {
        title: $t('contacts'),
        href: AppRoutes.contacts
      }
    ]
  }
]
</script>

<template>
  <footer class="tapir-footer">
    <div class="tapir-footer__sections default-layout">
      <div
        v-for="section in footerSections"
        :key="section.title"
        class="tapir-footer__section-item"
      >
        <footer-section v-bind="section" />
      </div>
    </div>
  </footer>
</template>

<style lang="scss">
.tapir-footer {
  background-color: $black;
  padding: 60px 0;

  &__sections {
    display: flex;
    flex-direction: column;
    gap: 60px;

    @include media-tablet {
      flex-direction: row;
      gap: 20px;
      padding: 100px 0;
    }
  }

  &__section-item {
    flex: 1 0;
  }

  @include media-tablet {
    padding: 100px 0;
  }
}
</style>
