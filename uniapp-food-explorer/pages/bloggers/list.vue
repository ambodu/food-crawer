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

    <!-- 搜索框 -->
    <view class="search-wrapper">
      <view class="search-box">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          type="text"
          placeholder="搜索UP名"
          v-model="searchKeyword"
          @confirm="onSearch"
        />
      </view>
    </view>

    <!-- 置顶标签 -->
    <view class="section-header">
      <text class="section-label">置顶</text>
    </view>

    <!-- UP主列表 -->
    <view class="blogger-list">
      <view
        class="blogger-card"
        v-for="blogger in filteredBloggers"
        :key="blogger.id"
        @click="goToDetail(blogger)"
      >
        <view class="blogger-main">
          <image
            class="blogger-avatar"
            :src="blogger.avatar || '/static/avatar-default.png'"
            mode="aspectFill"
          />
          <view class="blogger-info">
            <text class="blogger-name">{{ blogger.name }}</text>
            <view class="blogger-stats">
              <text class="fans-count">{{ formatFans(blogger.bilibili_fans) }}B站粉丝</text>
              <text class="closure-rate">{{ blogger.closure_rate || 0 }}%探店倒闭率</text>
            </view>
          </view>
          <view class="blogger-actions">
            <view class="action-btn block-btn" @click.stop="onBlock(blogger)">
              <text>屏蔽</text>
            </view>
            <view class="action-btn pin-btn" @click.stop="onPin(blogger)">
              <text>↑</text>
            </view>
          </view>
        </view>

        <!-- 探店足迹 -->
        <view class="blogger-cities" v-if="blogger.cities && blogger.cities.length">
          <text class="cities-label">探店足迹：</text>
          <view class="city-tags">
            <text
              class="city-tag"
              v-for="city in blogger.cities.slice(0, 3)"
              :key="city"
            >{{ city }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 加载更多 -->
    <view class="load-more" v-if="hasMore">
      <text @click="loadMore">{{ loading ? '加载中...' : '加载更多' }}</text>
    </view>

    <!-- 空状态 -->
    <view class="empty-state" v-if="!loading && filteredBloggers.length === 0">
      <text>暂无匹配的UP主</text>
    </view>
  </view>
</template>

<script>
import api from '@/api/index.js'

export default {
  data() {
    return {
      bloggers: [],
      searchKeyword: '',
      page: 1,
      limit: 20,
      hasMore: true,
      loading: false
    }
  },
  computed: {
    filteredBloggers() {
      if (!this.searchKeyword) {
        return this.bloggers
      }
      const keyword = this.searchKeyword.toLowerCase()
      return this.bloggers.filter(b =>
        b.name.toLowerCase().includes(keyword)
      )
    }
  },
  onLoad() {
    this.loadBloggers()
  },
  onPullDownRefresh() {
    this.refreshData()
  },
  methods: {
    async loadBloggers(refresh = false) {
      if (this.loading) return
      this.loading = true

      try {
        const params = {
          page: refresh ? 1 : this.page,
          limit: this.limit
        }

        const res = await api.getBloggers(params)
        if (res.success) {
          if (refresh) {
            this.bloggers = res.data.bloggers
            this.page = 1
          } else {
            this.bloggers = [...this.bloggers, ...res.data.bloggers]
          }
          this.hasMore = this.page < res.data.total_pages
          this.page++
        }
      } catch (e) {
        console.error('加载UP主失败:', e)
        // 使用mock数据
        if (refresh || this.bloggers.length === 0) {
          this.bloggers = this.getMockBloggers()
        }
      } finally {
        this.loading = false
        uni.stopPullDownRefresh()
      }
    },

    async refreshData() {
      this.page = 1
      await this.loadBloggers(true)
    },

    loadMore() {
      if (!this.loading && this.hasMore) {
        this.loadBloggers()
      }
    },

    onSearch() {
      // 搜索由computed属性实现实时过滤
    },

    formatFans(fans) {
      if (!fans) return '0'
      if (fans >= 10000) {
        return Math.floor(fans / 10000) + '万'
      }
      return fans.toString()
    },

    goBack() {
      uni.navigateBack({
        fail: () => {
          uni.switchTab({ url: '/pages/index/index' })
        }
      })
    },

    goToDetail(blogger) {
      uni.navigateTo({
        url: `/pages/bloggers/detail?id=${blogger.id}`
      })
    },

    onBlock(blogger) {
      uni.showToast({ title: `已屏蔽 ${blogger.name}`, icon: 'none' })
    },

    onPin(blogger) {
      uni.showToast({ title: `已置顶 ${blogger.name}`, icon: 'none' })
    },

    getMockBloggers() {
      return [
        {
          id: 'b1',
          name: '盗月社食遇记',
          avatar: '',
          bilibili_uid: '324917127',
          bilibili_fans: 8100000,
          closure_rate: 2,
          cities: ['上海', '北京', '天津']
        },
        {
          id: 'b2',
          name: '小紧张的虫虫',
          avatar: '',
          bilibili_uid: '123456789',
          bilibili_fans: 4860000,
          closure_rate: 2,
          cities: ['杭州', '香港', '沈阳']
        },
        {
          id: 'b3',
          name: '二喵的饭',
          avatar: '',
          bilibili_uid: '234567890',
          bilibili_fans: 4770000,
          closure_rate: 0,
          cities: ['南京', '延边', '佛山']
        },
        {
          id: 'b4',
          name: '食贫道',
          avatar: '',
          bilibili_uid: '345678901',
          bilibili_fans: 4650000,
          closure_rate: 2,
          cities: ['北京', '开封', '泉州']
        },
        {
          id: 'b5',
          name: '大祥哥来了',
          avatar: '',
          bilibili_uid: '456789012',
          bilibili_fans: 4580000,
          closure_rate: 8,
          cities: ['北京', '上海']
        }
      ]
    }
  }
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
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

/* 搜索框 */
.search-wrapper {
  padding: 24rpx;
  background: #fff;
}

.search-box {
  display: flex;
  align-items: center;
  background: #f5f5f5;
  border-radius: 40rpx;
  padding: 16rpx 24rpx;
  gap: 12rpx;
}

.search-icon {
  font-size: 32rpx;
  color: #999;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
}

/* 置顶标签 */
.section-header {
  padding: 16rpx 24rpx;
  display: flex;
  justify-content: flex-end;
}

.section-label {
  font-size: 24rpx;
  color: #666;
}

/* UP主列表 */
.blogger-list {
  padding: 0 24rpx;
}

.blogger-card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.05);
}

