<template>
  <view class="container">
    <view class="video-wrapper">
      <video
        class="video-player"
        src=""
        controls
        show-center-play-btn
        enable-progress-gesture
      ></video>
    </view>

    <view class="video-info">
      <text class="video-title">探店视频标题</text>
      <view class="video-meta">
        <text class="meta-item">👁️ 50万播放</text>
        <text class="meta-item">💬 1234评论</text>
      </view>
      <view class="blogger-info">
        <text class="blogger-name">👨‍🍳 密子君</text>
      </view>
    </view>

    <view class="action-bar">
      <button class="btn-primary" @click="openBilibili">在B站观看</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      videoUrl: ''
    }
  },
  methods: {
    openBilibili() {
      uni.showToast({
        title: '跳转到B站',
        icon: 'none'
      })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 0;
}

.video-wrapper {
  width: 100%;
  background: #000;
}

.video-player {
  width: 100%;
  height: 450rpx;
}

.video-info {
  padding: 30rpx;
  background: #fff;
}

.video-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
}

.video-meta {
  display: flex;
  gap: 30rpx;
  margin-bottom: 15rpx;
}

.meta-item {
  font-size: 24rpx;
  color: #999;
}

.blogger-name {
  font-size: 26rpx;
  color: #FF6B6B;
}

.action-bar {
  padding: 30rpx;
}

.btn-primary {
  background: #FF6B6B;
  color: #fff;
  border-radius: 8rpx;
  font-size: 28rpx;
}
</style>
