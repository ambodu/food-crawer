<template>
  <view class="restaurant-card" @click="handleClick">
    <view class="restaurant-info">
      <text class="restaurant-name">{{ restaurant.name }}</text>
      <text class="restaurant-name-en">{{ restaurant.nameEn }}</text>
      <view class="tags">
        <text class="tag" v-for="(cuisine, index) in restaurant.cuisine" :key="index">
          {{ cuisine }}
        </text>
      </view>
      <view class="restaurant-meta">
        <text class="price">💰 {{ restaurant.priceRange }}</text>
        <text class="video-count">🎬 {{ restaurant.videoCount }}个视频</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'RestaurantCard',
  props: {
    restaurant: {
      type: Object,
      required: true
    }
  },
  methods: {
    handleClick() {
      this.$emit('click', this.restaurant)
    }
  }
}
</script>

<style scoped>
.restaurant-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.restaurant-name {
  display: block;
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 5rpx;
}

.restaurant-name-en {
  display: block;
  font-size: 24rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.tags {
  display: flex;
  gap: 10rpx;
  margin-bottom: 10rpx;
  flex-wrap: wrap;
}

.tag {
  background: #FFF0F0;
  color: #FF6B6B;
  padding: 5rpx 15rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.restaurant-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  font-size: 26rpx;
  color: #FF6B6B;
  font-weight: bold;
}

.video-count {
  font-size: 24rpx;
  color: #999;
}
</style>
