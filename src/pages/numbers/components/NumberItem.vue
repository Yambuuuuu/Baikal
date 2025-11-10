<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  amenities: {
    type: Array,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
})
</script>

<template>
<div class="advantages-item">
  <div class="advantages-item-header">
    <img :src="icon" :alt="title">
    <span class="room-title">{{ title }}</span>
  </div>
  <div class="advantages-item-amenities">
    <ul>
      <li v-for="(amenity, index) in amenities" :key="index">{{ amenity }}</li>
    </ul>
  </div>
  <div class="advantages-item-footer">
    <span class="price-label">Стоимость</span>
    <span class="price-value">{{ price }}₽ / сутки</span>
  </div>
</div>
</template>

<style scoped lang="stylus">
.advantages-item {
  border: 3px solid #2F70D9
  border-radius: 16px
  padding: 40px 30px
  display: flex
  flex-direction: column
  align-items: center
  width: 285px
  min-width: 285px
  max-width: 285px
  background: white
  height 570px
  box-sizing: border-box
  flex-shrink: 0
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.08)
  transition transform 0.2s, box-shadow 0.2s

  &:hover {
    transform translateY(-4px)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.12)
  }
}

.advantages-item-header {
  display: flex
  flex-direction: column
  align-items: center
  margin-bottom: 30px
  
  .room-title {
    font-size: 20px
    font-weight: 700
    color: #2464C8
    text-align: center
    margin-top 20px
  }
}

.advantages-item-amenities {
  width: 100%
  flex: 1
  color #686868
  
  ul {
    list-style: none
    padding: 0
    margin: 0
    
    li {
      position: relative
      padding-left: 20px
      margin-bottom: 15px
      font-size: 16px
      color: #333
      
      &::before {
        content: ''
        position: absolute
        left: 0
        top: 50%
        transform: translateY(-50%)
        width: 8px
        height: 8px
        background: #333
        border-radius: 50%
      }
    }
  }
}

.advantages-item-footer {
  display: flex
  flex-direction: column
  align-items: center
  margin-top: 30px
  width: 100%
  gap 10px
  
  .price-label {
    font-family: var(--font-lora);
    color #2F70D9
    font-weight: 700;
    font-size: 16px;
    line-height: 100%;
    letter-spacing: 3%;

  }
  
  .price-value {
    font-size: 24px
    color: #E53935
    font-weight: 700
  }
}
</style>