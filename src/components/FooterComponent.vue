<script setup>
import ButtonComponent from "@/components/UI/ButtonComponent.vue";
import ButtonComponentBorder from "@/components/UI/ButtonComponentBorder.vue";
import {useRoute} from "vue-router";

const route = useRoute();

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};
</script>

<template>
<div class="footer">
  <div class="container">
    <div class="footer-inner">
      <div class="footer-logo">
        <img src="/svg/logo.svg" alt="">
      </div>
      <div class="footer-navigation">
        <span class="footer-navigation-title">Навигация</span>
        <div class="footer-navigation-items">
            <router-link
                to="/"
                class="footer-navigation-item"
            >
              Главная
            </router-link>
            <router-link
                to="/about"
                class="footer-navigation-item"
            >
              О гостинице
            </router-link>
            <router-link
                to="/advantages"
                class="footer-navigation-item"
            >
              Преимущества
            </router-link>
            <router-link
                class="footer-navigation-item"
                to="/numbers"
            >
              Номера
            </router-link>
            <router-link
                to="/reviews"
                class="footer-navigation-item"
            >
              Отзывы
            </router-link>
        </div>
      </div>
      <div class="footer-connection">
        <span class="footer-navigation-title">Обратная связь</span>
        <ButtonComponent>
          Забронировать
        </ButtonComponent>
        <ButtonComponentBorder>Обратный звонок</ButtonComponentBorder>
      </div>
      <div class="footer-arrow" @click="scrollToTop">
        <img class="footer-arrow-svg" src="/svg/arrow.svg" alt="">
      </div>
      <div class="footer-contacts">
        <span class="footer-navigation-title">Контакты</span>
        <div class="footer-contacts-address">
          <span class="footer-contacts-address-title">Адрес:</span>
          <span class="footer-contacts-address-item">Кайдаловская ул., 37, Чита</span>
        </div>
        <div class="footer-contacts-numbers">
          <span class="footer-contacts-numbers-item">+7 (3022) 217856</span>
          <span class="footer-contacts-numbers-item">+79294830255</span>
        </div>
        <div class="footer-contacts-mess">
          <button class="footer-contacts-mess-btn">
            <img class="footer-contacts-mess-item" src="/svg/Вайбер.svg" alt="">
          </button>
          <button class="footer-contacts-mess-btn">
            <img class="footer-contacts-mess-item" src="/svg/Вотсап.svg" alt="">
          </button>
        </div>
      </div>
    </div>
    <div class="footer-rights">
      <span>© Все права защищены.</span>
    </div>
  </div>
</div>
</template>

<style lang="stylus">
.footer {
  display flex
  background #282828
  flex-direction column
  padding 40px 0 20px
  margin-top 100px

  &-inner {
    display flex
    gap 110px

    +below(1400px) {
      flex-direction column
      gap 10px
      align-items center
      width 100%
    }
  }

  &-navigation {
    display flex
    flex-direction column

    +below(1400px) {
      align-items flex-start
      justify-content flex-start
      width 100%
    }

    &-title {
      color #2F70D9
      margin-bottom 20px !important
      font-size 20px
      font-family 'Lora'
      font-weight 700

      +below(1400px) {
        margin-bottom 10px
      }
    }

    &-items {
      display flex
      flex-direction column
      gap 15px
    }

    &-item {
      color white
      font-size 18px
    }
  }

  &-connection {
    display flex
    flex-direction column
    gap 15 px

    +below(1400px) {
      width 100%
    }
  }

  &-arrow {
    display flex
    margin-top 75px
    height 40px
    cursor pointer

    +below(1400px) {
      margin 20px 0
      align-self flex-start
    }

    &-svg {
      width 40px
      height 40px
    }
  }

  &-contacts {
    display flex
    color white
    flex-direction column
    flex-shrink 0
    gap 15px

    +below(1400px) {
      width 100%
    }

    &-address {
      display flex
      flex-direction column
      gap 5px

      &-title {
        font-size 18px
      }

      &-item {
        font-size 16px
      }
    }

    &-numbers {
      display flex
      flex-direction column
      gap 5px
    }

    &-mess {
      display flex
      gap 10px

      &-item {
        cursor pointer
      }

      &-btn {
        border none
        background none
        width 30px
        height 30px
      }
    }
  }

  &-rights {
    display flex
    color white
    margin-top 30px
    justify-content center
    align-items center
  }
}
</style>