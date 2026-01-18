# 爬虫数据需求清单

> 基于"一顿"小程序效果设计，本文档列出爬虫需要采集的所有数据字段

## 一、数据概览

需要爬取3类核心数据：

| 数据类型 | 来源 | 数量预估 |
|---------|------|---------|
| UP主/博主 | B站 | 50+ |
| 店铺 | 大众点评/高德/视频解析 | 500+ |
| 探店帖子/视频 | B站 | 1000+ |

---

## 二、UP主数据 (Blogger)

### 数据来源
- **B站UP主主页**: `https://space.bilibili.com/{uid}`
- **B站API**: `https://api.bilibili.com/x/relation/stat?vmid={uid}`

### 需要采集的字段

| 字段名 | 类型 | 必填 | 说明 | 采集来源 |
|-------|------|-----|------|---------|
| `id` | string | ✅ | 系统唯一ID | 自动生成 |
| `name` | string | ✅ | UP主名称 | B站主页 |
| `avatar` | string | ✅ | 头像URL | B站主页 |
| `bilibili_uid` | string | ✅ | B站UID | B站主页URL |
| `bilibili_fans` | number | ✅ | B站粉丝数 | B站API |
| `closure_rate` | number | ⬜ | 探店倒闭率(%) | 需要统计计算 |
| `cities` | string[] | ⬜ | 探店足迹城市列表 | 从视频中提取统计 |

### 示例数据
```json
{
  "id": "blogger_001",
  "name": "盗月社食遇记",
  "avatar": "https://i1.hdslb.com/bfs/face/xxx.jpg",
  "bilibili_uid": "324917127",
  "bilibili_fans": 8100000,
  "closure_rate": 2,
  "cities": ["上海", "北京", "天津"]
}
```

### 爬取方式
```javascript
// 1. 获取UP主基本信息
const url = `https://api.bilibili.com/x/space/acc/info?mid=${uid}`;

// 2. 获取粉丝数
const fansUrl = `https://api.bilibili.com/x/relation/stat?vmid=${uid}`;
```

---

## 三、店铺数据 (Shop)

### 数据来源
- **大众点评**: 店铺详情页
- **高德地图**: 地理位置信息
- **视频描述/评论**: 解析店铺信息

### 需要采集的字段

| 字段名 | 类型 | 必填 | 说明 | 采集来源 |
|-------|------|-----|------|---------|
| `id` | string | ✅ | 系统唯一ID | 自动生成 |
| `name` | string | ✅ | 店铺名称 | 视频标题/大众点评 |
| `logo` | string | ⬜ | 店铺logo | 大众点评 |
| `category` | string | ✅ | 分类(火锅/自助餐等) | 大众点评/视频标签 |
| `price_per_person` | number | ⬜ | 人均价格(元) | 视频标题/大众点评 |
| `city` | string | ✅ | 城市 | 视频标题/地址解析 |
| `address` | string | ⬜ | 详细地址 | 大众点评/高德 |
| `latitude` | number | ⬜ | 纬度 | 高德API |
| `longitude` | number | ⬜ | 经度 | 高德API |
| `phone` | string | ⬜ | 电话 | 大众点评 |
| `dianping_url` | string | ⬜ | 大众点评链接 | 大众点评 |

### 示例数据
```json
{
  "id": "shop_001",
  "name": "鲜羊涮肉",
  "logo": "https://example.com/shop/logo.jpg",
  "category": "老北京火锅",
  "price_per_person": 37,
  "city": "抚顺",
  "address": "抚顺 新抚街十一道街10委31组",
  "latitude": 41.8674,
  "longitude": 123.9570,
  "phone": "024-12345678",
  "dianping_url": "https://www.dianping.com/shop/345678"
}
```

### 店铺信息提取逻辑
```javascript
// 从视频标题提取店铺信息
// 标题格式: "东北18元海鲜锅 这价格是疯了吗"
// 提取: 价格=18, 分类=海鲜锅

// 从视频描述提取
// 通常包含: 店名、地址、人均消费

// 从大众点评关联
// 搜索关键词: 店名 + 城市
```

---

## 四、探店帖子/视频数据 (Post)

### 数据来源
- **B站视频列表**: `https://api.bilibili.com/x/space/wbi/arc/search?mid={uid}`
- **B站视频详情**: `https://api.bilibili.com/x/web-interface/view?bvid={bvid}`

### 需要采集的字段

