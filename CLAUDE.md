# Food Crawler 项目文档

> 美食探店应用 - YouTube风格设计

## 项目概述

本项目是一个美食探店应用，包含：
- **爬虫系统**：从B站采集美食UP主的探店视频数据
- **MySQL数据库**：存储视频、博主、店铺等数据
- **后端API**：提供RESTful接口服务
- **前端应用**：UniApp跨平台小程序（YouTube风格）

### 当前状态
- ✅ 已爬取 1477 个视频
- ✅ 已爬取 27 个美食UP主
- ✅ MySQL数据库已设计
- ✅ 前端重构为YouTube风格
- ⏳ 待补充店铺数据

---

## 项目结构

```
food-crawler/
├── .env.example               # 环境变量模板（根目录统一配置）
│
├── server/                     # 后端API服务
│   ├── index.js               # JSON文件版本(旧)
│   ├── index-mysql.js         # MySQL版本(新)
│   ├── config/
│   │   └── database.js        # 数据库配置
│   ├── db/                    # 数据访问层
│   │   ├── connection.js      # 数据库连接
│   │   ├── videos.js          # 视频DAO
│   │   ├── bloggers.js        # 博主DAO
│   │   └── filters.js         # 筛选DAO
│   ├── public/images/         # 静态图片资源
│   │   ├── covers/            # 视频封面
│   │   └── avatars/           # UP主头像
│   ├── data/
│   │   ├── real-data.js       # 真实数据(从爬虫转换)
│   │   └── mock-data.js       # Mock数据(定义结构)
│   ├── scripts/
│   │   └── sync-crawler-data.js  # 数据转换脚本
│   └── package.json
│
├── database/                   # 数据库相关
│   ├── init.sql               # 数据库初始化脚本
│   ├── import-data.js         # 数据导入脚本
│   └── download-images.js     # 封面下载脚本
│
├── uniapp-food-explorer/       # 前端UniApp项目
│   ├── pages/
│   │   ├── index/             # 首页(YouTube风格单列)
│   │   ├── posts/             # 帖子详情
│   │   └── bloggers/          # UP主列表/详情
│   ├── components/
│   │   ├── PostCard.vue       # YouTube风格大卡片
│   │   ├── TopNav.vue         # 顶部导航栏
│   │   └── SideNav.vue        # 左侧抽屉导航
│   ├── api/
│   │   └── index.js           # API调用封装
│   └── pages.json             # 路由配置
│
├── src/                        # 爬虫源码
│   ├── crawlers/              # 各平台爬虫
│   └── parsers/               # 数据解析器
│
├── data/                       # 爬取的数据
│   ├── videos.json            # 1477个视频
│   └── bloggers.json          # 27个博主
│
└── docs/                       # 项目文档
    ├── database-design.md     # 数据库设计
    ├── mysql-deployment.md    # MySQL部署指南
    └── project-progress.md    # 项目进度
```

---

## 后端API

### 技术栈
- Node.js + Express
- MySQL 8.0+ (数据库)
- mysql2 (数据库驱动)
- CORS跨域支持

### 启动命令

#### MySQL版本（推荐）
```bash
# 1. 配置环境变量（在项目根目录）
cp .env.example .env
# 编辑 .env 文件，填入数据库配置

# 2. 安装依赖
cd server
npm install
npm install mysql2 dotenv  # 安装MySQL依赖

# 3. 初始化数据库
mysql -u root -p < ../database/init.sql

# 4. 导入数据
cd ../database
npm install  # 安装dotenv依赖
node import-data.js

# 5. 下载封面图片（可选）
node download-images.js

# 6. 启动服务
cd ../server
node index-mysql.js
```

#### JSON文件版本（旧）
```bash
cd server
npm install
npm start          # 启动服务 (localhost:3000)
```

### 数据库配置

在项目根目录创建 `.env` 文件（从 `.env.example` 复制）：
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的密码
DB_NAME=food_explorer
PORT=3000
NODE_ENV=development
```

**注意**：所有后端服务和数据库脚本都会自动从根目录读取 `.env` 文件。

详细配置步骤见 `docs/mysql-deployment.md`

### API接口列表

| 接口 | 方法 | 说明 |
|-----|------|-----|
| `/api/posts` | GET | 获取帖子列表 |
| `/api/posts/:id` | GET | 获取帖子详情 |
| `/api/bloggers` | GET | 获取UP主列表 |
| `/api/bloggers/:id` | GET | 获取UP主详情 |
| `/api/filters` | GET | 获取筛选选项 |

### 帖子列表参数
- `blogger_id`: UP主ID筛选
- `city`: 城市筛选
- `category`: 分类筛选
- `sort`: 排序(latest/nearby/popular)
- `lat/lng`: 用户位置(附近排序)
- `page/limit`: 分页

---

## 前端应用

### 技术栈
- UniApp (Vue 2)
- 支持微信小程序/H5/App

### 设计风格
- **YouTube风格**: 大封面视频卡片（400rpx高度）
- **Material Design**: 卡片阴影、交互动效
- **单列布局**: max-width 1200rpx居中显示
- **左侧抽屉导航**: 替代底部Tab栏

### 页面结构

```
首页 (pages/index)
├── 顶部导航栏 (固定)
│   ├── Logo
│   ├── 搜索框
│   └── 用户头像
├── 筛选Chips栏 (最新/热门/附近/分类)
├── 视频卡片列表 (单列)
│   ├── 封面图 (16:9比例)
│   ├── UP主头像+名称
│   ├── 视频标题 (2行)
│   ├── 店铺信息卡片
│   └── 互动数据 (播放/评论/点赞)
└── 左侧抽屉导航

