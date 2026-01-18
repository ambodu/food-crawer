# MySQL数据库部署指南

## 环境要求

- MySQL 5.7+ 或 MySQL 8.0+
- Node.js 16+
- npm 或 yarn

## 步骤1: 安装MySQL

### Windows
1. 下载MySQL安装包: https://dev.mysql.com/downloads/mysql/
2. 运行安装程序
3. 设置root密码
4. 启动MySQL服务

### macOS
```bash
brew install mysql
brew services start mysql
```

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install mysql-server
sudo systemctl start mysql
```

---

## 步骤2: 创建数据库

### 方法1: 使用SQL脚本（推荐）

```bash
# 登录MySQL
mysql -u root -p

# 执行初始化脚本
source C:\Users\fffh\Desktop\food-crawler\database\init.sql

# 或者在命令行直接执行
mysql -u root -p < database/init.sql
```

### 方法2: 手动创建

```sql
CREATE DATABASE food_explorer
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

然后在MySQL Workbench或其他工具中执行 `database/init.sql` 脚本。

---

## 步骤3: 配置环境变量

复制环境变量模板：

```bash
cd server
cp .env.example .env
```

编辑 `.env` 文件，填入你的数据库信息：

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=你的密码
DB_NAME=food_explorer

PORT=3000
NODE_ENV=development
```

---

## 步骤4: 安装依赖

```bash
cd server
npm install mysql2 dotenv
```

或使用yarn：

```bash
yarn add mysql2 dotenv
```

---

## 步骤5: 导入数据

### 5.1 导入博主和视频数据

```bash
cd database
node import-data.js
```

预期输出：
```
开始导入数据...
✓ 数据库连接成功

读取JSON数据文件...
✓ 读取到 1477 个视频
✓ 读取到 27 个博主

========================================
导入博主数据...
========================================
导入进度: 27/27
✓ 博主数据导入完成: 27 成功, 0 跳过

========================================
导入视频数据...
========================================
导入进度: 1477/1477
✓ 视频数据导入完成: 1477 成功, 0 跳过

========================================
更新统计数据...
========================================
✓ 博主视频数量已更新

数据库统计:
  博主: 27 个
  视频: 1477 个
  店铺: 0 个
  分类: 10 个
```

### 5.2 下载封面图片到本地

```bash
cd database
node download-images.js
```

这个脚本会：
- 下载所有视频封面到 `server/public/images/covers/`
- 下载所有博主头像到 `server/public/images/avatars/`
- 更新数据库中的本地路径

**注意**：下载1477张图片大约需要10-15分钟，脚本会显示进度。

---

## 步骤6: 启动API服务

### 使用MySQL版本（新）

```bash
cd server
node index-mysql.js
```

### 使用JSON文件版本（旧）

```bash
cd server
node index.js
```

---

## 步骤7: 测试API

打开浏览器访问：

- 健康检查: http://localhost:3000/api/health
- 获取视频列表: http://localhost:3000/api/posts?limit=5
- 获取UP主列表: http://localhost:3000/api/bloggers

或使用curl测试：

```bash
# 健康检查
curl http://localhost:3000/api/health

# 获取视频列表
curl "http://localhost:3000/api/posts?limit=5"

# 获取UP主列表
curl "http://localhost:3000/api/bloggers"
```

---

## 数据库管理

### 查看数据统计

```sql
-- 博主数量
SELECT COUNT(*) FROM bloggers;

-- 视频数量
SELECT COUNT(*) FROM videos;

-- 按博主统计视频数
SELECT
  b.name,
  COUNT(v.id) as video_count
FROM bloggers b
LEFT JOIN videos v ON v.blogger_id = b.id
GROUP BY b.id
ORDER BY video_count DESC;
```

### 更新统计数据

```sql
-- 更新分类视频计数
CALL update_category_counts();

-- 更新城市视频计数
CALL update_city_counts();
```

### 备份数据库

```bash
# 导出整个数据库
mysqldump -u root -p food_explorer > backup.sql

# 导出单个表
mysqldump -u root -p food_explorer videos > videos_backup.sql

# 恢复数据库
mysql -u root -p food_explorer < backup.sql
```

---

## 常见问题

### 1. 连接数据库失败

**错误**: `Error: connect ECONNREFUSED 127.0.0.1:3306`

**解决**:
- 检查MySQL服务是否启动
- 检查 `.env` 文件中的数据库配置
- 确认防火墙没有阻止3306端口

### 2. 字符编码问题

**错误**: 中文显示为乱码

**解决**:
```sql
ALTER DATABASE food_explorer CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. 封面图片无法访问

**原因**: 图片还没下载或路径错误

**解决**:
1. 运行 `node download-images.js` 下载图片
2. 确保 `server/public/images/` 目录存在
3. 检查图片URL格式: `http://localhost:3000/images/covers/2026/01/BV1xxx.jpg`

### 4. 导入数据时博主不存在

**错误**: `未找到博主 (UID: xxx)`

**解决**:
确保先导入bloggers，再导入videos。脚本已经处理了顺序，如果还有问题，检查 `data/bloggers.json` 文件。

---

## 性能优化

### 1. 启用查询缓存

```sql
SET GLOBAL query_cache_size = 1048576;
SET GLOBAL query_cache_type = ON;
```

### 2. 优化索引

数据库初始化脚本已经创建了必要的索引。如果需要添加自定义索引：

```sql
-- 为标题创建全文索引
ALTER TABLE videos ADD FULLTEXT INDEX idx_title (title);

-- 为经纬度创建空间索引
ALTER TABLE shops ADD SPATIAL INDEX idx_location (latitude, longitude);
```

### 3. 连接池配置

编辑 `server/config/database.js`:

```javascript
connectionLimit: 20,  // 增加连接池大小
```

---

## 下一步

1. ✅ 数据库已部署
2. ✅ 数据已导入
3. ⏳ 下载封面图片（可选，建议）
4. ⏳ 补充店铺数据（使用AI解析）
5. ⏳ 启动前端应用

查看 `docs/project-progress.md` 了解项目整体进度。
