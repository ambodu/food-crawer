# API接口文档 v2.0

> 基于"一顿"小程序效果设计，精简为5个核心接口

## 基础信息

- **开发环境**: `http://localhost:3000`
- **生产环境**: `https://api.foodexplorer.com`
- **数据格式**: JSON
- **字符编码**: UTF-8

---

## 通用响应格式

### 成功响应
```json
{
  "success": true,
  "data": { ... }
}
```

### 错误响应
```json
{
  "success": false,
  "error": "错误信息"
}
```

---

## 接口列表

### 1. 获取帖子列表

**接口**: `GET /api/posts`

**功能**: 获取探店帖子列表，支持多种筛选和排序

**查询参数**:

| 参数 | 类型 | 必填 | 说明 |
|-----|------|-----|------|
| blogger_id | string | ⬜ | 按UP主筛选 |
| city | string | ⬜ | 按城市筛选 |
| category | string | ⬜ | 按分类筛选(火锅/自助餐等) |
| sort | string | ⬜ | 排序方式: `latest`(最新) / `nearby`(附近) / `popular`(热门) |
| lat | number | ⬜ | 用户纬度(附近排序需要) |
| lng | number | ⬜ | 用户经度(附近排序需要) |
| page | number | ⬜ | 页码，默认1 |
| limit | number | ⬜ | 每页数量，默认20 |

**响应示例**:
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "id": "post_001",
        "title": "东北18元海鲜锅 这价格是疯了吗?",
        "cover_image": "https://example.com/cover.jpg",
        "bv_id": "BV1k8vZBDEKX",
        "video_url": "https://www.bilibili.com/video/BV1k8vZBDEKX",
        "publish_date": "2026-01-02",
        "likes": 91000,
        "views": 5800000,
        "distance": 18.5,
        "shop": {
          "id": "shop_003",
          "name": "鲜羊涮肉",
          "city": "抚顺",
          "price_per_person": 37,
          "category": "老北京火锅"
        },
        "blogger": {
          "id": "blogger_006",
          "name": "转生成为毛毛",
          "avatar": "https://example.com/avatar.jpg"
        }
      }
    ],
    "total": 100,
    "page": 1,
    "limit": 20,
    "total_pages": 5
  }
}
```

---

### 2. 获取帖子详情

**接口**: `GET /api/posts/:id`

**功能**: 获取帖子详情，包含完整的店铺信息和UP主信息

**路径参数**:
- `id`: 帖子ID

**响应示例**:
```json
{
  "success": true,
  "data": {
    "post": {
      "id": "post_001",
      "title": "东北18元海鲜锅 这价格是疯了吗?",
      "cover_image": "https://example.com/cover.jpg",
      "bv_id": "BV1k8vZBDEKX",
      "video_url": "https://www.bilibili.com/video/BV1k8vZBDEKX",
      "publish_date": "2026-01-02",
      "likes": 91000,
      "views": 5800000,
      "shares": 12300
    },
    "blogger": {
      "id": "blogger_006",
      "name": "转生成为毛毛",
      "avatar": "https://example.com/avatar.jpg",
      "bilibili_uid": "567890123"
    },
    "shop": {
      "id": "shop_003",
      "name": "鲜羊涮肉",
      "logo": "https://example.com/logo.jpg",
      "category": "老北京火锅",
      "price_per_person": 37,
      "city": "抚顺",
      "address": "抚顺 新抚街十一道街10委31组",
      "latitude": 41.8674,
      "longitude": 123.9570,
      "phone": "024-12345678",
      "dianping_url": "https://www.dianping.com/shop/345678"
    }
  }
}
```

---

### 3. 获取UP主列表

**接口**: `GET /api/bloggers`

**功能**: 获取美食博主列表，按粉丝数排序

**查询参数**:

| 参数 | 类型 | 必填 | 说明 |
|-----|------|-----|------|
| search | string | ⬜ | 搜索关键词 |
| page | number | ⬜ | 页码，默认1 |
| limit | number | ⬜ | 每页数量，默认20 |

**响应示例**:
```json
{
  "success": true,
  "data": {
    "bloggers": [
      {
        "id": "blogger_001",
        "name": "盗月社食遇记",
        "avatar": "https://example.com/avatar.jpg",
        "bilibili_uid": "324917127",
        "bilibili_fans": 8100000,
        "closure_rate": 2,
        "cities": ["上海", "北京", "天津"],
        "is_pinned": false,
        "is_blocked": false
      }
    ],
    "total": 50,
    "page": 1,
    "limit": 20,
    "total_pages": 3
  }
}
```

---

### 4. 获取UP主详情

**接口**: `GET /api/bloggers/:id`

**功能**: 获取UP主详情及其所有探店帖子

**路径参数**:
- `id`: UP主ID

**响应示例**:
```json
{
  "success": true,
  "data": {
    "blogger": {
      "id": "blogger_001",
      "name": "盗月社食遇记",
      "avatar": "https://example.com/avatar.jpg",
      "bilibili_uid": "324917127",
      "bilibili_fans": 8100000,
      "closure_rate": 2,
      "cities": ["上海", "北京", "天津"]
    },
    "posts": [
      {
        "id": "post_001",
        "title": "...",
        "cover_image": "...",
        "publish_date": "2026-01-02",
        "likes": 91000,
        "shop": {
          "id": "shop_001",
          "name": "深圳曼格",
          "city": "深圳",
          "price_per_person": 246
        }
      }
    ],
    "post_count": 15
  }
}
```

---

### 5. 获取筛选选项

**接口**: `GET /api/filters`

**功能**: 获取可用的筛选选项（城市、分类列表）

**响应示例**:
```json
{
  "success": true,
  "data": {
    "cities": [
      { "name": "深圳", "count": 25 },
      { "name": "广州", "count": 18 },
      { "name": "上海", "count": 15 }
    ],
    "categories": [
      { "name": "自助餐", "count": 45 },
      { "name": "火锅", "count": 32 },
      { "name": "海鲜", "count": 20 }
    ]
  }
}
```

---

## 页面与接口对应关系

| 页面 | 接口 |
|-----|------|
| 首页帖子列表 | `GET /api/posts` |
| 帖子详情页 | `GET /api/posts/:id` |
| UP主列表页 | `GET /api/bloggers` |
| UP主主页 | `GET /api/bloggers/:id` |
| 筛选弹窗 | `GET /api/filters` |

---

## 启动服务

```bash
# 进入服务目录
cd server

# 安装依赖
npm install

# 启动服务
npm start

# 开发模式（支持热重载）
npm run dev
```

服务启动后访问: `http://localhost:3000`