| 字段名 | 类型 | 必填 | 说明 | 采集来源 |
|-------|------|-----|------|---------|
| `id` | string | ✅ | 系统唯一ID | 自动生成 |
| `blogger_id` | string | ✅ | 关联UP主ID | 关联生成 |
| `shop_id` | string | ✅ | 关联店铺ID | 关联生成 |
| `title` | string | ✅ | 视频标题 | B站API |
| `cover_image` | string | ✅ | 封面图URL | B站API |
| `bv_id` | string | ✅ | B站BV号 | B站API |
| `video_url` | string | ✅ | 视频链接 | 拼接生成 |
| `publish_date` | string | ✅ | 发布日期 | B站API |
| `likes` | number | ⬜ | 点赞数 | B站API |
| `views` | number | ⬜ | 播放量 | B站API |
| `shares` | number | ⬜ | 分享数 | B站API |

### 示例数据
```json
{
  "id": "post_001",
  "blogger_id": "blogger_006",
  "shop_id": "shop_003",
  "title": "东北18元海鲜锅 这价格是疯了吗?",
  "cover_image": "https://i0.hdslb.com/bfs/archive/xxx.jpg",
  "bv_id": "BV1k8vZBDEKX",
  "video_url": "https://www.bilibili.com/video/BV1k8vZBDEKX",
  "publish_date": "2026-01-02",
  "likes": 91000,
  "views": 5800000,
  "shares": 12300
}
```

### B站API调用示例
```javascript
// 获取UP主视频列表
const listUrl = `https://api.bilibili.com/x/space/wbi/arc/search?mid=${uid}&pn=1&ps=50`;

// 获取视频详情
const detailUrl = `https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`;

// 响应字段映射
const video = {
  title: data.title,
  cover_image: data.pic,
  bv_id: data.bvid,
  publish_date: new Date(data.pubdate * 1000).toISOString().split('T')[0],
  likes: data.stat.like,
  views: data.stat.view,
  shares: data.stat.share
};
```

---

## 五、数据关联关系

```
┌─────────────┐
│   Blogger   │
│  (UP主)     │
└──────┬──────┘
       │ 1:N
       ▼
┌─────────────┐      ┌─────────────┐
│    Post     │ N:1  │    Shop     │
│  (探店帖子) │──────│   (店铺)    │
└─────────────┘      └─────────────┘
```

- 一个UP主可以有多个帖子
- 一个帖子关联一个店铺
- 一个店铺可以被多个帖子引用

---

## 六、爬虫采集流程

### 第一步：采集UP主列表
```
1. 从美食区热门UP主入手
2. 采集基本信息：名称、头像、UID、粉丝数
3. 存储到 bloggers 表
```

### 第二步：采集视频列表
```
1. 遍历每个UP主
2. 获取其所有探店视频（通过标签/标题关键词过滤）
3. 采集视频基本信息
4. 存储到 posts 表
```

### 第三步：解析店铺信息
```
1. 从视频标题提取：店名、价格、城市
2. 从视频描述提取：地址、电话
3. 调用大众点评/高德API补充信息
4. 存储到 shops 表
5. 更新 posts 表的 shop_id 关联
```

### 第四步：统计计算
```
1. 统计每个UP主的探店城市列表
2. 计算探店倒闭率（可选）
3. 更新 bloggers 表
```

---

## 七、爬虫输出格式

爬虫最终需要输出以下JSON文件：

### bloggers.json
```json
{
  "bloggers": [
    {
      "id": "blogger_001",
      "name": "盗月社食遇记",
      "avatar": "...",
      "bilibili_uid": "324917127",
      "bilibili_fans": 8100000,
      "closure_rate": 2,
      "cities": ["上海", "北京", "天津"]
    }
  ],
  "total": 50,
  "updated_at": "2026-01-18T00:00:00Z"
}
```

### shops.json
```json
{
  "shops": [
    {
      "id": "shop_001",
      "name": "鲜羊涮肉",
      "logo": "...",
      "category": "老北京火锅",
      "price_per_person": 37,
      "city": "抚顺",
      "address": "...",
      "latitude": 41.8674,
      "longitude": 123.9570,
      "phone": "...",
      "dianping_url": "..."
    }
  ],
  "total": 500,
  "updated_at": "2026-01-18T00:00:00Z"
}
```

### posts.json
```json
{
  "posts": [
    {
      "id": "post_001",
      "blogger_id": "blogger_006",
      "shop_id": "shop_003",
      "title": "东北18元海鲜锅 这价格是疯了吗?",
      "cover_image": "...",
      "bv_id": "BV1k8vZBDEKX",
      "video_url": "...",
      "publish_date": "2026-01-02",
      "likes": 91000,
      "views": 5800000,
      "shares": 12300
    }
  ],
  "total": 1000,
  "updated_at": "2026-01-18T00:00:00Z"
}
```

---

## 八、注意事项

1. **B站反爬**：需要携带Cookie，控制请求频率
2. **大众点评反爬**：建议使用代理池，或手动关联
3. **数据去重**：同一店铺可能被多个视频提及，需要合并
4. **数据清洗**：标题中的价格、城市需要正则提取
5. **增量更新**：建议记录已采集的视频ID，避免重复采集
