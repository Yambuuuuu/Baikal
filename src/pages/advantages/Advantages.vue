<script>
import {defineComponent} from "vue";
import AdvantagesComponent from "@/pages/advantages/components/AdvantagesComponent.vue";
import { useStore } from "@/store/anyone.js";

export default defineComponent({
  components: {AdvantagesComponent},
  setup() {
    const store = useStore();
    return {
      advantages: store.advantages
    }
  }
})
</script>

<template>
<div class="advantages">
  <div class="container">
    <div class="advantages-inner">
      <div class="advantages-title">
        <img class="advantages-title-icon" src="/svg/advantages-logo.svg" alt="">
      </div>
      <div class="advantages-items">
        <AdvantagesComponent
            v-for="advantage in advantages"
            :key="advantage.id"
            :icon="advantage.icon"
            :title="advantage.title"
            :description="advantage.description"
        />
      </div>
    </div>
  </div>
</div>
</template>

<style lang="stylus">
.advantages {
  display flex
  flex-direction column
  align-items center
  width 100%

  &-inner {
    display flex
    flex-direction column
    width 100%
  }

  &-items {
    display grid
    grid-template-columns repeat(3, 1fr)
    width 100%
    gap 60px 40px
    justify-items center
    align-items start
  }

  &-title {
    &-icon {
      width 425px
      height 65px
      margin 50px 0 80px
    }
  }
}
</style>