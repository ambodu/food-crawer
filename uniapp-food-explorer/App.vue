<script>
export default {
  onLaunch: function() {
    console.log('App Launch')
    // 初始化语言设置
    const lang = uni.getStorageSync('language') || 'zh-CN'
    this.globalData.language = lang
  },
  onShow: function() {
    console.log('App Show')
  },
  onHide: function() {
    console.log('App Hide')
  },
  globalData: {
    language: 'zh-CN'
  }
}
</script>

<style>
@import url('./static/css/common.css');

/* 全局样式 */
page {
  background-color: #F8F8F8;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
}
</style>