.blogger-main {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.blogger-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  background: #eee;
}

.blogger-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.blogger-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.blogger-stats {
  display: flex;
  gap: 20rpx;
  align-items: center;
}

.fans-count {
  font-size: 24rpx;
  color: #666;
}

.closure-rate {
  font-size: 24rpx;
  color: #999;
}

.blogger-actions {
  display: flex;
  gap: 16rpx;
  align-items: center;
}

.action-btn {
  padding: 12rpx 24rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
}

.block-btn {
  background: #f5f5f5;
  color: #666;
}

.pin-btn {
  color: #999;
  font-size: 32rpx;
}

/* 探店足迹 */
.blogger-cities {
  display: flex;
  align-items: center;
  margin-top: 16rpx;
  padding-top: 16rpx;
  border-top: 1rpx solid #f0f0f0;
}

.cities-label {
  font-size: 24rpx;
  color: #999;
  margin-right: 12rpx;
}

.city-tags {
  display: flex;
  gap: 12rpx;
}

.city-tag {
  font-size: 24rpx;
  color: #666;
  background: #f5f5f5;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

/* 加载更多 */
.load-more {
  text-align: center;
  padding: 30rpx;
  color: #999;
  font-size: 26rpx;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 100rpx;
  color: #999;
  font-size: 28rpx;
}
</style>
