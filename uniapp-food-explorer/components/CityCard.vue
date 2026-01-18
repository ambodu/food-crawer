<template>
  <view class="city-card" @click="handleClick">
    <text class="city-icon">{{ city.icon }}</text>
    <text class="city-name">{{ city.name }}</text>
    <text class="city-name-en">{{ city.nameEn }}</text>
    <text class="city-count">{{ city.count }}家餐厅</text>
  </view>
</template>

<script>
export default {
  name: 'CityCard',
  props: {
    city: {
      type: Object,
      required: true
    }
  },
  methods: {
    handleClick() {
      this.$emit('click', this.city)
    }
  }
}
</script>

<style scoped>
.city-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  text-align: center;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.city-icon {
  display: block;
  font-size: 60rpx;
  margin-bottom: 10rpx;
}

.city-name {
  display: block;
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 5rpx;
}

.city-name-en {
  display: block;
  font-size: 22rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.city-count {
  display: block;
  font-size: 24rpx;
  color: #FF6B6B;
}
</style>
