<template>
  <view class="container">
    <!-- 顶部导航 -->
    <view class="nav-bar">
      <view class="nav-back" @click="goBack">
        <text>‹</text>
      </view>
      <text class="nav-title">一顿小程序</text>
      <view class="nav-right">
        <text class="nav-icon">🌙</text>
        <text class="nav-icon">⋯</text>
        <text class="nav-icon">⊙</text>
      </view>
    </view>

    <!-- UP主信息栏 -->
    <view class="blogger-header">
      <view class="blogger-info">
        <image
          class="blogger-avatar"
          :src="blogger && blogger.avatar || '/static/avatar-default.png'"
          mode="aspectFill"
        />
        <view class="blogger-detail">
          <text class="blogger-name">{{ blogger && blogger.name || '加载中...' }}</text>
          <text class="publish-info">{{ formatDate(post && post.publish_date) }} 发布探店视频</text>
        </view>
      </view>
      <view class="share-btn" @click="onShare">
        <text>分享</text>
      </view>
    </view>

    <!-- 视频标题和BV号 -->
    <view class="video-title-section">
      <view class="bv-tag">{{ post && post.bv_id || 'BV...' }}</view>
      <text class="video-title">{{ post && post.title || '加载中...' }}</text>
    </view>

    <!-- 视频播放区域 -->
    <view class="video-wrapper">
      <image
        class="video-cover"
        :src="post && post.cover_image || '/static/placeholder.png'"
        mode="aspectFill"
        @click="playVideo"
      />
      <view class="play-btn" @click="playVideo">
        <text>▶</text>
      </view>
    </view>

    <!-- 店铺信息卡片 -->
    <view class="shop-card" v-if="shop">
      <view class="shop-header">
        <image
          class="shop-logo"
          :src="shop.logo || '/static/shop-default.png'"
          mode="aspectFill"
        />
        <view class="shop-info">
          <text class="shop-name">{{ shop.name }}</text>
          <view class="shop-meta">
            <text class="shop-price" v-if="shop.price_per_person">¥{{ shop.price_per_person }}/人</text>
            <text class="shop-category">{{ shop.category }}</text>
          </view>
          <text class="shop-address">{{ shop.address || shop.city }}</text>
        </view>
        <view class="dianping-btn" v-if="shop.dianping_url" @click="openDianping">
          <text>大众点评</text>
        </view>
      </view>

      <!-- 导航和电话按钮 -->
      <view class="shop-actions">
        <view class="action-btn" @click="openNavigation">
          <text class="action-icon">📍</text>
          <text>导航</text>
        </view>
        <view class="action-btn" @click="callShop" v-if="shop.phone">
          <text class="action-icon">📞</text>
          <text>电话</text>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-actions">
      <view class="action-item" @click="onFavorite">
        <text class="action-icon">☆</text>
        <text>收藏</text>
      </view>
      <view class="action-item" @click="onCheckIn">
        <text class="action-icon">☑</text>
        <text>打卡</text>
      </view>
      <view class="action-item" @click="onFeedback">
        <text class="action-icon">✎</text>
        <text>反馈</text>
        <text class="feedback-hint">店找错? 店倒闭?</text>
      </view>
    </view>
  </view>
</template>

<script>
import api from '@/api/index.js'

