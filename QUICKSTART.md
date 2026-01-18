# 快速开始指南

> 5分钟快速部署美食探店应用

## 前提条件

- ✅ Node.js 16+ 已安装
- ✅ MySQL 8.0+ 已安装并运行
- ✅ Git 已安装（可选）

---

## 步骤1: 初始化MySQL数据库

打开终端，执行以下命令：

```bash
# 登录MySQL
mysql -u root -p

# 执行初始化脚本（在MySQL命令行中）
source C:\Users\fffh\Desktop\food-crawler\database\init.sql

# 或者直接在命令行执行
mysql -u root -p < database/init.sql
```

**验证**: 应该看到 "Database initialization completed successfully!" 消息。

---

## 步骤2: 配置环境变量

```bash
# 在项目根目录执行
cp .env.example .env

# 编辑 .env 文件，填入你的MySQL密码
# DB_PASSWORD=你的MySQL密码
```

使用文本编辑器打开根目录的 `.env`，修改：
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的密码    # 改成你的MySQL密码
DB_NAME=food_explorer
PORT=3000
NODE_ENV=development
```

**注意**: 所有服务和脚本都会从项目根目录读取 `.env` 文件。

---

## 步骤3: 安装依赖

```bash
# 后端依赖
cd server
npm install

# 如果缺少MySQL依赖，手动安装
npm install mysql2 dotenv

# 数据库脚本依赖
cd ../database
npm install
```

---

## 步骤4: 导入数据

```bash
cd database
node import-data.js
```

**预期输出**:
```
开始导入数据...
✓ 数据库连接成功

读取JSON数据文件...
✓ 读取到 1477 个视频
✓ 读取到 27 个博主

导入进度: 27/27
✓ 博主数据导入完成: 27 成功, 0 跳过

导入进度: 1477/1477
✓ 视频数据导入完成: 1477 成功, 0 跳过

数据库统计:
  博主: 27 个
  视频: 1477 个
```

---

## 步骤5: 下载封面图片（推荐）

**重要**: 这一步会让封面图片立即显示，强烈建议执行！

```bash
cd database
node download-images.js
```

这个脚本会：
- 下载1477张视频封面
- 下载27张博主头像
- 图片保存到 `server/public/images/`
- 大约需要10-15分钟

**可选**: 如果暂时跳过，封面会使用B站URL（可能加载慢）

---

## 步骤6: 启动后端API

```bash
cd server
node index-mysql.js
```

**预期输出**:
```
✓ MySQL数据库连接成功
🚀 美食探店API服务已启动: http://localhost:3000

可用接口:
  GET /api/posts          - 获取帖子列表
  GET /api/posts/:id      - 获取帖子详情
  GET /api/bloggers       - 获取UP主列表
  ...
```

**测试API**: 打开浏览器访问 http://localhost:3000/api/health

---

## 步骤7: 启动前端（可选）

打开新的终端窗口：

```bash
cd uniapp-food-explorer
npm install
npm run dev:h5
```

访问: http://localhost:8080

---

## ✅ 验证部署

### 1. 测试后端API

```bash
# 健康检查
curl http://localhost:3000/api/health

# 获取视频列表
curl "http://localhost:3000/api/posts?limit=5"

# 获取博主列表
curl http://localhost:3000/api/bloggers
```

### 2. 检查数据库

```bash
mysql -u root -p

USE food_explorer;

-- 查看博主数量
SELECT COUNT(*) FROM bloggers;  -- 应该是27

-- 查看视频数量
SELECT COUNT(*) FROM videos;    -- 应该是1477

-- 查看分类
SELECT * FROM categories;       -- 应该有10个分类
```

### 3. 检查图片（如果执行了步骤5）

```bash
# Windows
dir server\public\images\covers\2026\01

# Linux/Mac
ls server/public/images/covers/2026/01/
```

应该看到很多 `.jpg` 文件。

---

## 🎉 完成！

现在你可以：

1. **API服务**: http://localhost:3000
2. **前端H5**: http://localhost:8080 （如果启动了）
3. **图片访问**: http://localhost:3000/images/covers/2026/01/BV1xxx.jpg

---

## 常见问题

### Q1: 数据库连接失败

**错误**: `Error: connect ECONNREFUSED`

**解决**:
1. 确认MySQL服务已启动
2. 检查 `.env` 文件中的数据库配置
3. 确认用户名和密码正确

### Q2: 封面图片不显示

**原因**:
- 还没运行 download-images.js
- 或使用的是B站URL（可能被限速）

**解决**:
```bash
cd database
node download-images.js
```

### Q3: 找不到某个npm包

**解决**:
```bash
cd server
npm install  # 重新安装所有依赖
```

### Q4: 端口3000被占用

**解决**:
修改根目录 `.env` 文件中的 `PORT=3001`

---

## 下一步

1. 查看 [项目进度](docs/project-progress.md) 了解开发计划
2. 阅读 [数据库设计](docs/database-design.md) 了解数据结构
3. 查看 [CLAUDE.md](CLAUDE.md) 了解完整项目文档

---

## 目录结构

```
food-crawler/
├── .env                      # 步骤2 ✅ 环境变量配置
├── .env.example              # 环境变量模板
├── database/
│   ├── init.sql              # 步骤1 ✅
│   ├── import-data.js        # 步骤4 ✅
│   └── download-images.js    # 步骤5 ✅
├── server/
│   ├── index-mysql.js        # 步骤6 ✅
│   └── public/images/        # 步骤5生成
└── uniapp-food-explorer/     # 步骤7 ✅
```

---

**更新时间**: 2026-01-18
**预计部署时间**: 20分钟（含下载图片）
