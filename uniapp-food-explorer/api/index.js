/**
 * API接口 - 适配"一顿"小程序效果
 * 与后端server/index.js接口对应
 */

const BASE_URL = 'http://localhost:3000'  // 开发环境
// const BASE_URL = 'https://api.foodexplorer.com'  // 生产环境

// 请求封装
const request = (url, method = 'GET', data = {}) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: BASE_URL + url,
      method,
      data,
      header: {
        'Content-Type': 'application/json'
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data.success) {
          resolve(res.data)
        } else {
          reject(res.data || res)
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

export default {
  /**
   * 获取帖子列表
   * @param {Object} params 查询参数
   * @param {string} params.blogger_id - UP主ID (可选)
   * @param {string} params.city - 城市 (可选)
   * @param {string} params.category - 分类 (可选)
   * @param {string} params.sort - 排序: latest/nearby/popular (默认latest)
   * @param {number} params.lat - 用户纬度 (可选)
   * @param {number} params.lng - 用户经度 (可选)
   * @param {number} params.page - 页码 (默认1)
   * @param {number} params.limit - 每页数量 (默认20)
   */
  getPosts(params = {}) {
    const query = new URLSearchParams()
    if (params.blogger_id) query.append('blogger_id', params.blogger_id)
    if (params.city) query.append('city', params.city)
    if (params.category) query.append('category', params.category)
    if (params.sort) query.append('sort', params.sort)
    if (params.lat) query.append('lat', params.lat)
    if (params.lng) query.append('lng', params.lng)
    if (params.page) query.append('page', params.page)
    if (params.limit) query.append('limit', params.limit)

    const queryStr = query.toString()
    return request(`/api/posts${queryStr ? '?' + queryStr : ''}`)
  },

  /**
   * 获取帖子详情
   * @param {string} id - 帖子ID
   */
  getPostDetail(id) {
    return request(`/api/posts/${id}`)
  },

  /**
   * 获取UP主列表
   * @param {Object} params 查询参数
   * @param {string} params.search - 搜索关键词 (可选)
   * @param {number} params.page - 页码 (默认1)
   * @param {number} params.limit - 每页数量 (默认20)
   */
  getBloggers(params = {}) {
    const query = new URLSearchParams()
    if (params.search) query.append('search', params.search)
    if (params.page) query.append('page', params.page)
    if (params.limit) query.append('limit', params.limit)

    const queryStr = query.toString()
    return request(`/api/bloggers${queryStr ? '?' + queryStr : ''}`)
  },

  /**
   * 获取UP主详情及其帖子
   * @param {string} id - UP主ID
   */
  getBloggerDetail(id) {
    return request(`/api/bloggers/${id}`)
  },

  /**
   * 获取筛选选项（城市、分类列表）
   */
  getFilters() {
    return request('/api/filters')
  },

  // === 兼容旧接口 ===

  getCities() {
    return this.getFilters().then(res => ({
      success: true,
      data: res.data.cities
    }))
  },

  getCuisines() {
    return this.getFilters().then(res => ({
      success: true,
      data: res.data.categories.map(c => ({
        name: c.name,
        nameEn: c.name,
        count: c.count
      }))
    }))
  }
}
