// 环境配置文件

// 开发环境配置
const development = {
  baseURL: 'http://localhost:3000',
  mockMode: true,
  timeout: 10000
}

// 生产环境配置
const production = {
  baseURL: 'https://api.foodexplorer.com',
  mockMode: false,
  timeout: 10000
}

// 根据环境变量选择配置
const env = process.env.NODE_ENV === 'production' ? production : development

export default env
