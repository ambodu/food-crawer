// 工具函数库

/**
 * 格式化数字 - 将大数字转换为万、亿等单位
 * @param {Number} num 数字
 * @returns {String} 格式化后的字符串
 */
export function formatNumber(num) {
  if (num >= 100000000) {
    return (num / 100000000).toFixed(1) + '亿'
  }
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toString()
}

/**
 * 格式化时间
 * @param {String} dateStr 日期字符串
 * @returns {String} 格式化后的日期
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 防抖函数
 * @param {Function} func 要执行的函数
 * @param {Number} wait 等待时间(ms)
 * @returns {Function} 防抖后的函数
 */
export function debounce(func, wait = 500) {
  let timeout
  return function(...args) {
    clearTimeout(timeout)
    timeout = setTimeout(() => {
      func.apply(this, args)
    }, wait)
  }
}

/**
 * 节流函数
 * @param {Function} func 要执行的函数
 * @param {Number} wait 等待时间(ms)
 * @returns {Function} 节流后的函数
 */
export function throttle(func, wait = 500) {
  let previous = 0
  return function(...args) {
    const now = Date.now()
    if (now - previous > wait) {
      func.apply(this, args)
      previous = now
    }
  }
}

/**
 * 获取URL参数
 * @param {String} url URL字符串
 * @returns {Object} 参数对象
 */
export function getUrlParams(url) {
  const params = {}
  const queryString = url.split('?')[1]
  if (queryString) {
    queryString.split('&').forEach(item => {
      const [key, value] = item.split('=')
      params[key] = decodeURIComponent(value)
    })
  }
  return params
}

/**
 * 存储数据到本地
 * @param {String} key 键名
 * @param {Any} value 值
 */
export function setStorage(key, value) {
  try {
    uni.setStorageSync(key, JSON.stringify(value))
  } catch (e) {
    console.error('存储失败:', e)
  }
}

/**
 * 从本地获取数据
 * @param {String} key 键名
 * @returns {Any} 值
 */
export function getStorage(key) {
  try {
    const value = uni.getStorageSync(key)
    return value ? JSON.parse(value) : null
  } catch (e) {
    console.error('读取失败:', e)
    return null
  }
}

/**
 * 显示Toast提示
 * @param {String} title 提示文字
 * @param {String} icon 图标类型
 */
export function showToast(title, icon = 'none') {
  uni.showToast({
    title,
    icon,
    duration: 2000
  })
}

/**
 * 显示Loading
 * @param {String} title 提示文字
 */
export function showLoading(title = '加载中...') {
  uni.showLoading({
    title,
    mask: true
  })
}

/**
 * 隐藏Loading
 */
export function hideLoading() {
  uni.hideLoading()
}
