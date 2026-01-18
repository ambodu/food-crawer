# 食在中国 - 部署指南

## 部署到微信小程序

### 1. 准备工作
- 注册微信小程序账号
- 获取小程序AppID
- 下载微信开发者工具

### 2. 配置AppID
在 `manifest.json` 中配置：
```json
"mp-weixin": {
  "appid": "你的小程序AppID"
}
```

### 3. 编译上传
1. 在HBuilderX中点击"发行" -> "小程序-微信"
2. 填写版本号和项目备注
3. 点击"发行"
4. 在微信开发者工具中上传代码
5. 登录微信公众平台提交审核

## 部署到H5

### 1. 编译H5
在HBuilderX中点击"发行" -> "网站-H5手机版"

### 2. 配置域名
修改 `manifest.json` 中的h5配置：
```json
"h5": {
  "title": "食在中国",
  "router": {
    "mode": "history",
    "base": "/"
  }
}
```

### 3. 上传服务器
将 `unpackage/dist/build/h5` 目录上传到服务器

### 4. Nginx配置示例
```nginx
server {
  listen 80;
  server_name your-domain.com;

  location / {
    root /path/to/h5;
    try_files $uri $uri/ /index.html;
  }
}
```

## 部署到APP

### 1. 云打包
1. 点击"发行" -> "原生App-云打包"
2. 选择打包平台（Android/iOS）
3. 配置证书和图标
4. 提交打包

### 2. 本地打包
需要配置Android Studio或Xcode环境

## API接口配置

### 开发环境
```javascript
// api/index.js
const BASE_URL = 'http://localhost:3000'
const MOCK_MODE = true
```

### 生产环境
```javascript
// api/index.js
const BASE_URL = 'https://api.yourdomain.com'
const MOCK_MODE = false
```

## 注意事项

1. 小程序需要配置服务器域名白名单
2. H5需要配置CORS跨域
3. APP需要配置网络权限
4. 图片资源建议使用CDN
5. 视频链接需要https协议
