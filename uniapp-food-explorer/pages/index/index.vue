<template>
  <view class="container">
    <!-- 顶部导航栏 -->
    <top-nav
      :search-value="searchKeyword"
      @search-input="onSearchInput"
      @search-confirm="onSearchConfirm"
      @user-click="showSideNav = true"
    />

    <!-- 左侧导航抽屉 -->
    <side-nav
      :visible="showSideNav"
      :active-menu="activeMenu"
      @close="showSideNav = false"
      @menu-click="onMenuClick"
    />

    <!-- 主内容区 -->
    <view class="main-content">
      <!-- 筛选Chips栏 -->
      <scroll-view class="filter-chips" scroll-x :show-scrollbar="false">
        <view
          class="chip"
          :class="{ active: currentSort === 'latest' }"
          @click="changeSort('latest')"
        >
          <text>最新</text>
        </view>
        <view
          class="chip"
          :class="{ active: currentSort === 'popular' }"
          @click="changeSort('popular')"
        >
          <text>热门</text>
        </view>
        <view
          class="chip"
          :class="{ active: currentSort === 'nearby' }"
          @click="changeSort('nearby')"
        >
          <text>附近</text>
        </view>
        <view class="chip" @click="showCategoryFilter">
          <text>分类</text>
          <text class="chip-icon">▼</text>
        </view>
      </scroll-view>

      <!-- 视频卡片列表（单列） -->
      <view class="posts-list">
        <post-card
          v-for="post in posts"
          :key="post.id"
          :post="post"
          @click="goToPostDetail"
        />
      </view>

      <!-- 加载更多 -->
      <view class="load-more" v-if="hasMore">
        <text @click="loadMore">{{ loading ? '加载中...' : '加载更多' }}</text>
      </view>

      <!-- 空状态 -->
      <view class="empty-state" v-if="!loading && posts.length === 0">
        <text class="empty-icon">📭</text>
        <text class="empty-text">暂无内容</text>
      </view>
    </view>
  </view>
</template>

<script>
import api from '@/api/index.js'
import PostCard from '@/components/PostCard.vue'
import TopNav from '@/components/TopNav.vue'
import SideNav from '@/components/SideNav.vue'

export default {
  components: {
    PostCard,
    TopNav,
    SideNav
  },
  data() {
    return {
      showSideNav: false,
      activeMenu: 'home',
      searchKeyword: '',
      posts: [],
      currentSort: 'latest',
      currentCategory: null,
      page: 1,
      limit: 20,
      hasMore: true,
      loading: false,
      userLocation: {
        lat: 22.6417,
        lng: 114.0236
      }
    }
  },
  onLoad() {
    this.loadPosts()
  },
  onPullDownRefresh() {
    this.refreshData()
  },
  methods: {
    async loadPosts(refresh = false) {
      if (this.loading) return
      this.loading = true

      try {
        const params = {
          page: refresh ? 1 : this.page,
          limit: this.limit,
          sort: this.currentSort,
          lat: this.userLocation.lat,
          lng: this.userLocation.lng
        }

        if (this.currentCategory) {
          params.category = this.currentCategory
        }

        const res = await api.getPosts(params)
        if (res.success) {
          if (refresh) {
            this.posts = res.data.posts
            this.page = 1
          } else {
            this.posts = [...this.posts, ...res.data.posts]
          }
          this.hasMore = this.page < res.data.total_pages
          this.page++
        }
      } catch (e) {
        console.error('加载帖子失败:', e)
        uni.showToast({
          title: '加载失败',
          icon: 'none'
        })
      } finally {
        this.loading = false
        uni.stopPullDownRefresh()
      }
    },

    async refreshData() {
      this.page = 1
      await this.loadPosts(true)
    },

    changeSort(sort) {
      if (this.currentSort === sort) return
      this.currentSort = sort
      this.page = 1
      this.loadPosts(true)
    },

    loadMore() {
      if (!this.loading && this.hasMore) {
        this.loadPosts()
      }
    },

    goToPostDetail(post) {
      uni.navigateTo({
        url: `/pages/posts/detail?id=${post.id}`
      })
    },

    onSearchInput(value) {
      this.searchKeyword = value
    },

    onSearchConfirm(value) {
      uni.showToast({
        title: `搜索: ${value}`,
        icon: 'none'
      })
    },

    onMenuClick(menu) {
      this.activeMenu = menu
      switch (menu) {
        case 'home':
          // 已在首页
          break
        case 'bloggers':
          uni.navigateTo({ url: '/pages/bloggers/list' })
          break
        case 'cities':
        case 'categories':
        case 'favorites':
        case 'history':
        case 'settings':
          uni.showToast({
            title: '功能开发中',
            icon: 'none'
          })
          break
      }
    },

    showCategoryFilter() {
      uni.showToast({
        title: '分类筛选开发中',
        icon: 'none'
      })
    }
  }
}
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: #f9f9f9;
}

/* 主内容区 */
.main-content {
  padding-top: 88rpx; /* 顶部导航栏高度 */
  min-height: 100vh;
}

/* 筛选Chips栏 */
.filter-chips {
  display: flex;
  white-space: nowrap;
  padding: 24rpx 32rpx;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6rpx;
  padding: 16rpx 32rpx;
  margin-right: 16rpx;
  background: #f5f5f5;
  border-radius: 40rpx;
  font-size: 26rpx;
  color: #666;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.chip:active {
  transform: scale(0.95);
}

.chip.active {
  background: #ff4757;
  color: #fff;
  font-weight: 600;
}

.chip-icon {
  font-size: 20rpx;
  opacity: 0.7;
}

/* 视频卡片列表（单列） */
.posts-list {
  max-width: 1200rpx;
  margin: 0 auto;
  padding: 32rpx;
}

/* 加载更多 */
.load-more {
  text-align: center;
  padding: 40rpx;
  color: #999;
  font-size: 26rpx;
  cursor: pointer;
}

.load-more:active {
  color: #666;
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 0;
  gap: 24rpx;
}

.empty-icon {
  font-size: 120rpx;
  opacity: 0.3;
}

.empty-text {
  font-size: 28rpx;
  color: #999;
}
</style>
