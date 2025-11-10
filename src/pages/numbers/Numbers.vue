<script>
import {defineComponent} from "vue";
import { useStore } from "@/store/anyone.js";
import NumberItem from "@/pages/numbers/components/NumberItem.vue";

export default defineComponent({
  components: {NumberItem},
  setup() {
    const store = useStore();
    return {
      rooms: store.rooms
    }
  }
})
</script>

<template>
<div class="numbers">
  <div class="container">
    <div class="numbers-inner">
      <img class="numbers-inner-title" src="/svg/Заголовок.svg" alt="">
      <div class="numbers-content">
        <img class="numbers-photo-first" src="/svg/Мальчик.svg" alt="">
        <NumberItem
          v-for="room in rooms"
          :key="room.id"
          :title="room.title"
          :icon="room.icon"
          :amenities="room.amenities"
          :price="room.price"
        />
        <img class="numbers-photo-second" src="/svg/Девочка.svg" alt="">
      </div>
    </div>
  </div>
</div>
</template>

<style lang="stylus">
.numbers {
  display flex
  align-items center
  padding 50px 0
  width 100%

  &-photo {

    &-first {
      width 285px
      height 408px
    }

    &-second {
      width 285px
      height 412px
    }
  }

  &-inner {
    display flex
    gap 30px
    width 100%
    flex-direction column

    &-title {
      width 357px
      height 64px
      margin-bottom 80px
    }
  }

  &-content {
    display flex
    gap 30px
    justify-content center
    width 100%
    align-items center
    margin 0 auto
  }
}
</style>