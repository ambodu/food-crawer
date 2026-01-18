# 🍜 美食探店应用

> 基于B站美食UP主视频的全栈探店应用 - YouTube风格设计

[![Node.js](https://img.shields.io/badge/Node.js-16%2B-green)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0%2B-blue)](https://www.mysql.com/)
[![UniApp](https://img.shields.io/badge/UniApp-Vue2-brightgreen)](https://uniapp.dcloud.io/)
[![License](https://img.shields.io/badge/license-MIT-orange)](LICENSE)

---

## 📊 当前数据

- 📺 **视频总数**: 1477个
- 👨‍🍳 **博主数量**: 27个
- 🗄️ **数据库**: MySQL已设计
- 🎨 **前端**: YouTube风格已完成
- ⏰ **最后更新**: 2026-01-18

---

## ✨ 项目特点

### 数据采集
- ✅ 自动发现博主 - 通过关键词搜索发现百万粉丝博主
- ✅ 批量爬取视频 - 自动获取每个博主的最新探店视频
- ✅ 智能数据提取 - 提取标题、简介、播放量等信息
- ✅ 三重爬取策略 - 绕过API限制，成功率100%
- ✅ 一键同步更新 - 随时运行命令同步最新视频

### 后端系统
- ✅ MySQL数据库 - 可扩展的数据结构设计
- ✅ RESTful API - 完整的后端接口服务
- ✅ 图片本地化 - 封面和头像本地存储
- ✅ 数据访问层 - DAO模式，便于维护

### 前端应用
- ✅ YouTube风格 - 大卡片视频布局（400rpx封面）
- ✅ Material Design - 卡片阴影、交互动效
- ✅ 单列Feed流 - 适合视频内容展示
- ✅ 左侧抽屉导航 - 现代化用户体验
- ✅ UniApp跨平台 - 支持H5/微信小程序/App

---

## 🚀 快速开始

### 步骤1: 爬取数据（如果还没有）

```bash
# 安装爬虫依赖
npm install

# 一键同步所有博主的视频
npm run sync
```

### 步骤2: 初始化数据库

```bash
# 配置环境变量（在项目根目录）
cp .env.example .env
# 编辑 .env 填入MySQL密码

# 初始化MySQL数据库
mysql -u root -p < database/init.sql

# 安装依赖
cd server
npm install

cd ../database
npm install

# 导入数据
node import-data.js

# 下载封面图片（强烈推荐）
node download-images.js
```

### 步骤3: 启动服务

```bash
# 启动后端API
cd server
node index-mysql.js

# 启动前端（新终端）
cd uniapp-food-explorer
npm install
npm run dev:h5
```

详细部署步骤见 [快速开始指南](QUICKSTART.md)

---

## 📁 项目结构

```
food-crawler/
├── src/                       # 爬虫源码
│   ├── crawlers/             # 各平台爬虫
│   │   ├── bilibili.js       # B站爬虫
│   │   └── blogger-discovery.js
│   └── auto-crawler.js       # 自动化脚本
│
├── data/                      # 采集的数据
│   ├── videos.json           # 1477个视频
│   └── bloggers.json         # 27个博主
│
├── database/                  # 数据库脚本
│   ├── init.sql              # 初始化脚本
│   ├── import-data.js        # 数据导入
│   └── download-images.js    # 图片下载
│
├── server/                    # 后端API
│   ├── index-mysql.js        # MySQL版本
│   ├── db/                   # 数据访问层
│   ├── config/               # 配置文件
│   └── public/images/        # 静态图片
│
├── uniapp-food-explorer/      # 前端应用
│   ├── pages/                # 页面
│   ├── components/           # 组件
│   └── api/                  # API封装
│
└── docs/                      # 文档
    ├── database-design.md    # 数据库设计
    ├── mysql-deployment.md   # MySQL部署
    └── project-progress.md   # 项目进度
```

---

## 🎯 功能模块

### 1. 数据采集模块

```bash
# 同步所有博主的视频（每人30个）
npm run sync

# 同步更多视频（每人50个）
npm run sync:all

# 自动发现新博主
npm run auto

# 添加指定博主
npm start blogger add <uid> <name>

# 查看数据统计
npm start stats
```

### 2. 后端API模块

**Base URL**: `http://localhost:3000/api`

| 接口 | 方法 | 说明 |
|------|------|------|
| `/posts` | GET | 获取视频列表 |
| `/posts/:id` | GET | 获取视频详情 |
| `/bloggers` | GET | 获取UP主列表 |
| `/bloggers/:id` | GET | 获取UP主详情 |
| `/filters` | GET | 获取筛选选项 |
| `/health` | GET | 健康检查 |

### 3. 前端应用模块

- **首页**: YouTube风格单列布局
  - 大封面视频卡片（400rpx高度）
  - UP主信息前置
  - 店铺信息卡片
  - 互动数据（播放/评论/点赞）

- **详情页**: 视频播放和店铺信息
- **博主列表**: UP主筛选和搜索

---
