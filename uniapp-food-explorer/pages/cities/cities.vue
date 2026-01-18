<template>
  <view class="container">
    <view class="city-list">
      <view
        class="city-item"
        v-for="city in cities"
        :key="city.name"
        @click="goToRestaurants(city)"
      >
        <view class="city-icon">{{ city.icon }}</view>
        <view class="city-info">
          <text class="city-name">{{ city.name }}</text>
          <text class="city-name-en">{{ city.nameEn }}</text>
        </view>
        <view class="city-count">
          <text class="count-number">{{ city.count }}</text>
          <text class="count-text">家餐厅</text>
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
      cities: []
    }
  },
  onLoad() {
    this.loadCities()
  },
  methods: {
    loadCities() {
      this.cities = mockData.cities
    },
    goToRestaurants(city) {
      uni.navigateTo({
        url: `/pages/restaurants/list?city=${city.name}`
      })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20rpx;
}

.city-list {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.city-item {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.city-icon {
  font-size: 60rpx;
  margin-right: 20rpx;
}

.city-info {
  flex: 1;
}

.city-name {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 5rpx;
}

.city-name-en {
  display: block;
  font-size: 24rpx;
  color: #999;
}

.city-count {
  text-align: right;
}

.count-number {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #FF6B6B;
}

.count-text {
  display: block;
  font-size: 22rpx;
  color: #999;
}
</style>