帖子详情 (pages/posts/detail)
├── UP主信息
├── 视频标题+BV号
├── 视频播放区
├── 店铺信息卡片 (名称/价格/地址/电话)
└── 底部操作栏 (收藏/打卡/反馈)

UP主列表 (pages/bloggers/list)
├── 搜索框
├── UP主卡片列表
│   ├── 头像/名称
│   ├── 粉丝数/视频数
│   └── 探店足迹城市
└── 屏蔽/置顶操作
```

### 运行命令
```bash
cd uniapp-food-explorer
npm install
npm run dev:mp-weixin  # 微信小程序
npm run dev:h5         # H5
```

---

## 数据模型

### MySQL数据库表

详细的数据库设计见 `docs/database-design.md`

#### 核心表

1. **bloggers** - 博主表
   - id, uid, name, avatar_url, avatar_local
   - fans_count, video_count
   - is_blocked, is_pinned

2. **videos** - 视频表
   - id, bvid, aid, blogger_id, shop_id
   - title, description, cover_url, cover_local
   - duration, publish_date
   - play_count, comment_count, like_count

3. **shops** - 店铺表
   - id, name, logo_url, logo_local
   - category_id, city_id
   - address, latitude, longitude
   - price_per_person, phone, rating

4. **categories** - 分类表
   - 火锅、自助餐、烧烤、海鲜、日料等

5. **cities** - 城市表
   - 探店城市列表

6. **tags** - 标签表
   - 用于精细化分类

### 图片存储

封面图片和头像存储在本地：
```
server/public/images/
├── covers/2026/01/BV1xxx.jpg    # 视频封面
└── avatars/123456.jpg            # UP主头像
```

访问路径: `http://localhost:3000/images/covers/2026/01/BV1xxx.jpg`

---

## 爬虫数据采集

### 数据来源
1. **B站** - UP主信息、视频列表
2. **大众点评** - 店铺详情、评分
3. **高德地图** - 地理位置信息

### 采集流程
```
1. 采集UP主列表 → bloggers.json
2. 采集视频列表 → posts.json
3. 解析店铺信息 → shops.json
4. 补充位置信息 → 高德API
```

### 输出文件
- `data/bloggers.json` - UP主数据
- `data/shops.json` - 店铺数据
- `data/posts.json` - 帖子数据

详细字段说明见 `server/CRAWLER-DATA-SPEC.md`

---

## 快速开始

### 1. 启动后端
```bash
cd server
npm install
npm start
```

### 2. 启动前端
```bash
cd uniapp-food-explorer
npm install
npm run dev:h5
```

### 3. 访问应用
- API: http://localhost:3000
- H5: http://localhost:8080

---

## 开发说明

### 添加新UP主
1. 在 `server/data/mock-data.js` 中添加blogger数据
2. 重启后端服务

### 添加新帖子
1. 在 `server/data/mock-data.js` 中添加post数据
2. 确保关联的blogger_id和shop_id存在
3. 重启后端服务

### 修改前端样式
主要样式文件:
- `pages/index/index.vue` - 首页
- `pages/posts/detail.vue` - 详情页
- `components/PostCard.vue` - 帖子卡片

---

## 部署说明

### 后端部署
```bash
# 使用PM2
pm2 start server/index.js --name food-api

# 使用Docker
docker build -t food-api ./server
docker run -p 3000:3000 food-api
```

### 前端部署
```bash
# 构建H5
npm run build:h5

# 构建微信小程序
npm run build:mp-weixin
# 使用微信开发者工具上传
```

---

## 注意事项

1. **环境变量配置**
   - 所有配置项统一在项目根目录的 `.env` 文件中管理
   - 复制 `.env.example` 为 `.env` 并填入实际配置
   - 后端服务和所有数据库脚本会自动读取根目录的 `.env`

2. **数据库配置**
   - 首次使用需要初始化MySQL数据库
   - 在根目录配置 `.env` 文件中的数据库连接信息
   - 详见 `docs/mysql-deployment.md`

3. **图片资源**
   - 运行 `database/download-images.js` 下载封面到本地
   - 确保 `server/public/images/` 目录可访问
   - 封面图片会按年月分组存储

4. **API地址配置**
   - 开发环境: `uniapp-food-explorer/api/index.js` 中 `BASE_URL`
   - 生产环境需修改为实际API地址

5. **跨域问题**
   - 后端已配置CORS
   - 小程序需要在后台配置request合法域名

---

## 相关文档

- `docs/database-design.md` - MySQL数据库设计文档
- `docs/mysql-deployment.md` - MySQL部署指南
- `docs/project-progress.md` - 项目进度跟踪
- `IMPLEMENTATION_SUMMARY.md` - 前端重构实施总结
