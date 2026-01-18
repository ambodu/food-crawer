<template>
  <view class="blogger-card" @click="handleClick">
    <view class="blogger-avatar">
      <text class="avatar-placeholder">👨‍🍳</text>
    </view>
    <view class="blogger-info">
      <text class="blogger-name">{{ blogger.name }}</text>
      <text class="blogger-fans">粉丝: {{ formatNumber(blogger.fans) }}</text>
      <text class="blogger-videos">{{ blogger.videos }}个探店视频</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'BloggerCard',
  props: {
    blogger: {
      type: Object,
      required: true
    }
  },
  methods: {
    formatNumber(num) {
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万'
      }
      return num
    },
    handleClick() {
      this.$emit('click', this.blogger)
    }
  }
}
</script>

<style scoped>
.blogger-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.blogger-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #FF6B6B 0%, #FF8C42 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
  flex-shrink: 0;
}

.avatar-placeholder {
  font-size: 50rpx;
}

.blogger-info {
  flex: 1;
}

.blogger-name {
  display: block;
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.blogger-fans {
  display: block;
  font-size: 24rpx;
  color: #FF6B6B;
  margin-bottom: 5rpx;
}

.blogger-videos {
  display: block;
  font-size: 24rpx;
  color: #999;
}
</style>
