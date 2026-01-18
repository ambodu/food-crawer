<template>
  <view class="container">
    <view class="cuisine-grid">
      <view
        class="cuisine-card"
        v-for="cuisine in cuisines"
        :key="cuisine.name"
        @click="goToVideos(cuisine)"
        :style="{ borderColor: cuisine.color }"
      >
        <text class="cuisine-icon">{{ cuisine.icon }}</text>
        <text class="cuisine-name">{{ cuisine.name }}</text>
        <text class="cuisine-name-en">{{ cuisine.nameEn }}</text>
        <text class="cuisine-count">{{ cuisine.count }}个视频</text>
      </view>
    </view>
  </view>
</template>

<script>
import mockData from '@/api/mock.js'

export default {
  data() {
    return {
      cuisines: []
    }
  },
  onLoad() {
    this.loadCuisines()
  },
  methods: {
    loadCuisines() {
      this.cuisines = mockData.cuisines
    },
    goToVideos(cuisine) {
      uni.showToast({
        title: `查看${cuisine.name}视频`,
        icon: 'none'
      })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20rpx;
}

.cuisine-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.cuisine-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  text-align: center;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
  border-left: 4rpx solid;
}

.cuisine-icon {
  display: block;
  font-size: 60rpx;
  margin-bottom: 10rpx;
}

.cuisine-name {
  display: block;
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 5rpx;
}

.cuisine-name-en {
  display: block;
  font-size: 22rpx;
  color: #999;
  margin-bottom: 10rpx;
}

.cuisine-count {
  display: block;
  font-size: 24rpx;
  color: #FF6B6B;
}
</style>
