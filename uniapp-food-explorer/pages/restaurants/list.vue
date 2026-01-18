<template>
  <view class="container">
    <view class="filter-bar">
      <text class="filter-title">{{ cityName }} 美食</text>
    </view>

    <view class="restaurant-list">
      <view
        class="restaurant-card"
        v-for="restaurant in restaurants"
        :key="restaurant.id"
        @click="goToDetail(restaurant)"
      >
        <view class="restaurant-info">
          <text class="restaurant-name">{{ restaurant.name }}</text>
          <text class="restaurant-name-en">{{ restaurant.nameEn }}</text>
          <view class="tags">
            <text class="tag" v-for="cuisine in restaurant.cuisine" :key="cuisine">
              {{ cuisine }}
            </text>
          </view>
          <text class="price">{{ restaurant.priceRange }}</text>
        </view>
        <view class="restaurant-meta">
          <text class="video-count">🎬 {{ restaurant.videoCount }}个视频</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import mockData from '@/api/mock.js'

export default {
  data() {
    return {
      cityName: '',
      restaurants: []
    }
  },
  onLoad(options) {
    this.cityName = options.city || '北京'
    this.loadRestaurants()
  },
  methods: {
    loadRestaurants() {
      // Mock数据
      this.restaurants = mockData.restaurants
    },
    goToDetail(restaurant) {
      uni.navigateTo({
        url: `/pages/restaurants/detail?id=${restaurant.id}`
      })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20rpx;
}

.filter-bar {
  background: #fff;
  padding: 20rpx;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
}

.filter-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.restaurant-list {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.restaurant-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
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
}

.tag {
  background: #FFF0F0;
  color: #FF6B6B;
  padding: 5rpx 15rpx;
  border-radius: 20rpx;
  font-size: 22rpx;
}

.price {
  display: block;
  font-size: 26rpx;
  color: #FF6B6B;
  font-weight: bold;
}

.video-count {
  font-size: 24rpx;
  color: #999;
  margin-top: 10rpx;
}
</style>
