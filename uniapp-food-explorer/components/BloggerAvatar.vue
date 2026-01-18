<template>
  <!-- UP主头像组件 - 用于首页筛选 -->
  <view
    class="blogger-avatar-item"
    :class="{ active: isActive }"
    @click="onClick"
  >
    <view class="avatar-wrapper" :class="{ active: isActive }">
      <image
        v-if="blogger"
        class="avatar-image"
        :src="blogger.avatar || '/static/avatar-default.png'"
        mode="aspectFill"
      />
      <text v-else class="avatar-all">全部</text>
    </view>
    <text class="avatar-name" :class="{ active: isActive }">
      {{ blogger ? blogger.name : '全部UP' }}
    </text>
    <text class="avatar-fans" v-if="blogger">
      {{ formatFans(blogger.bilibili_fans) }}
    </text>
  </view>
</template>

<script>
export default {
  name: 'BloggerAvatar',
  props: {
    blogger: {
      type: Object,
      default: null // null 表示"全部"选项
    },
    isActive: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    onClick() {
      this.$emit('click', this.blogger)
    },
    formatFans(fans) {
      if (!fans) return ''
      if (fans >= 10000) {
        return Math.floor(fans / 10000) + '万粉丝'
      }
      return fans + '粉丝'
    }
  }
}
</script>

<style scoped>
.blogger-avatar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10rpx 16rpx;
  min-width: 120rpx;
}

.avatar-wrapper {
  width: 90rpx;
  height: 90rpx;
  border-radius: 50%;
  overflow: hidden;
  border: 4rpx solid transparent;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.avatar-wrapper.active {
  border-color: #ff6b6b;
}

.avatar-image {
  width: 100%;
  height: 100%;
}

.avatar-all {
  font-size: 24rpx;
  color: #666;
}

.avatar-name {
  font-size: 22rpx;
  color: #666;
  margin-top: 8rpx;
  max-width: 120rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: center;
}

.avatar-name.active {
  color: #ff6b6b;
  font-weight: bold;
}

.avatar-fans {
  font-size: 18rpx;
  color: #999;
  margin-top: 4rpx;
}
</style>
