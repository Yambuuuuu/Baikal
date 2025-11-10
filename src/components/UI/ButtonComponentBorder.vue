<script setup>

</script>

<template>
<button class="button-border">
  <span class="button-border-text">
    <slot></slot>
  </span>
</button>
</template>

<style lang="stylus">
.button-border {
  border #2F70D9 2px solid
  background none
  padding 8px 20px
  min-height 30px
  width 210px
  border-radius 5px
  cursor pointer

  &:hover {
    border #2353A2 2px solid
    transition 0.5s
  }

  &-text {
    color #2F70D9
    font-size 18px
    font-weight: 600;
    line-height: 100%;
    letter-spacing: 3%;
  }
}
</style>