<template>
  <view class="container">
    <view class="restaurant-header">
      <text class="restaurant-name">{{ restaurant.name }}</text>
      <text class="restaurant-name-en">{{ restaurant.nameEn }}</text>
      <view class="tags">
        <text class="tag" v-for="cuisine in restaurant.cuisine" :key="cuisine">
          {{ cuisine }}
        </text>
      </view>
      <text class="price">💰 {{ restaurant.priceRange }}</text>
      <text class="address">📍 {{ restaurant.address }}</text>
    </view>

    <view class="section">
      <text class="section-title">博主探店视频</text>
      <view class="video-list">
        <view class="video-card" @click="playVideo">
          <image class="video-thumb" src="/static/images/video-placeholder.png" mode="aspectFill"></image>
          <view class="video-info">
            <text class="video-title">探店视频标题</text>
            <text class="video-meta">播放量: 50万</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      restaurant: {
        name: '海底捞火锅',
        nameEn: 'Haidilao Hot Pot',
        cuisine: ['火锅'],
        priceRange: '100-200元',
        address: '北京市朝阳区三里屯'
      }
    }
  },
  methods: {
    playVideo() {
      uni.navigateTo({
        url: '/pages/video/player'
      })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 20rpx;
}

.restaurant-header {
  background: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
}

.restaurant-name {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
}

.restaurant-name-en {
  display: block;
  font-size: 28rpx;
  color: #999;
  margin-bottom: 15rpx;
}

.tags {
  display: flex;
  gap: 10rpx;
  margin-bottom: 15rpx;
}

.tag {
  background: #FFF0F0;
  color: #FF6B6B;
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
}

.price, .address {
  display: block;
  font-size: 26rpx;
  color: #666;
  margin-bottom: 10rpx;
}

.section {
  background: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
}

.section-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.video-card {
  display: flex;
  gap: 20rpx;
}

.video-thumb {
  width: 200rpx;
  height: 120rpx;
  border-radius: 8rpx;
}

.video-info {
  flex: 1;
}

.video-title {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 10rpx;
}

.video-meta {
  font-size: 24rpx;
  color: #999;
}
</style>
