<template>
  <!-- 顶部导航栏 - 固定 -->
  <view class="top-nav">
    <view class="nav-content">
      <!-- Logo -->
      <view class="logo-section">
        <text class="logo-text">🍜 美食探店</text>
      </view>

      <!-- 搜索框 -->
      <view class="search-section">
        <view class="search-box" @click="onSearchClick">
          <text class="search-icon">🔍</text>
          <input
            class="search-input"
            type="text"
            placeholder="搜索UP主、店铺、城市..."
            :value="searchValue"
            @input="onSearchInput"
            @confirm="onSearchConfirm"
          />
        </view>
      </view>

      <!-- 用户区域（可选） -->
      <view class="user-section">
        <view class="user-avatar" @click="onUserClick">
          <text class="user-icon">👤</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'TopNav',
  props: {
    searchValue: {
      type: String,
      default: ''
    }
  },
  methods: {
    onSearchClick() {
      this.$emit('search-click')
    },
    onSearchInput(e) {
      this.$emit('search-input', e.detail.value)
    },
    onSearchConfirm(e) {
      this.$emit('search-confirm', e.detail.value)
    },
    onUserClick() {
      this.$emit('user-click')
    }
  }
}
</script>

<style scoped>
.top-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 88rpx;
  background: #fff;
  border-bottom: 1rpx solid #e8e8e8;
  z-index: 1000;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 24rpx;
  max-width: 1400rpx;
  margin: 0 auto;
}

/* Logo区域 */
.logo-section {
  flex-shrink: 0;
  margin-right: 24rpx;
}

.logo-text {
  font-size: 32rpx;
  font-weight: 700;
  color: #ff4757;
}

/* 搜索区域 */
.search-section {
  flex: 1;
  max-width: 800rpx;
}

.search-box {
  display: flex;
  align-items: center;
  height: 56rpx;
  background: #f5f5f5;
  border-radius: 28rpx;
  padding: 0 24rpx;
  transition: all 0.3s ease;
}

.search-box:focus-within {
  background: #fff;
  box-shadow: 0 0 0 2rpx #ff4757;
}

.search-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
  opacity: 0.5;
}

.search-input {
  flex: 1;
  font-size: 26rpx;
  color: #333;
  height: 100%;
  border: none;
  background: transparent;
}

.search-input::placeholder {
  color: #999;
}

/* 用户区域 */
.user-section {
  flex-shrink: 0;
  margin-left: 24rpx;
}

.user-avatar {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.user-avatar:active {
  transform: scale(0.9);
  background: #e8e8e8;
}

.user-icon {
  font-size: 28rpx;
  opacity: 0.6;
}
</style>
