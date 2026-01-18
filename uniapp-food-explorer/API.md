# API接口文档

## 基础信息

- 基础URL: `https://api.foodexplorer.com`
- 数据格式: JSON
- 字符编码: UTF-8

## 通用响应格式

### 成功响应
```json
{
  "success": true,
  "data": {},
  "message": "success"
}
```

### 错误响应
```json
{
  "success": false,
  "error": "错误信息",
  "code": 400
}
```

## 接口列表

### 1. 获取城市列表

**接口地址**: `GET /api/cities`

**请求参数**: 无

**响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "name": "北京",
      "nameEn": "Beijing",
      "count": 35,
      "icon": "🏛️"
    }
  ]
}
```

### 2. 获取城市餐厅列表

**接口地址**: `GET /api/restaurants`

**请求参数**:
- city: 城市名称 (必填)
- page: 页码 (可选，默认1)
- limit: 每页数量 (可选，默认20)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "restaurants": [],
    "total": 35,
    "page": 1,
    "totalPages": 2
  }
}
```

### 3. 获取餐厅详情

**接口地址**: `GET /api/restaurants/:id`

**请求参数**:
- id: 餐厅ID (路径参数)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "restaurant": {
      "id": 1,
      "name": "海底捞火锅",
      "nameEn": "Haidilao Hot Pot",
      "city": "北京",
      "cuisine": ["火锅"],
      "priceRange": "100-200元",
      "address": "北京市朝阳区三里屯"
    },
    "videos": []
  }
}
```

### 4. 获取菜系列表

**接口地址**: `GET /api/cuisines`

**请求参数**: 无

**响应示例**:
```json
{
  "success": true,
  "data": [
    {
      "name": "火锅",
      "nameEn": "Hot Pot",
      "count": 106,
      "icon": "🍲"
    }
  ]
}
```

### 5. 获取菜系视频列表

**接口地址**: `GET /api/videos`

**请求参数**:
- cuisine: 菜系名称 (可选)
- city: 城市名称 (可选)
- page: 页码 (可选，默认1)
- limit: 每页数量 (可选，默认20)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "videos": [],
    "total": 106,
    "page": 1,
    "totalPages": 6
  }
}
```

### 6. 获取博主列表

**接口地址**: `GET /api/bloggers`

**请求参数**:
- page: 页码 (可选，默认1)
- limit: 每页数量 (可选，默认20)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "bloggers": [],
    "total": 27
  }
}
```

### 7. 获取博主详情

**接口地址**: `GET /api/bloggers/:uid`

**请求参数**:
- uid: 博主UID (路径参数)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "blogger": {
      "uid": "6087825",
      "name": "密子君",
      "fans": 1500000,
      "videos": 81
    },
    "videos": []
  }
}
```

### 8. 获取视频详情

**接口地址**: `GET /api/videos/:bvid`

**请求参数**:
- bvid: 视频BVID (路径参数)

**响应示例**:
```json
{
  "success": true,
  "data": {
    "video": {
      "bvid": "BV1234567890",
      "title": "探店视频标题",
      "playCount": 500000,
      "commentCount": 1234
    },
    "blogger": {},
    "restaurant": {}
  }
}
```

## 错误码说明

- 200: 成功
- 400: 请求参数错误
- 404: 资源不存在
- 500: 服务器错误
