# 美食探店 - MySQL数据库设计

## 数据库概述

数据库名称: `food_explorer`
字符集: `utf8mb4`
排序规则: `utf8mb4_unicode_ci`

---

## 核心表结构

### 1. bloggers (博主表)

存储B站美食UP主信息

| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | BIGINT | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| uid | VARCHAR(50) | B站UID | UNIQUE, NOT NULL |
| name | VARCHAR(100) | UP主名称 | NOT NULL |
| avatar_url | VARCHAR(500) | 头像URL | |
| avatar_local | VARCHAR(255) | 本地头像路径 | |
| fans_count | INT | 粉丝数 | DEFAULT 0 |
| video_count | INT | 视频总数 | DEFAULT 0 |
| description | TEXT | 简介 | |
| is_blocked | TINYINT(1) | 是否屏蔽 | DEFAULT 0 |
| is_pinned | TINYINT(1) | 是否置顶 | DEFAULT 0 |
| created_at | TIMESTAMP | 创建时间 | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | 更新时间 | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP |

索引:
- PRIMARY KEY (`id`)
- UNIQUE KEY `idx_uid` (`uid`)
- KEY `idx_name` (`name`)

---

### 2. videos (视频表)

存储探店视频信息

| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | BIGINT | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| bvid | VARCHAR(20) | B站BV号 | UNIQUE, NOT NULL |
| aid | BIGINT | B站AV号 | |
| blogger_id | BIGINT | 博主ID | FOREIGN KEY -> bloggers.id |
| shop_id | BIGINT | 店铺ID | FOREIGN KEY -> shops.id, NULL |
| title | VARCHAR(500) | 视频标题 | NOT NULL |
| description | TEXT | 视频描述 | |
| cover_url | VARCHAR(500) | 封面URL | |
| cover_local | VARCHAR(255) | 本地封面路径 | |
| video_url | VARCHAR(500) | 视频链接 | |
| duration | VARCHAR(20) | 时长 (格式: MM:SS) | |
| publish_date | DATE | 发布日期 | |
| play_count | INT | 播放量 | DEFAULT 0 |
| comment_count | INT | 评论数 | DEFAULT 0 |
| like_count | INT | 点赞数 | DEFAULT 0 |
| share_count | INT | 分享数 | DEFAULT 0 |
| coin_count | INT | 投币数 | DEFAULT 0 |
| favorite_count | INT | 收藏数 | DEFAULT 0 |
| parsed | TINYINT(1) | 是否已解析店铺信息 | DEFAULT 0 |
| created_at | TIMESTAMP | 创建时间 | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | 更新时间 | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP |

索引:
- PRIMARY KEY (`id`)
- UNIQUE KEY `idx_bvid` (`bvid`)
- KEY `idx_blogger_id` (`blogger_id`)
- KEY `idx_shop_id` (`shop_id`)
- KEY `idx_publish_date` (`publish_date`)
- KEY `idx_play_count` (`play_count`)

---

### 3. shops (店铺表)

存储餐厅/店铺信息

| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | BIGINT | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(200) | 店铺名称 | NOT NULL |
| logo_url | VARCHAR(500) | Logo URL | |
| logo_local | VARCHAR(255) | 本地Logo路径 | |
| category_id | INT | 分类ID | FOREIGN KEY -> categories.id |
| city_id | INT | 城市ID | FOREIGN KEY -> cities.id |
| address | VARCHAR(500) | 详细地址 | |
| latitude | DECIMAL(10, 7) | 纬度 | |
| longitude | DECIMAL(10, 7) | 经度 | |
| price_per_person | DECIMAL(10, 2) | 人均价格 | |
| phone | VARCHAR(20) | 电话 | |
| business_hours | VARCHAR(200) | 营业时间 | |
| dianping_url | VARCHAR(500) | 大众点评链接 | |
| rating | DECIMAL(3, 1) | 评分 (0-5) | |
| tags | VARCHAR(500) | 标签 (JSON数组) | |
| is_closed | TINYINT(1) | 是否已倒闭 | DEFAULT 0 |
| created_at | TIMESTAMP | 创建时间 | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | 更新时间 | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP |

索引:
- PRIMARY KEY (`id`)
- KEY `idx_name` (`name`)
- KEY `idx_category_id` (`category_id`)
- KEY `idx_city_id` (`city_id`)
- KEY `idx_location` (`latitude`, `longitude`)

---

### 4. categories (分类表)

美食分类（火锅、自助餐、烧烤等）

| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | INT | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(50) | 分类名称 | UNIQUE, NOT NULL |
| name_en | VARCHAR(50) | 英文名称 | |
| icon | VARCHAR(100) | 图标 | |
| sort_order | INT | 排序 | DEFAULT 0 |
| video_count | INT | 视频数量 | DEFAULT 0 |
| created_at | TIMESTAMP | 创建时间 | DEFAULT CURRENT_TIMESTAMP |

