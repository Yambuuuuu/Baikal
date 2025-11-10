<script setup>
defineProps({
  icon: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
})
</script>

<template>
<div class="advantage-item">
  <div class="advantage-icon">
    <img :src="`${icon}`" :alt="title">
    <span class="advantage-title">{{ title }}</span>
  </div>
  <span class="advantage-description">{{ description }}</span>
</div>
</template>

<style scoped lang="stylus">
.advantage-item {
  text-align: center;
  width 285px
  max-width 285px
  justify-self center
  padding 5px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.08)
  transition transform 0.2s, box-shadow 0.2s

  &:hover {
    transform translateY(-4px)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.12)
  }
}

.advantage-icon {
  display: flex;
  flex-direction: column;
  align-items: center;

  img {
    width: 60px;
    height: 60px;
  }
}

.advantage-title {
  font-weight: bold;
  font-size: 18px;
  color: #2464C8;
  margin-bottom 10px
  margin-top 20px
}

.advantage-description {
  color: #686868
  font-weight: 400;
  font-size: 14px;
  line-height: 141%;
  letter-spacing: 3%;
  text-align: center;
}
</style>