<script>
import {defineComponent} from "vue";
import ReviewItem from "@/pages/reviews/components/ReviewItem.vue";
import { useStore } from "@/store/anyone.js";

export default defineComponent({
  components: {ReviewItem},
  setup() {
    const store = useStore()
    
    return {
      reviews: store.reviews
    }
  }
})
</script>

<template>
<div class="reviews">
  <div class="container">
    <img src="/svg/Ваши%20отзывы.svg" alt="">
    <div class="reviews-inner">
      <ReviewItem 
        v-for="review in reviews" 
        :key="review.id" 
        :review="review"
      />
    </div>
  </div>
</div>
</template>

<style lang="stylus">
.reviews
  padding 40px 0

.reviews-inner
  display grid
  grid-template-columns repeat(auto-fill, minmax(280px, 1fr))
  gap 24px
  margin-top 80px
  
  @media (max-width: 768px)
    grid-template-columns 1fr
</style>