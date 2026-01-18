<template>
  <view class="container">
    <view class="blogger-header">
      <view class="blogger-avatar">
        <text class="avatar-placeholder">👨‍🍳</text>
      </view>
      <text class="blogger-name">{{ blogger.name }}</text>
      <text class="blogger-fans">粉丝: {{ formatNumber(blogger.fans) }}</text>
    </view>

    <view class="section">
      <text class="section-title">探店视频</text>
      <view class="video-list">
        <view class="video-card" @click="playVideo">
          <image class="video-thumb" src="/static/images/video-placeholder.png" mode="aspectFill"></image>
          <text class="video-title">探店视频标题</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      blogger: {
        name: '密子君',
        fans: 1500000,
        videos: 81
      }
    }
  },
  methods: {
    formatNumber(num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万'
      }
      return num
    },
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

.blogger-header {
  background: #fff;
  padding: 40rpx;
  border-radius: 16rpx;
  text-align: center;
  margin-bottom: 20rpx;
}

.blogger-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8C42 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20rpx;
}

.avatar-placeholder {
  font-size: 60rpx;
}

.blogger-name {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
}

.blogger-fans {
  display: block;
  font-size: 26rpx;
  color: #FF6B6B;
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
  margin-bottom: 20rpx;
}

.video-thumb {
  width: 100%;
  height: 400rpx;
  border-radius: 8rpx;
  margin-bottom: 10rpx;
}

.video-title {
  display: block;
  font-size: 28rpx;
  color: #333;
}
</style>
