<script>
import {defineComponent, ref, onMounted} from "vue";
import ButtonComponent from "@/components/UI/ButtonComponent.vue";

export default defineComponent({
  components: {ButtonComponent},
  setup() {
    const animated = ref(false);

    onMounted(() => {
      setTimeout(() => {
        animated.value = true;
      }, 100);
    });

    return {
      animated
    };
  }
})
</script>

<template>
<div class="home">
  <div class="container">
    <div class="home-inner">
      <div class="home-left" :class="{ 'slide-in-left': animated }">
        <img class="home-left-logo" src="/svg/main-logo.svg" alt="">
        <span class="home-left-text">Гостиница "Байкал" предлагает комфортабельное размещение на берегу священного озера.
          Уютные номера, традиционная кухня и незабываемые виды на жемчужину Сибири ждут вас круглый год.
        </span>
        <ButtonComponent>Забронировать</ButtonComponent>
      </div>
      <div class="home-right" :class="{ 'slide-in-right': animated }">
        <img class="home-right-img" src="/images/main-photo.png" alt="">
      </div>
    </div>
  </div>
</div>
</template>

<style lang="stylus">
.home {
  display flex
  flex-direction column
  overflow hidden

  &-inner {
    display flex
    justify-content space-between
    gap 30px

    +below(1400px) {
      flex-direction column
    }
  }

  &-left {
    display flex
    flex-direction column
    margin auto
    gap 40px
    opacity 0
    transform translateX(-100px)
    transition all 0.8s ease-out

    +below(1400px) {
      margin-top 20px
    }

    &.slide-in-left {
      opacity 1
      transform translateX(0)
    }

    &-logo {
      width 450px
      height 105px

      +below(1400px) {
        width 250px
        height 55px
      }
    }

    &-text {
      color #686868
      font-size 16px
    }
  }

  &-right {
    opacity 0
    transform translateX(100px)
    transition all 0.8s ease-out

    &-img {
      +below(1400px) {
        object-fit contain
        height 500px
        width 400px
      }
    }

    &.slide-in-right {
      opacity 1
      transform translateX(0)
    }
  }
}
</style>