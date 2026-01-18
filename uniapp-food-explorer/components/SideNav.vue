<template>
  <!-- 左侧导航抽屉 -->
  <view>
    <!-- 遮罩层 -->
    <view
      class="drawer-mask"
      :class="{ 'show': visible }"
      @click="onMaskClick"
      v-if="visible"
    ></view>

    <!-- 抽屉内容 -->
    <view class="drawer-content" :class="{ 'show': visible }">
      <!-- 导航头部 -->
      <view class="drawer-header">
        <text class="header-title">探索美食</text>
        <view class="close-btn" @click="onClose">
          <text class="close-icon">✕</text>
        </view>
      </view>

      <!-- 导航菜单 -->
      <view class="nav-menu">
        <!-- 首页 -->
        <view
          class="nav-item"
          :class="{ 'active': activeMenu === 'home' }"
          @click="onMenuClick('home')"
        >
          <text class="nav-icon">🏠</text>
          <text class="nav-text">首页</text>
        </view>

        <!-- UP主列表 -->
        <view
          class="nav-item"
          :class="{ 'active': activeMenu === 'bloggers' }"
          @click="onMenuClick('bloggers')"
        >
          <text class="nav-icon">👨‍🍳</text>
          <text class="nav-text">UP主</text>
        </view>

        <!-- 城市分类 -->
        <view
          class="nav-item"
          :class="{ 'active': activeMenu === 'cities' }"
          @click="onMenuClick('cities')"
        >
          <text class="nav-icon">🏙️</text>
          <text class="nav-text">城市</text>
        </view>

        <!-- 分类菜单 -->
        <view
          class="nav-item"
          :class="{ 'active': activeMenu === 'categories' }"
          @click="onMenuClick('categories')"
        >
          <text class="nav-icon">🍽️</text>
          <text class="nav-text">分类</text>
        </view>

        <view class="nav-divider"></view>

        <!-- 收藏 -->
        <view
          class="nav-item"
          :class="{ 'active': activeMenu === 'favorites' }"
          @click="onMenuClick('favorites')"
        >
          <text class="nav-icon">⭐</text>
          <text class="nav-text">收藏</text>
        </view>

        <!-- 历史 -->
        <view
          class="nav-item"
          :class="{ 'active': activeMenu === 'history' }"
          @click="onMenuClick('history')"
        >
          <text class="nav-icon">🕒</text>
          <text class="nav-text">历史</text>
        </view>

        <view class="nav-divider"></view>

        <!-- 设置 -->
        <view
          class="nav-item"
          :class="{ 'active': activeMenu === 'settings' }"
          @click="onMenuClick('settings')"
        >
          <text class="nav-icon">⚙️</text>
          <text class="nav-text">设置</text>
        </view>
      </view>

      <!-- 底部信息 -->
      <view class="drawer-footer">
        <text class="footer-text">美食探店 v1.0</text>
        <text class="footer-subtitle">发现身边的美食</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'SideNav',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    activeMenu: {
      type: String,
      default: 'home'
    }
  },
  methods: {
    onClose() {
      this.$emit('close')
    },
    onMaskClick() {
      this.$emit('close')
    },
    onMenuClick(menu) {
      this.$emit('menu-click', menu)
      this.$emit('close')
    }
  }
}
</script>

<style scoped>
/* 遮罩层 */
.drawer-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.drawer-mask.show {
  opacity: 1;
}

/* 抽屉内容 */
.drawer-content {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 480rpx;
  background: #fff;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  transform: translateX(-100%);
  transition: transform 0.3s ease;
  box-shadow: 4rpx 0 16rpx rgba(0, 0, 0, 0.1);
}

.drawer-content.show {
  transform: translateX(0);
}

/* 头部 */
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 48rpx 32rpx 32rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.header-title {
  font-size: 36rpx;
  font-weight: 700;
  color: #333;
}

.close-btn {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
}

.close-btn:active {
  background: #e8e8e8;
}

.close-icon {
  font-size: 32rpx;
  color: #666;
}

/* 导航菜单 */
.nav-menu {
  flex: 1;
  padding: 16rpx 0;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 24rpx 32rpx;
  transition: background 0.2s ease;
  cursor: pointer;
}

.nav-item:active {
  background: #f5f5f5;
}

.nav-item.active {
  background: #fff3f4;
  border-right: 4rpx solid #ff4757;
}

.nav-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.nav-text {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
}

.nav-item.active .nav-text {
  color: #ff4757;
  font-weight: 600;
}

.nav-divider {
  height: 1rpx;
  background: #f0f0f0;
  margin: 16rpx 32rpx;
}

/* 底部信息 */
.drawer-footer {
  padding: 32rpx;
  border-top: 1rpx solid #f0f0f0;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.footer-text {
  font-size: 24rpx;
  color: #999;
}

.footer-subtitle {
  font-size: 20rpx;
  color: #ccc;
}
</style>
