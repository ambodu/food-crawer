<template>
  <!-- YouTube风格大卡片 -->
  <view class="post-card" @click="onClick">
    <!-- 封面图区域 (16:9比例) -->
    <view class="cover-wrapper">
      <image
        class="cover-image"
        :src="post.cover_image || '/static/placeholder.png'"
        mode="aspectFill"
      />
      <!-- 时长标签 -->
      <view class="duration-tag" v-if="post.duration">
        <text class="duration-text">{{ post.duration }}</text>
      </view>
    </view>

    <!-- 卡片内容 -->
    <view class="card-content">
      <!-- UP主信息行 -->
      <view class="blogger-row">
        <image
          class="blogger-avatar"
          :src="post.blogger && post.blogger.avatar || '/static/avatar-default.png'"
          mode="aspectFill"
        />
        <view class="blogger-meta">
          <text class="blogger-name">{{ post.blogger && post.blogger.name || '未知UP主' }}</text>
          <text class="publish-date">{{ formatDate(post.publish_date) }}</text>
        </view>
      </view>

      <!-- 视频标题 (2行) -->
      <text class="video-title">{{ post.title }}</text>

      <!-- 店铺信息行 -->
      <view class="shop-row" v-if="post.shop">
        <text class="shop-name">{{ post.shop.name }}</text>
        <text class="separator">|</text>
        <text class="shop-price" v-if="post.shop.price_per_person">
          ¥{{ post.shop.price_per_person }}/人
        </text>
        <text class="separator">|</text>
        <text class="shop-city">{{ post.shop.city }}</text>
      </view>

      <!-- 互动数据行 -->
      <view class="stats-row">
        <view class="stat-item">
          <text class="stat-icon">▶</text>
          <text class="stat-text">{{ formatNumber(post.views) }}</text>
        </view>
        <view class="stat-item" v-if="post.comments">
          <text class="stat-icon">💬</text>
          <text class="stat-text">{{ formatNumber(post.comments) }}</text>
        </view>
        <view class="stat-item" v-if="post.likes">
          <text class="stat-icon">👍</text>
          <text class="stat-text">{{ formatNumber(post.likes) }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'PostCard',
  props: {
    post: {
      type: Object,
      required: true
    }
  },
  methods: {
    onClick() {
      this.$emit('click', this.post)
    },
    formatNumber(num) {
      if (!num) return '0'
      if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万'
      }
      return num.toString()
    },
    formatDate(dateStr) {
      if (!dateStr) return ''
      const date = new Date(dateStr)
      const year = date.getFullYear().toString().slice(2)
      const month = (date.getMonth() + 1).toString().padStart(2, '0')
      const day = date.getDate().toString().padStart(2, '0')
      return `${year}年${month}月${day}日`
    }
  }
}
</script>

<style scoped>
.post-card {
  background: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
  margin-bottom: 32rpx;
  transition: all 0.3s ease;
}

.post-card:active {
  transform: scale(0.98);
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

/* 封面区域 - 16:9比例 400rpx高度 */
.cover-wrapper {
  position: relative;
  width: 100%;
  height: 400rpx;
  background: #f0f0f0;
}

.cover-image {
  width: 100%;
  height: 100%;
}

/* 时长标签 */
.duration-tag {
  position: absolute;
  bottom: 16rpx;
  right: 16rpx;
  background: rgba(0, 0, 0, 0.8);
  padding: 6rpx 12rpx;
  border-radius: 6rpx;
}

.duration-text {
  color: #fff;
  font-size: 22rpx;
  font-weight: 500;
}

/* 卡片内容区 */
.card-content {
  padding: 24rpx;
}

/* UP主信息行 */
.blogger-row {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-bottom: 20rpx;
}

.blogger-avatar {
  width: 64rpx;
  height: 64rpx;
  border-radius: 50%;
  background: #eee;
  flex-shrink: 0;
}

.blogger-meta {
  display: flex;
  flex-direction: column;
  gap: 6rpx;
  flex: 1;
}

.blogger-name {
  font-size: 26rpx;
  color: #333;
  font-weight: 500;
}

.publish-date {
  font-size: 22rpx;
  color: #999;
}

/* 视频标题 */
.video-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #111;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 16rpx;
}

/* 店铺信息行 */
.shop-row {
  display: flex;
  align-items: center;
  gap: 12rpx;
  margin-bottom: 16rpx;
  padding: 12rpx 16rpx;
  background: #f8f9fa;
  border-radius: 8rpx;
}

.shop-name {
  font-size: 24rpx;
  color: #333;
  font-weight: 500;
}

.separator {
  font-size: 22rpx;
  color: #ddd;
}

.shop-price {
  font-size: 24rpx;
  color: #ff4757;
  font-weight: 600;
}

.shop-city {
  font-size: 24rpx;
  color: #666;
}

/* 互动数据行 */
.stats-row {
  display: flex;
  align-items: center;
  gap: 32rpx;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.stat-icon {
  font-size: 24rpx;
  opacity: 0.6;
}

.stat-text {
  font-size: 24rpx;
  color: #666;
}
</style>
