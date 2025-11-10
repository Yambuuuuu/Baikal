<script setup>

</script>

<template>
<button class="button">
  <span class="button-text">
    <slot></slot>
  </span>
</button>
</template>

<style lang="stylus">
.button {
  background #D95845
  border none
  padding 8px 28px
  min-height 30px
  border-radius 5px
  width 210px
  cursor pointer

  &:hover {
    background #BE4634
    transition 0.5s
  }

  &-text {
    color white
    font-size 18px
    font-weight: 600;
    line-height: 100%;
    letter-spacing: 3%;
  }
}
</style>