索引:
- PRIMARY KEY (`id`)
- UNIQUE KEY `idx_name` (`name`)

---

### 5. cities (城市表)

探店城市列表

| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | INT | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(50) | 城市名称 | UNIQUE, NOT NULL |
| province | VARCHAR(50) | 省份 | |
| latitude | DECIMAL(10, 7) | 中心纬度 | |
| longitude | DECIMAL(10, 7) | 中心经度 | |
| video_count | INT | 视频数量 | DEFAULT 0 |
| created_at | TIMESTAMP | 创建时间 | DEFAULT CURRENT_TIMESTAMP |

索引:
- PRIMARY KEY (`id`)
- UNIQUE KEY `idx_name` (`name`)

---

### 6. tags (标签表)

视频标签（用于更精细的分类）

| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | INT | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| name | VARCHAR(50) | 标签名称 | UNIQUE, NOT NULL |
| type | VARCHAR(20) | 标签类型 (cuisine/price/style) | |
| video_count | INT | 使用次数 | DEFAULT 0 |
| created_at | TIMESTAMP | 创建时间 | DEFAULT CURRENT_TIMESTAMP |

索引:
- PRIMARY KEY (`id`)
- UNIQUE KEY `idx_name` (`name`)
- KEY `idx_type` (`type`)

---

### 7. video_tags (视频标签关联表)

多对多关系：视频 <-> 标签

| 字段名 | 类型 | 说明 | 约束 |
|--------|------|------|------|
| id | BIGINT | 主键ID | PRIMARY KEY, AUTO_INCREMENT |
| video_id | BIGINT | 视频ID | FOREIGN KEY -> videos.id |
| tag_id | INT | 标签ID | FOREIGN KEY -> tags.id |
| created_at | TIMESTAMP | 创建时间 | DEFAULT CURRENT_TIMESTAMP |

索引:
- PRIMARY KEY (`id`)
- UNIQUE KEY `idx_video_tag` (`video_id`, `tag_id`)
- KEY `idx_video_id` (`video_id`)
- KEY `idx_tag_id` (`tag_id`)

---

## 扩展表（未来功能）

### 8. users (用户表)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | BIGINT | 主键ID |
| username | VARCHAR(50) | 用户名 |
| email | VARCHAR(100) | 邮箱 |
| password_hash | VARCHAR(255) | 密码哈希 |
| avatar | VARCHAR(255) | 头像 |
| created_at | TIMESTAMP | 创建时间 |

---

### 9. user_favorites (用户收藏表)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | BIGINT | 主键ID |
| user_id | BIGINT | 用户ID |
| video_id | BIGINT | 视频ID |
| created_at | TIMESTAMP | 收藏时间 |

---

### 10. user_history (浏览历史表)

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | BIGINT | 主键ID |
| user_id | BIGINT | 用户ID |
| video_id | BIGINT | 视频ID |
| viewed_at | TIMESTAMP | 浏览时间 |

---

## ER图说明

```
bloggers (1) ----< (N) videos
                        |
                        | (N)
                        v
                      (N) video_tags (N) ---- tags
                        |
                        | (1)
                        v
cities (1) ----< (N) shops
                        ^
                        |
categories (1) ---------+
```

---

## 数据迁移策略

### 阶段1: 基础数据迁移
1. 导入bloggers数据（27个博主）
2. 导入videos数据（1477个视频）
3. 自动提取cities数据

### 阶段2: 数据补充
1. 下载所有封面图片到本地
2. AI解析视频标题提取店铺信息
3. 补充categories数据

### 阶段3: 数据关联
1. 关联视频与店铺
2. 生成标签并关联

---

## 存储路径规划

### 封面图片存储
```
server/public/images/
├── covers/           # 视频封面
│   ├── 2026/
│   │   └── 01/
│   │       ├── BV1ZaijBwEkK.jpg
│   │       └── ...
├── avatars/          # UP主头像
│   └── 2920960.jpg
└── shops/            # 店铺Logo
    └── shop_001.jpg
```

访问路径: `http://localhost:3000/images/covers/2026/01/BV1ZaijBwEkK.jpg`

---

## 性能优化建议

1. **索引优化**
   - 为常用查询字段添加索引
   - 使用复合索引优化多条件查询

2. **分页查询**
   - 使用 `LIMIT` 和 `OFFSET`
   - 考虑使用游标分页（性能更好）

3. **缓存策略**
   - 热门视频列表缓存（Redis）
   - 博主信息缓存
   - 分类和城市列表缓存

4. **读写分离**
   - 主库写入
   - 从库查询

---

## 备份策略

1. **每日全量备份**
   - 凌晨3点自动备份
   - 保留最近7天

2. **实时增量备份**
   - binlog增量备份
   - 保留最近30天

3. **异地备份**
   - 云存储备份
   - 每周一次
