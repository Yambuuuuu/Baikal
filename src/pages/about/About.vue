<script>
import {defineComponent} from "vue";
import ButtonComponent from "@/components/UI/ButtonComponent.vue";

export default defineComponent({
  components: {ButtonComponent}
})


</script>

<template>
  <div class="about">
    <div class="container">
      <div class="about-inner">
        <img class="about-left-logo" src="/svg/about-hotel.svg" alt="">
        <div class="about-inner-items">
          <div class="about-left">
          <span class="about-left-text">Гостиница "Байкал" — современный отель с безупречным сервисом и панорамными видами на величественное озеро.
            Идеальное место для отдыха, где сибирское гостеприимство сочетается с европейским уровнем комфорта.
            Просторные номера, ресторан с блюдами региональной кухни и близость к природным достопримечательностям делают "Байкал" отличным выбором как для туристов, так и для деловых путешественников.
          </span>
          </div>
          <div class="about-right">
            <img src="/images/about-photo.png" alt="">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="stylus">
.about {
  display flex
  flex-direction column

  &-inner {
    display flex
    flex-direction column

    &-items {
      display flex
      justify-content space-between
      gap 30px
    }
  }

  &-left {
    display flex
    flex-direction column
    margin auto
    gap 40px

    &-text {
      color #686868
      font-size 16px
    }

    &-logo {
      width 330px
      height 65px
      margin 40px 0 80px 0
    }
  }

  &-right {
  }
}
</style>