export default {
  data() {
    return {
      postId: '',
      post: null,
      blogger: null,
      shop: null,
      loading: true
    }
  },
  onLoad(options) {
    this.postId = options.id
    this.loadPostDetail()
  },
  methods: {
    async loadPostDetail() {
      this.loading = true
      try {
        const res = await api.getPostDetail(this.postId)
        if (res.success) {
          this.post = res.data.post
          this.blogger = res.data.blogger
          this.shop = res.data.shop
        }
      } catch (e) {
        console.error('加载详情失败:', e)
        // 使用mock数据
        this.loadMockData()
      } finally {
        this.loading = false
      }
    },

    loadMockData() {
      this.post = {
        id: this.postId,
        title: '东北18元海鲜锅 这价格是疯了吗?',
        cover_image: '',
        bv_id: 'BV1k8vZBDEKX',
        video_url: 'https://www.bilibili.com/video/BV1k8vZBDEKX',
        publish_date: '2026-01-02',
        likes: 91000
      }
      this.blogger = {
        id: 'b1',
        name: '转生成为毛毛',
        avatar: '',
        bilibili_uid: '567890123'
      }
      this.shop = {
        id: 's1',
        name: '鲜羊涮肉',
        logo: '',
        category: '老北京火锅',
        price_per_person: 37,
        city: '抚顺',
        address: '抚顺 新抚街十一道街10委31组',
        latitude: 41.8674,
        longitude: 123.9570,
        phone: '024-12345678',
        dianping_url: 'https://www.dianping.com/shop/345678'
      }
    },

    formatDate(dateStr) {
      if (!dateStr) return ''
      const date = new Date(dateStr)
      const year = date.getFullYear().toString().slice(2)
      const month = date.getMonth() + 1
      const day = date.getDate()
      return `${year}年${month}月${day}日`
    },

    goBack() {
      uni.navigateBack()
    },

    playVideo() {
      if (this.post && this.post.video_url) {
        // 跳转到B站播放
        uni.setClipboardData({
          data: this.post.video_url,
          success: () => {
            uni.showToast({
              title: '链接已复制，请在浏览器打开',
              icon: 'none'
            })
          }
        })
      }
    },

    openDianping() {
      if (this.shop && this.shop.dianping_url) {
        uni.setClipboardData({
          data: this.shop.dianping_url,
          success: () => {
            uni.showToast({
              title: '大众点评链接已复制',
              icon: 'none'
            })
          }
        })
      }
    },

    openNavigation() {
      if (this.shop && this.shop.latitude && this.shop.longitude) {
        uni.openLocation({
          latitude: this.shop.latitude,
          longitude: this.shop.longitude,
          name: this.shop.name,
          address: this.shop.address || this.shop.city
        })
      } else {
        uni.showToast({ title: '暂无位置信息', icon: 'none' })
      }
    },

    callShop() {
      if (this.shop && this.shop.phone) {
        uni.makePhoneCall({
          phoneNumber: this.shop.phone
        })
      }
    },

    onShare() {
      uni.showToast({ title: '分享功能开发中', icon: 'none' })
    },

    onFavorite() {
      uni.showToast({ title: '已收藏', icon: 'success' })
    },

    onCheckIn() {
      uni.showToast({ title: '打卡成功', icon: 'success' })
    },

    onFeedback() {
      uni.showToast({ title: '反馈功能开发中', icon: 'none' })
    }
  }
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 140rpx;
}

/* 顶部导航 */
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 24rpx;
  background: #fff;
  border-bottom: 1rpx solid #eee;
}

.nav-back {
  font-size: 48rpx;
  color: #333;
  padding: 0 20rpx;
}

.nav-title {
  font-size: 32rpx;
  font-weight: bold;
}

.nav-right {
  display: flex;
  gap: 24rpx;
}

.nav-icon {
  font-size: 36rpx;
  color: #666;
}

/* UP主信息 */
.blogger-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx;
  background: #fff;
  margin-bottom: 16rpx;
}

.blogger-info {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.blogger-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: #eee;
}

.blogger-detail {
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.blogger-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.publish-info {
  font-size: 24rpx;
  color: #999;
}

.share-btn {
  padding: 12rpx 32rpx;
  border: 1rpx solid #ddd;
  border-radius: 30rpx;
  font-size: 26rpx;
  color: #666;
}

/* 视频标题 */
.video-title-section {
  padding: 20rpx 24rpx;
  background: #fff;
}

.bv-tag {
  display: inline-block;
  background: #ffe4c4;
  color: #d4691a;
  font-size: 22rpx;
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
  margin-bottom: 12rpx;
}

.video-title {
  display: block;
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  line-height: 1.5;
}

/* 视频播放器 */
.video-wrapper {
  position: relative;
  width: 100%;
  height: 420rpx;
  background: #000;
}

.video-cover {
  width: 100%;
  height: 100%;
}

.play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100rpx;
  height: 100rpx;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-btn text {
  color: #fff;
  font-size: 48rpx;
  margin-left: 8rpx;
}

/* 店铺卡片 */
.shop-card {
  margin: 16rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.shop-header {
  display: flex;
  align-items: flex-start;
  gap: 16rpx;
}

.shop-logo {
  width: 100rpx;
  height: 100rpx;
  border-radius: 12rpx;
  background: #f5f5f5;
}

.shop-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.shop-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.shop-meta {
  display: flex;
  gap: 16rpx;
  align-items: center;
}

.shop-price {
  font-size: 26rpx;
  color: #ff6b6b;
  font-weight: bold;
}

.shop-category {
  font-size: 24rpx;
  color: #666;
}

.shop-address {
  font-size: 24rpx;
  color: #999;
}

.dianping-btn {
  padding: 8rpx 20rpx;
  border: 2rpx solid #ff6b35;
  border-radius: 8rpx;
  font-size: 24rpx;
  color: #ff6b35;
}

.shop-actions {
  display: flex;
  gap: 20rpx;
  margin-top: 24rpx;
  padding-top: 24rpx;
  border-top: 1rpx solid #eee;
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  padding: 20rpx;
  background: #f5f5f5;
  border-radius: 12rpx;
  font-size: 28rpx;
  color: #333;
}

.action-icon {
  font-size: 32rpx;
}

/* 底部操作栏 */
.bottom-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  background: #fff;
  padding: 24rpx 0 50rpx;
  border-top: 1rpx solid #eee;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4rpx;
  font-size: 24rpx;
  color: #666;
}

.action-item .action-icon {
  font-size: 40rpx;
}

.feedback-hint {
  font-size: 18rpx;
  color: #999;
}
</style>
