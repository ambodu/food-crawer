# 项目文件索引

## 📁 项目结构总览

```
uniapp-food-explorer/
├── 📄 配置文件
│   ├── pages.json           # 页面路由配置
│   ├── manifest.json        # 应用配置
│   ├── package.json         # 项目依赖
│   └── .gitignore          # Git忽略配置
│
├── 🎨 入口文件
│   ├── App.vue             # 应用入口
│   └── main.js             # 主入口文件
│
├── 📱 页面目录 (pages/)
│   ├── index/              # 首页
│   │   └── index.vue
│   ├── cities/             # 城市列表
│   │   └── cities.vue
│   ├── restaurants/        # 餐厅相关
│   │   ├── list.vue       # 餐厅列表
│   │   └── detail.vue     # 餐厅详情
│   ├── cuisines/           # 菜系分类
│   │   └── cuisines.vue
│   ├── bloggers/           # 博主相关
│   │   ├── list.vue       # 博主列表
│   │   └── detail.vue     # 博主详情
│   └── video/              # 视频播放
│       └── player.vue
│
├── 🧩 组件目录 (components/)
│   ├── VideoCard.vue       # 视频卡片
│   ├── RestaurantCard.vue  # 餐厅卡片
│   ├── CityCard.vue        # 城市卡片
│   └── BloggerCard.vue     # 博主卡片
│
├── 🔌 API目录 (api/)
│   ├── index.js            # API封装
│   └── mock.js             # Mock数据
│
├── 🛠️ 工具目录 (utils/)
│   ├── index.js            # 工具函数
│   ├── config.js           # 环境配置
│   └── constants.js        # 常量配置
│
├── 🌍 国际化 (locale/)
│   └── index.js            # 多语言配置
│
├── 🎨 静态资源 (static/)
│   └── css/
│       └── common.css      # 通用样式
│
└── 📚 文档目录
    ├── README.md           # 项目说明
    ├── QUICKSTART.md       # 快速开始
    ├── DEVELOPMENT.md      # 开发指南
    ├── DEPLOYMENT.md       # 部署指南
    ├── API.md              # API文档
    ├── PROJECT-SUMMARY.md  # 项目总结
    ├── CHANGELOG.md        # 更新日志
    ├── CONTRIBUTING.md     # 贡献指南
    ├── LICENSE             # 许可证
    └── FILE-INDEX.md       # 本文件
```

## 📊 文件统计

- **总文件数**: 35+
- **页面数**: 8个
- **组件数**: 4个
- **文档数**: 10个
- **配置文件**: 6个

## 🔍 快速查找

### 想要修改页面？
→ 查看 `pages/` 目录

### 想要修改样式？
→ 查看 `static/css/common.css`

### 想要修改数据？
→ 查看 `api/mock.js`

### 想要添加功能？
→ 查看 `DEVELOPMENT.md`

### 想要部署项目？
→ 查看 `DEPLOYMENT.md`

## 📝 重要文件说明

### 核心配置
- `pages.json` - 定义所有页面和tabBar
- `manifest.json` - 应用基本信息和平台配置
- `App.vue` - 全局样式和生命周期

### 核心页面
- `pages/index/index.vue` - 首页,展示热门内容
- `pages/cities/cities.vue` - 城市列表
- `pages/restaurants/list.vue` - 餐厅列表
- `pages/restaurants/detail.vue` - 餐厅详情

### 核心组件
- `components/VideoCard.vue` - 视频展示卡片
- `components/RestaurantCard.vue` - 餐厅展示卡片

### 核心服务
- `api/index.js` - 所有API请求方法
- `api/mock.js` - 模拟数据源

## 🎯 开发建议

1. **新手入门**: 先看 `QUICKSTART.md`
2. **开发功能**: 参考 `DEVELOPMENT.md`
3. **部署上线**: 查看 `DEPLOYMENT.md`
4. **API对接**: 阅读 `API.md`

## 📞 需要帮助？

查看对应的文档文件,或提交Issue反馈问题。
