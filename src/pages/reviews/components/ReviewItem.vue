<script setup>
defineProps({
  review: {
    type: Object,
    required: true
  }
})
</script>

<template>
<div class="review-item">
  <div class="review-header">
    <div class="review-avatar">
      <img src="/svg/Frame%2016.svg" alt="">
    </div>
    <span class="review-name">{{ review.name }}</span>
  </div>
  <div class="review-content">
    <p class="review-text">{{ review.text }}</p>
  </div>
  <div class="review-date">
    <span>{{ review.dateFrom }} — {{ review.dateTo }}</span>
  </div>
</div>
</template>

<style scoped lang="stylus">
.review-item
  background white
  border-radius 12px
  padding 24px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.08)
  display flex
  flex-direction column
  gap 16px
  transition transform 0.2s, box-shadow 0.2s
  border 1px solid #DEDEDE
  
  &:hover
    transform translateY(-4px)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.12)

.review-header
  display flex
  flex-direction column
  align-items center
  gap 12px

.review-name
  font-size 18px
  font-weight 600
  color #007BFF
  text-align center

.review-content
  flex 1

.review-text
  font-size 14px
  line-height 1.6
  color #333
  text-align left
  margin 0

.review-date
  text-align center
  font-size 13px
  color #999
  padding-top 8px
  border-top 1px solid #f0f0f0
</style>