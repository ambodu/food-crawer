# 食在中国 - Uniapp美食探索APP

## 项目简介

"食在中国"是一款专为来华游客设计的美食探索应用，基于uniapp框架开发，支持小程序、H5、APP多端部署。

**Slogan**: Discover China Through Food（通过美食发现中国）

## 核心功能

### MVP版本功能
- ✅ 城市美食地图 - 按城市浏览餐厅
- ✅ 菜系分类浏览 - 火锅、自助餐、烧烤等
- ✅ 博主视频播放 - 27位头部美食博主
- ✅ 餐厅详情页 - 地址、价格、视频
- ✅ 多语言支持 - 中英文切换
- ✅ 响应式设计 - 适配各种屏幕

## 技术栈

- **框架**: Uniapp (Vue 2/3)
- **UI**: 原生组件 + 自定义样式
- **状态管理**: Vuex (可选)
- **国际化**: 自定义i18n方案
- **数据**: Mock数据 + API接口

## 项目结构

```
uniapp-food-explorer/
├── pages/              # 页面目录
│   ├── index/         # 首页
│   ├── cities/        # 城市列表
│   ├── restaurants/   # 餐厅列表和详情
│   ├── cuisines/      # 菜系分类
│   ├── bloggers/      # 博主列表和详情
│   └── video/         # 视频播放
├── components/        # 组件目录
├── static/           # 静态资源
│   ├── css/         # 样式文件
│   └── images/      # 图片资源
├── api/             # API接口
│   ├── index.js    # API封装
│   └── mock.js     # Mock数据
├── locale/          # 国际化
├── utils/           # 工具函数
├── App.vue         # 应用入口
├── main.js         # 主入口文件
├── pages.json      # 页面配置
└── manifest.json   # 应用配置
```

## 快速开始

### 1. 安装HBuilderX
下载并安装 [HBuilderX](https://www.dcloud.io/hbuilderx.html)

### 2. 导入项目
1. 打开HBuilderX
2. 文件 -> 导入 -> 从本地目录导入
3. 选择 `uniapp-food-explorer` 目录

### 3. 运行项目

#### 运行到微信小程序
1. 点击工具栏的"运行" -> "运行到小程序模拟器" -> "微信开发者工具"
2. 首次运行需要配置微信开发者工具路径

#### 运行到H5
1. 点击工具栏的"运行" -> "运行到浏览器" -> "Chrome"

#### 运行到APP
1. 点击工具栏的"运行" -> "运行到手机或模拟器"

## 数据说明

### 当前使用Mock数据
项目当前使用 `api/mock.js` 中的模拟数据，包括：
- 8个热门城市
- 8种菜系分类
- 5位热门博主
- 示例餐厅数据

### 接入真实数据
修改 `api/index.js` 中的配置：
```javascript
const MOCK_MODE = false // 改为false使用真实API
const BASE_URL = 'https://your-api-domain.com' // 配置API地址
```

## 页面说明

### 1. 首页 (pages/index/index.vue)
- 顶部Banner
- 快速导航
- 热门城市展示
- 热门菜系展示

### 2. 城市列表 (pages/cities/cities.vue)
- 显示所有城市
- 点击进入城市餐厅列表

### 3. 餐厅列表 (pages/restaurants/list.vue)
- 按城市筛选餐厅
- 显示餐厅基本信息
- 点击进入餐厅详情

### 4. 餐厅详情 (pages/restaurants/detail.vue)
- 餐厅完整信息
- 相关博主视频
- 地图定位

### 5. 菜系分类 (pages/cuisines/cuisines.vue)
- 网格展示所有菜系
- 点击查看该菜系视频

### 6. 博主列表 (pages/bloggers/list.vue)
- 显示所有美食博主
- 粉丝数、视频数统计

### 7. 博主详情 (pages/bloggers/detail.vue)
- 博主信息
- 探店视频列表

### 8. 视频播放 (pages/video/player.vue)
- 视频播放器
- 视频信息展示
- 跳转B站链接

## 多语言支持

在 `locale/index.js` 中配置多语言文本：
```javascript
export default {
  'zh-CN': { /* 中文 */ },
  'en-US': { /* 英文 */ }
}
```

## 样式规范

### 颜色规范
- 主色: `#FF6B6B` (红色)
- 辅助色: `#FF8C42` (橙色)
- 文字色: `#333` (深灰)
- 次要文字: `#999` (浅灰)
- 背景色: `#F8F8F8` (浅灰背景)

### 尺寸规范
- 使用rpx作为单位（响应式像素）
- 标题: 32-48rpx
- 正文: 26-30rpx
- 辅助文字: 22-24rpx
- 圆角: 8-16rpx
- 间距: 20rpx基准

## 发布部署

### 发布到微信小程序
1. 在 `manifest.json` 中配置小程序appid
2. 点击"发行" -> "小程序-微信"
3. 上传到微信公众平台审核

### 发布到H5
1. 点击"发行" -> "网站-H5手机版"
2. 配置域名和路径
3. 上传到服务器

### 发布到APP
1. 点击"发行" -> "原生App-云打包"
2. 配置证书和图标
3. 打包生成安装包

## 后续开发计划

### V1.1版本
- [ ] 搜索功能
- [ ] 收藏功能
- [ ] 用户账号系统
- [ ] 评论功能
- [ ] 分享功能

### V1.2版本
- [ ] 地图导航
- [ ] 离线下载
- [ ] 推荐算法
- [ ] 数据统计

## 数据来源

本项目数据来自 `food-crawler` 爬虫项目：
- 1477个视频数据
- 27个美食博主
- 185个餐厅位置
- 覆盖10+个城市

## 开发团队

- 产品设计: 基于PRD.md需求文档
- 技术开发: Uniapp + Vue
- 数据支持: food-crawler项目

## 许可证

MIT License

## 联系方式

如有问题或建议，请提交Issue或PR。
