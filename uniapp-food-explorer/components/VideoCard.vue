<template>
  <view class="video-card" @click="handleClick">
    <image class="video-thumb" :src="video.pic" mode="aspectFill"></image>
    <view class="video-duration">{{ video.duration }}</view>
    <view class="video-info">
      <text class="video-title">{{ video.title }}</text>
      <view class="video-meta">
        <text class="meta-item">👁️ {{ formatPlayCount(video.playCount) }}</text>
        <text class="meta-item">💬 {{ video.commentCount }}</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'VideoCard',
  props: {
    video: {
      type: Object,
      required: true
    }
  },
  methods: {
    formatPlayCount(count) {
      if (count >= 10000) {
        return (count / 10000).toFixed(1) + '万'
      }
      return count
    },
    handleClick() {
      this.$emit('click', this.video)
    }
  }
}
</script>

<style scoped>
.video-card {
  background: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
}

.video-thumb {
  width: 100%;
  height: 400rpx;
  position: relative;
}

.video-duration {
  position: absolute;
  bottom: 10rpx;
  right: 10rpx;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  padding: 4rpx 12rpx;
  border-radius: 4rpx;
  font-size: 22rpx;
}

.video-info {
  padding: 20rpx;
}

.video-title {
  display: block;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 10rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.video-meta {
  display: flex;
  gap: 20rpx;
}

.meta-item {
  font-size: 24rpx;
  color: #999;
}
</style>
