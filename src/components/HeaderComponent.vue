<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import ButtonComponentBorder from "@/components/UI/ButtonComponentBorder.vue";

const route = useRoute();
const animated = ref(false);

onMounted(() => {
  setTimeout(() => {
    animated.value = true;
  }, 100);
});
</script>

<template>
<div class="header-nav" :class="{ 'slide-in-top': animated }">
  <div class="container">
    <div class="header-nav-inner">
      <router-link to="/">
        <div class="header-nav-logo">
          <img class="header-nav-logo-item" src="/svg/logo-header.svg" alt="">
        </div>
      </router-link>
      <div class="header-nav-content">
        <router-link
            to="/"
            class="header-nav-item"
            :class="{'header-nav-item--active': route.name === 'home' }"
        >
          Главная
          <img class="header-nav-item-icon" v-if="route.name === 'home'" src="/svg/surf.svg" alt="">
        </router-link>
        <router-link
            to="/about"
            class="header-nav-item"
            :class="{'header-nav-item--active': route.name === 'about' }"
        >
          О гостинице
          <img class="header-nav-item-icon" v-if="route.name === 'about'" src="/svg/surf.svg" alt="">
        </router-link>
        <router-link
            to="/advantages"
            class="header-nav-item"
            :class="{'header-nav-item--active': route.name === 'advantages' }"
        >
          Преимущества
          <img class="header-nav-item-icon" v-if="route.name === 'advantages'" src="/svg/surf.svg" alt="">
        </router-link>
        <router-link
            class="header-nav-item"
            to="/numbers"
            :class="{'header-nav-item--active': route.name === 'numbers' }"
        >
          Номера
          <img class="header-nav-item-icon" v-if="route.name === 'numbers'" src="/svg/surf.svg" alt="">
        </router-link>
        <router-link
            to="/reviews"
            class="header-nav-item"
            :class="{'header-nav-item--active': route.name === 'reviews' }"
        >
          Отзывы
          <img class="header-nav-item-icon" v-if="route.name === 'reviews'" src="/svg/surf.svg" alt="">
        </router-link>
        <ButtonComponentBorder>Обратный звонок</ButtonComponentBorder>
      </div>
    </div>
  </div>
</div>
</template>

<style lang="stylus">
.header-nav {
  display flex
  width 100%
  opacity 0
  transform translateY(-50px)
  transition all 0.8s ease-out


  &.slide-in-top {
    opacity 1
    transform translateY(0)
  }

  &-inner {
    display flex
    justify-content space-between
    width 100%
    align-items center
    padding 30px 0

    +below(800px) {
      justify-content flex-start
      align-items flex-start
      padding 15px 0
    }

    +below(1400px) {
      flex-direction column
    }
  }

  &-content {
    display flex
    gap 30px
    align-items center

    +below(800px) {
      flex-direction column
      align-items flex-start
    }
  }

  &-item {
    display flex
    font-size: 18px;
    line-height: 100%;
    letter-spacing: 3%;
    position relative

    &--active {
      font-weight: 800;
      font-size: 18px;
      line-height: 100%;
      letter-spacing: 3%;
      color #2F70D9
    }

    &-icon {
      position absolute
      top calc(100% + 5px)
      left 50%
      transform translateX(-50%)
      pointer-events none
    }
  }

  &-logo {
    &-item {
      width 160px
      height 40px
      object-fit contain
      margin 0 30px

      +below(800px) {
        margin 0
      }
    }
  }
}
</style>