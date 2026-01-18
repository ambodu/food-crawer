# 项目目录树

```
uniapp-food-explorer/
│
├── 📄 配置文件
│   ├── pages.json                    # 页面路由和tabBar配置
│   ├── manifest.json                 # 应用基本信息配置
│   ├── package.json                  # 项目依赖配置
│   ├── .gitignore                    # Git忽略文件配置
│   ├── App.vue                       # 应用入口和全局样式
│   └── main.js                       # 主入口文件
│
├── 📱 pages/ (页面目录)
│   │
│   ├── index/                        # 首页模块
│   │   └── index.vue                 # 首页 - 展示热门城市和菜系
│   │
│   ├── cities/                       # 城市模块
│   │   └── cities.vue                # 城市列表页
│   │
│   ├── restaurants/                  # 餐厅模块
│   │   ├── list.vue                  # 餐厅列表页
│   │   └── detail.vue                # 餐厅详情页
│   │
│   ├── cuisines/                     # 菜系模块
│   │   └── cuisines.vue              # 菜系分类页
│   │
│   ├── bloggers/                     # 博主模块
│   │   ├── list.vue                  # 博主列表页
│   │   └── detail.vue                # 博主详情页
│   │
│   └── video/                        # 视频模块
│       └── player.vue                # 视频播放页
│
├── 🧩 components/ (组件目录)
│   ├── VideoCard.vue                 # 视频卡片组件
│   ├── RestaurantCard.vue            # 餐厅卡片组件
│   ├── CityCard.vue                  # 城市卡片组件
│   └── BloggerCard.vue               # 博主卡片组件
│
├── 🔌 api/ (API目录)
│   ├── index.js                      # API请求封装
│   └── mock.js                       # Mock模拟数据
│
├── 🛠️ utils/ (工具目录)
│   ├── index.js                      # 工具函数库
│   ├── config.js                     # 环境配置
│   └── constants.js                  # 常量配置
│
├── 🌍 locale/ (国际化目录)
│   └── index.js                      # 多语言配置
│
├── 🎨 static/ (静态资源目录)
│   └── css/
│       └── common.css                # 通用样式文件
│
└── 📚 文档目录
    ├── README.md                     # 项目说明文档
    ├── QUICKSTART.md                 # 快速开始指南
    ├── DEVELOPMENT.md                # 开发指南
    ├── DEPLOYMENT.md                 # 部署指南
    ├── API.md                        # API接口文档
    ├── PROJECT-SUMMARY.md            # 项目总结
    ├── PROJECT-COMPLETION-REPORT.md  # 项目完成报告
    ├── CHANGELOG.md                  # 更新日志
    ├── CONTRIBUTING.md               # 贡献指南
    ├── FILE-INDEX.md                 # 文件索引
    ├── DIRECTORY-TREE.md             # 本文件 - 目录树
    └── LICENSE                       # MIT许可证
```

## 文件说明

### 核心文件 (必需)
- `pages.json` - 定义所有页面路由
- `manifest.json` - 应用配置信息
- `App.vue` - 应用入口
- `main.js` - 主入口

### 页面文件 (8个)
所有页面都在 `pages/` 目录下，按功能模块分类

### 组件文件 (4个)
可复用的UI组件，在 `components/` 目录下

### 服务文件
- `api/index.js` - 所有API请求
- `api/mock.js` - 开发用Mock数据

### 工具文件
- `utils/index.js` - 通用工具函数
- `utils/config.js` - 环境配置
- `utils/constants.js` - 常量定义

### 文档文件 (11个)
完整的项目文档，涵盖开发、部署、使用等各个方面
