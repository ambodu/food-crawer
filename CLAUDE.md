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
│   ├── .env.example           # 环境变量模板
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
cd server
npm install
npm install mysql2 dotenv  # 安装MySQL依赖

# 配置环境变量
cp .env.example .env
# 编辑.env文件，填入数据库配置

# 初始化数据库
mysql -u root -p < ../database/init.sql

# 导入数据
cd ../database
node import-data.js

# 下载封面图片（可选）
node download-images.js

# 启动服务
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

创建 `.env` 文件：
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的密码
DB_NAME=food_explorer
PORT=3000
```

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

### 页面结构

```
首页 (pages/index)
├── 顶部位置栏
├── UP主头像滚动筛选
├── 筛选标签栏 (最新/附近/美食/筛选)
├── 帖子瀑布流列表
└── 底部导航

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
│   ├── 粉丝数/倒闭率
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

### 1. UP主 (Blogger)
```javascript
{
  id: "string",           // 唯一ID
  name: "string",         // 名称
  avatar: "string",       // 头像URL
  bilibili_uid: "string", // B站UID
  bilibili_fans: number,  // 粉丝数
  closure_rate: number,   // 探店倒闭率(%)
  cities: ["string"]      // 探店足迹城市
}
```

### 2. 店铺 (Shop)
```javascript
{
  id: "string",
  name: "string",           // 店铺名称
  logo: "string",           // logo URL
  category: "string",       // 分类(火锅/自助餐)
  price_per_person: number, // 人均价格
  city: "string",
  address: "string",
  latitude: number,
  longitude: number,
  phone: "string",
  dianping_url: "string"    // 大众点评链接
}
```

### 3. 帖子 (Post)
```javascript
{
  id: "string",
  blogger_id: "string",    // 关联UP主
  shop_id: "string",       // 关联店铺
  title: "string",         // 标题
  cover_image: "string",   // 封面图
  bv_id: "string",         // B站BV号
  video_url: "string",
  publish_date: "string",
  likes: number,
  views: number,
  shares: number
}
```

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

1. **API地址配置**
   - 开发环境: `uniapp-food-explorer/api/index.js` 中 `BASE_URL`
   - 生产环境需修改为实际API地址

2. **图片资源**
   - Mock数据中的图片URL需要替换为真实URL
   - 建议使用CDN存储图片

3. **跨域问题**
   - 后端已配置CORS
   - 小程序需要在后台配置request合法域名
